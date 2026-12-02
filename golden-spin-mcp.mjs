import http from "node:http";
import { randomUUID } from "node:crypto";

const PORT = Number(process.env.GS_MCP_PORT || 38477);
const HOST = "127.0.0.1";

// ---- Bridge state ----
let browser = null; // { lastSeen, state }
let pending = [];   // { id, cmd, args, resolve, reject, timer }
let nextId = 1;

function cors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}
function json(res, code, obj) { cors(res); res.writeHead(code, {"Content-Type":"application/json"}); res.end(JSON.stringify(obj)); }
function readBody(req){ return new Promise((resolve,reject)=>{ let d=""; req.on("data",c=>d+=c); req.on("end",()=>{ try{resolve(d?JSON.parse(d):{})}catch(e){reject(e)} }); req.on("error",reject); }); }

const server = http.createServer(async (req,res)=>{
  const url = new URL(req.url, `http://${HOST}:${PORT}`);
  if(req.method==="OPTIONS"){ cors(res); res.writeHead(204); return res.end(); }
  try{
    if(req.method==="GET" && url.pathname==="/gs/poll"){
      browser = { lastSeen: Date.now(), state: browser?.state || null };
      // long-poll up to 25s
      const deadline = Date.now()+25000;
      const check = ()=>{
        if(pending.length>0){ const cmd=pending.shift(); return json(res,200,{ok:true, cmd:{id:cmd.id, cmd:cmd.cmd, args:cmd.args}}); }
        if(Date.now()>deadline) return json(res,200,{ok:true, cmd:null});
        setTimeout(check, 250);
      };
      return check();
    }
    if(req.method==="POST" && url.pathname==="/gs/result"){
      const body = await readBody(req);
      browser = { lastSeen: Date.now(), state: body.state ?? browser?.state ?? null };
      const waiter = waiters.get(body.id);
      if(waiter){ waiters.delete(body.id); clearTimeout(waiter.timer); waiter.resolve(body); }
      return json(res,200,{ok:true});
    }
    if(req.method==="POST" && url.pathname==="/gs/state"){
      const body = await readBody(req);
      browser = { lastSeen: Date.now(), state: body.state ?? null };
      return json(res,200,{ok:true});
    }
    if(req.method==="GET" && url.pathname==="/gs/status"){
      return json(res,200,{ok:true, connected: !!browser && (Date.now()-browser.lastSeen<15000), state: browser?.state||null});
    }
    cors(res); res.writeHead(404); res.end("not found");
  }catch(e){ json(res,500,{ok:false,error:String(e.message||e)}); }
});

const waiters = new Map(); // id -> {resolve,reject,timer}
function sendCommand(cmd, args={}){
  return new Promise((resolve,reject)=>{
    if(!browser || Date.now()-browser.lastSeen>15000) return reject(new Error("Browser nicht verbunden. Öffne Golden Spin im Browser und aktiviere im Admin-Panel die MCP Bridge."));
    const id = String(nextId++);
    const timer = setTimeout(()=>{ waiters.delete(id); reject(new Error("Timeout: Browser hat nicht geantwortet.")); }, 30000);
    waiters.set(id,{resolve,reject,timer});
    pending.push({id,cmd,args});
  });
}

// ---- MCP stdio ----
const TOOLS = [
  { name:"get_state", description:"Liest den aktuellen Golden-Spin-Status aus dem verbundenen Browser (Balance, Bet, Level, Stats, Flags).", inputSchema:{type:"object",properties:{},additionalProperties:false} },
  { name:"spin", description:"Führt einen oder mehrere Spins im verbundenen Golden-Spin-Spiel aus.", inputSchema:{type:"object",properties:{count:{type:"integer",minimum:1,maximum:1000000,description:"Anzahl Spins (1-1000000)"}},additionalProperties:false} },
  { name:"set_balance", description:"Setzt den Kontostand im Spiel.", inputSchema:{type:"object",properties:{amount:{type:"number"}},required:["amount"],additionalProperties:false} },
  { name:"add_balance", description:"Addiert Coins zum Kontostand.", inputSchema:{type:"object",properties:{amount:{type:"number"}},required:["amount"],additionalProperties:false} },
  { name:"set_bet", description:"Setzt den Einsatz auf den nächsten passenden BET-Stufenwert.", inputSchema:{type:"object",properties:{amount:{type:"number"}},required:["amount"],additionalProperties:false} },
  { name:"set_flag", description:"Setzt Admin-Flags wie god, turbo, auto, luck oder force.", inputSchema:{type:"object",properties:{flag:{type:"string",enum:["god","turbo","auto","luck","force"]},value:{},extra:{type:"number"}},required:["flag","value"],additionalProperties:false} },
  { name:"run_command", description:"Führt einen Admin-Konsolenbefehl aus (z.B. /give 10000, /god, /fs 10).", inputSchema:{type:"object",properties:{command:{type:"string"}},required:["command"],additionalProperties:false} },
];

function ok(id,result){ write({jsonrpc:"2.0", id, result}); }
function err(id,code,message){ write({jsonrpc:"2.0", id, error:{code,message}}); }
function write(msg){ process.stdout.write(JSON.stringify(msg)+"\n"); }

async function handle(msg){
  const {id, method, params} = msg||{};
  if(method==="initialize"){
    return ok(id,{ protocolVersion:"2024-11-05", capabilities:{ tools:{} }, serverInfo:{ name:"golden-spin-mcp", version:"0.1.0" } });
  }
  if(method==="notifications/initialized") return;
  if(method==="tools/list") return ok(id,{ tools: TOOLS });
  if(method==="tools/call"){
    const name=params?.name; const args=params?.arguments||{};
    try{
      let r;
      if(name==="get_state") r = await sendCommand("get_state",{});
      else if(name==="spin") r = await sendCommand("spin",{count: Math.max(1,Math.min(1000000,Math.floor(args.count||1)))});
      else if(name==="set_balance") r = await sendCommand("set_balance",{amount:Number(args.amount)});
      else if(name==="add_balance") r = await sendCommand("add_balance",{amount:Number(args.amount)});
      else if(name==="set_bet") r = await sendCommand("set_bet",{amount:Number(args.amount)});
      else if(name==="set_flag") r = await sendCommand("set_flag",{flag:String(args.flag), value:args.value, extra:args.extra});
      else if(name==="run_command") r = await sendCommand("run_command",{command:String(args.command||"")});
      else throw new Error("Unknown tool: "+name);
      return ok(id,{ content:[{type:"text", text: JSON.stringify(r.result ?? r, null, 2)}] });
    }catch(e){
      return ok(id,{ content:[{type:"text", text: String(e.message||e)}], isError:true });
    }
  }
  if(id!==undefined) return err(id,-32601,"Method not found: "+method);
}

let buf="";
process.stdin.setEncoding("utf8");
process.stdin.on("data", chunk=>{
  buf+=chunk;
  let idx;
  while((idx=buf.indexOf("\n"))>=0){
    const line=buf.slice(0,idx).trim(); buf=buf.slice(idx+1);
    if(!line) continue;
    try{ const msg=JSON.parse(line); Promise.resolve(handle(msg)).catch(e=>{ if(msg.id!==undefined) err(msg.id,-32000,String(e.message||e)); }); }
    catch(e){ /* ignore */ }
  }
});

server.listen(PORT, HOST, ()=>{ process.stderr.write(`golden-spin-mcp listening on http://${HOST}:${PORT}\n`); });
