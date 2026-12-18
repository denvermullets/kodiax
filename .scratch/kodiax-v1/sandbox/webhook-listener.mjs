// PROTOTYPE, throwaway. Logs signed webhooks for the sandbox repo only. Usage: node webhook-listener.mjs <out.jsonl>
import http from 'node:http'; import fs from 'node:fs'; import os from 'node:os'; import crypto from 'node:crypto';
const secret = fs.readFileSync(os.homedir() + '/.config/kodiax/webhook-secret', 'utf8').trim(), out = process.argv[2];
http.createServer((q, s) => {
  const parts = []; q.on('data', d => parts.push(d)); q.on('end', () => {
    const body = Buffer.concat(parts), sig = Buffer.from(q.headers['x-hub-signature-256'] || '');
    const want = Buffer.from('sha256=' + crypto.createHmac('sha256', secret).update(body).digest('hex'));
    if (sig.length !== want.length || !crypto.timingSafeEqual(sig, want)) { s.writeHead(401).end(); return; }
    s.writeHead(202).end();
    let p; try { p = JSON.parse(body); } catch { return; }
    if (p.repository?.full_name !== 'denvermullets/kodiax') return; // other repos: drop, log nothing
    const pr = p.pull_request, c = p.check_run || p.check_suite;
    fs.appendFileSync(out, JSON.stringify({ at: new Date().toISOString(), event: q.headers['x-github-event'], action: p.action, pr: pr?.number, base: pr?.base?.ref, head: pr?.head?.sha?.slice(0, 8), merged: pr?.merged, pos: pr?.stack?.position, size: pr?.stack?.size, stack: pr?.stack?.number, changes: p.changes, ref: p.ref, forced: p.forced, before: p.before?.slice(0, 8), after: p.after?.slice(0, 8), check: c && [c.name, c.status, c.conclusion, c.head_sha.slice(0, 8)], review: p.review?.state, sender: p.sender?.login }) + '\n');
  });
}).listen(4000, '127.0.0.1', () => console.log('listening'));
