import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const ALLOWED_ORIGINS = new Set([
  "https://gamble.silasnet.win",
  "http://localhost:8080",
  "http://127.0.0.1:8080",
]);

function corsHeaders(req: Request) {
  const origin = req.headers.get("Origin") || "";
  const allowOrigin = ALLOWED_ORIGINS.has(origin) ? origin : "https://gamble.silasnet.win";
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

const ALLOWED_PATHS = new Set(["/gifs/trending", "/gifs/search", "/stickers/trending", "/stickers/search"]);

function json(req: Request, status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(req), "Content-Type": "application/json" },
  });
}

Deno.serve(async (req) => {
  const headers = corsHeaders(req);

  if (req.method === "OPTIONS") {
    return new Response("ok", { headers });
  }

  if (req.method !== "POST") {
    return json(req, 405, { error: "method_not_allowed" });
  }

  // Early size guard (before auth/network work).
  const contentLength = Number(req.headers.get("content-length") || "0");
  if (Number.isFinite(contentLength) && contentLength > 4096) {
    return json(req, 413, { error: "payload_too_large" });
  }

  const apiKey = Deno.env.get("KLIPY_API_KEY");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY");
  if (!apiKey || !supabaseUrl || !supabaseAnonKey) {
    return json(req, 500, { error: "server_not_configured" });
  }

  // Require an authenticated user (prevents anonymous public proxy abuse).
  const authHeader = req.headers.get("Authorization") || "";
  if (!authHeader.startsWith("Bearer ")) {
    return json(req, 401, { error: "unauthorized" });
  }
  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    global: { headers: { Authorization: authHeader } },
  });
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData?.user) {
    return json(req, 401, { error: "unauthorized" });
  }

  let body: { path?: string; params?: Record<string, string> };
  try {
    const raw = await req.text();
    if (raw.length > 4096) return json(req, 413, { error: "payload_too_large" });
    body = raw ? JSON.parse(raw) : {};
  } catch {
    return json(req, 400, { error: "invalid_json" });
  }

  const path = String(body?.path || "");
  if (!ALLOWED_PATHS.has(path)) {
    return json(req, 400, { error: "path_not_allowed" });
  }

  const params = body?.params && typeof body.params === "object" ? body.params : {};
  const q = String((params as Record<string, unknown>).q || "").slice(0, 80);
  const page = Math.max(1, Math.min(20, Number((params as Record<string, unknown>).page || 1) || 1));
  const perPage = Math.max(1, Math.min(24, Number((params as Record<string, unknown>).per_page || 18) || 18));
  const customerId = String(userData.user.id).slice(0, 80);

  const usp = new URLSearchParams({
    per_page: String(perPage),
    page: String(page),
    customer_id: customerId,
    content_filter: "medium",
  });
  if (q) usp.set("q", q);

  const url = `https://api.klipy.com/api/v1/${encodeURIComponent(apiKey)}${path}?${usp.toString()}`;
  const upstream = await fetch(url, { method: "GET" });
  const raw = await upstream.json().catch(() => ({}));

  if (!upstream.ok) {
    return json(req, 502, { error: "upstream_error" });
  }

  const items = (raw as any)?.data?.data || (raw as any)?.data?.gifs || (raw as any)?.results || (raw as any)?.data || [];
  return json(req, 200, { items: Array.isArray(items) ? items.slice(0, 24) : [] });
});
