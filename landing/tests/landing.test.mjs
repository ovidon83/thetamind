import { before, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { once } from 'node:events';
const root = fileURLToPath(new URL('../', import.meta.url));
let base = process.env.SMOKE_BASE_URL, server, output = '', html;
before(async () => {
  if (!base) {
    const socket = createServer();
    await new Promise(r => socket.listen(0, '127.0.0.1', r));
    const port = socket.address().port;
    await new Promise(r => socket.close(r));
    base = `http://127.0.0.1:${port}`;
    server = spawn(process.execPath, [resolve(root, 'node_modules/next/dist/bin/next'), 'start', '--hostname', '127.0.0.1', '--port', String(port)], { cwd: root, env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' }, stdio: ['ignore', 'pipe', 'pipe'] });
    server.stdout.on('data', d => { output = (output + d).slice(-5000); });
    server.stderr.on('data', d => { output = (output + d).slice(-5000); });
  }
  const deadline = Date.now() + 30000;
  while (Date.now() < deadline) {
    if (server?.exitCode != null) throw Error('Landing server stopped: ' + output);
    try {
      const response = await fetch(base, { signal: AbortSignal.timeout(2000) });
      if (response.ok) { html = await response.text(); return; }
    } catch {}
    await new Promise(r => setTimeout(r, 100));
  }
  throw Error('Landing server unavailable: ' + output);
});
after(async () => {
  if (!server || server.exitCode != null) return;
  const closed = once(server, 'exit'); server.kill('SIGTERM');
  const timer = setTimeout(() => server.kill('SIGKILL'), 3000);
  await closed; clearTimeout(timer);
});
test('[happy][critical][landing] visitor receives the landing message and join/contact entry points', () => {
  assert.match(html, /<h1[\s\S]*?Awaken the world/);
  assert.match(html, /data-tally-open="[^"]+"/);
  assert.match(html, /Join the Movement/);
  assert.match(html, /https:\/\/tally\.so\/widgets\/embed\.js/);
  const contact = html.match(/<form\b[\s\S]*?<\/form>/)?.[0];
  assert.ok(contact, 'Contact form is rendered');
  assert.match(contact, /method="post"/i);
  assert.match(contact, /type="email"/);
  assert.match(contact, /<textarea/);
  assert.match(contact, /required/);
});
test('[critical][landing] compiled page scripts and styles are delivered successfully', async () => {
  const paths = [...new Set([...html.matchAll(/(?:src|href)="([^" ]+\.(?:js|css)(?:\?[^" ]*)?)"/g)].map(m => m[1]).filter(p => p.startsWith('/_next/static/')))];
  assert.ok(paths.some(p => p.includes('.js')) && paths.some(p => p.includes('.css')), 'Built scripts and styles exist');
  for (const path of paths) {
    const response = await fetch(new URL(path, base), { signal: AbortSignal.timeout(10000) });
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get('content-type') || '', path.includes('.css') ? /text\/css/ : /javascript/);
    assert.ok((await response.arrayBuffer()).byteLength > 0, path);
  }
});
test('[critical][landing] unknown pages return a proper not-found response', async () => {
  const response = await fetch(new URL('/__thetamind_smoke_missing__', base));
  assert.equal(response.status, 404);
});
