#!/usr/bin/env node
import http from 'node:http';
import os from 'node:os';
import { execFile } from 'node:child_process';

const PORT = Number(process.env.HUD_COMPANION_PORT || 4820);
const ALLOWED_COMMANDS = {
  explorer: { cmd: 'explorer.exe', args: [] },
  terminal: { cmd: 'wt.exe', args: [] },
  vscode: { cmd: 'code', args: [] },
  notepad: { cmd: 'notepad.exe', args: [] },
  calc: { cmd: 'calc.exe', args: [] },
};

let prevCpu = os.cpus();

function sampleCpuPercent() {
  const curr = os.cpus();
  let idleDelta = 0;
  let totalDelta = 0;
  for (let i = 0; i < curr.length; i++) {
    const a = prevCpu[i]?.times;
    const b = curr[i].times;
    if (!a) continue;
    const idle = b.idle - a.idle;
    const total =
      b.user - a.user + (b.nice - a.nice) + (b.sys - a.sys) + (b.irq - a.irq) + idle;
    idleDelta += idle;
    totalDelta += total;
  }
  prevCpu = curr;
  if (totalDelta <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((1 - idleDelta / totalDelta) * 100)));
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  if (req.url === '/health' && req.method === 'GET') {
    sendJson(res, 200, { ok: true, service: 'hud-companion', version: '1.0.0' });
    return;
  }

  if (req.url === '/metrics' && req.method === 'GET') {
    const totalMem = os.totalmem();
    const freeMem = os.freemem();
    const usedGb = Number(((totalMem - freeMem) / 1024 ** 3).toFixed(1));
    const totalGb = Number((totalMem / 1024 ** 3).toFixed(1));
    sendJson(res, 200, {
      cpuUsagePct: sampleCpuPercent(),
      ramUsedGb: usedGb,
      ramTotalGb: totalGb,
      hostname: os.hostname(),
      uptimeMinutes: Math.round(os.uptime() / 60),
    });
    return;
  }

  if (req.url === '/launch' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1024) req.destroy();
    });
    req.on('end', () => {
      try {
        const parsed = JSON.parse(body || '{}');
        const entry = ALLOWED_COMMANDS[parsed.app];
        if (!entry) {
          sendJson(res, 400, { ok: false, error: 'Unsupported app target' });
          return;
        }
        execFile(entry.cmd, entry.args, { windowsHide: true }, () => {});
        sendJson(res, 200, { ok: true, launched: parsed.app });
      } catch {
        sendJson(res, 400, { ok: false, error: 'Invalid JSON' });
      }
    });
    return;
  }

  sendJson(res, 404, { ok: false, error: 'Not found' });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`[HUD Companion] Listening on http://127.0.0.1:${PORT}`);
});
