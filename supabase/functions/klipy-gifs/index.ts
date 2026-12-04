import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const ALLOWED_PATHS = new Set(["/gifs/trending", "/gifs/search", "/stickers/trending", "/stickers/search"]);

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "method_not_allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const apiKey = Deno.env.get("KLIPY_API_KEY");
  if (!apiKey) {
    return new Response(JSON.stringify({ error: "server_not_configured" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  let body: { path?: string; params?: Record<string, string> };
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: "invalid_json" }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const path = String(body?.path || "");
  if (!ALLOWED_PATHS.has(path)) {
    return new Response(JSON.stringify({ error: "path_not_allowed" }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const params = body?.params && typeof body.params === "object" ? body.params : {};
  const q = String(params.q || "").slice(0, 80);
  const page = Math.max(1, Math.min(50, Number(params.page || 1) || 1));
  const perPage = Math.max(1, Math.min(24, Number(params.per_page || 18) || 18));
  const customerId = String(params.customer_id || "anon").slice(0, 80);

  const usp = new URLSearchParams({
    per_page: String(perPage),
    page: String(page),
    customer_id: customerId,
    content_filter: "medium",
  });
  if (q) usp.set("q", q);

  const url = `https://api.klipy.com/api/v1/${encodeURIComponent(apiKey)}${path}?${usp.toString()}`;
  const upstream = await fetch(url, { method: "GET" });
  const json = await upstream.json().catch(() => ({}));

  if (!upstream.ok) {
    return new Response(JSON.stringify({ error: "upstream_error" }), {
      status: 502,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  const items = json?.data?.data || json?.data?.gifs || json?.results || json?.data || [];
  return new Response(JSON.stringify({ items: Array.isArray(items) ? items : [] }), {
    status: 200,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
});
