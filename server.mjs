/**
 * webOS Wisp server — Mercury Workshop @mercuryworkshop/wisp-js
 * Deploy to Railway / Render / Fly, then set:
 *   wss://YOUR-HOST/wisp/
 */
import http from "node:http";
import express from "express";
import { server as wisp, logging } from "@mercuryworkshop/wisp-js/server";

logging.set_level(logging.ERROR);

// Safer defaults for a public demo Wisp
Object.assign(wisp.options, {
  allow_udp_streams: false,
  dns_servers: ["1.1.1.1", "1.0.0.1"],
});

const app = express();
const PORT = process.env.PORT || 8080;

app.get("/", (_req, res) => {
  res.type("html").send(`<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>webOS Wisp</title>
<style>
body{font-family:system-ui,sans-serif;background:#0b0b0f;color:#eee;max-width:640px;margin:40px auto;padding:0 16px;line-height:1.5}
code{background:#1c1c22;padding:2px 6px;border-radius:6px}
.box{background:#14141a;border:1px solid #2a2a33;border-radius:12px;padding:16px;margin:16px 0}
</style></head><body>
<h1>webOS Wisp</h1>
<p>Wisp endpoint is up. Use this WebSocket URL in Scramjet / webOS Safari:</p>
<div class="box"><code id="u">wss://…/wisp/</code></div>
<p>Status: <strong style="color:#30d158">online</strong></p>
<script>
  const host = location.host;
  const scheme = location.protocol === 'https:' ? 'wss' : 'ws';
  document.getElementById('u').textContent = scheme + '://' + host + '/wisp/';
</script>
</body></html>`);
});

app.get("/health", (_req, res) => {
  res.json({ ok: true, wisp: "/wisp/" });
});

const server = http.createServer(app);

server.on("upgrade", (req, socket, head) => {
  const url = req.url || "";
  if (url === "/wisp/" || url.startsWith("/wisp/") || url === "/api/" || url.startsWith("/api/")) {
    wisp.routeRequest(req, socket, head);
  } else {
    socket.destroy();
  }
});

server.listen(PORT, () => {
  console.log(`webOS Wisp listening on :${PORT}`);
  console.log(`Wisp path: /wisp/  (also accepts /api/)`);
});
