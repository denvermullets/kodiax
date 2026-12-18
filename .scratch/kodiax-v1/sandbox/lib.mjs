// PROTOTYPE, throwaway. Drives Native Stacks in denvermullets/kodiax on sandbox/* branches only.
import fs from 'node:fs'; import os from 'node:os'; import crypto from 'node:crypto';
export const R = '/repos/denvermullets/kodiax', TRUNK = 'sandbox/trunk';
export const sleep = ms => new Promise(r => setTimeout(r, ms)), count = { rest: 0, gql: 0, gqlCost: 0 };
const b64 = x => Buffer.from(x).toString('base64url'), now = Math.floor(Date.now() / 1000);
const unsigned = b64('{"alg":"RS256","typ":"JWT"}') + '.' + b64(JSON.stringify({ iat: now - 60, exp: now + 540, iss: '6285445' }));
const jwt = unsigned + '.' + crypto.sign('sha256', Buffer.from(unsigned), fs.readFileSync(os.homedir() + '/.config/kodiax/private-key.pem')).toString('base64url');
async function raw(tok, method, path, body) {
  const r = await fetch('https://api.github.com' + path, { method, headers: { Authorization: 'Bearer ' + tok, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2026-03-10', 'User-Agent': 'stack-prototype' }, body: body && JSON.stringify(body) });
  const t = await r.text(); return { status: r.status, body: t ? JSON.parse(t) : null };
}
const token = (await raw(jwt, 'POST', '/app/installations/194533215/access_tokens', { repositories: ['kodiax'] })).body.token;
if (!token) throw new Error('no installation token');
export const api = (m, p, b) => { count.rest++; return raw(token, m, p, b); };
export async function ok(m, p, b) { const r = await api(m, p, b); if (r.status >= 300) throw new Error(`${m} ${p} ${r.status} ${JSON.stringify(r.body)}`); return r.body; }
export async function gql(query, variables) { count.gql++; return (await raw(token, 'POST', '/graphql', { query, variables })).body; }
export async function putFile(branch, path, text, message) {
  if (!branch.startsWith('sandbox/')) throw new Error('refusing non-sandbox branch');
  const cur = await api('GET', `${R}/contents/${path}?ref=${branch}`);
  return (await ok('PUT', `${R}/contents/${path}`, { branch, message, content: Buffer.from(text).toString('base64'), sha: cur.status === 200 ? cur.body.sha : undefined })).commit.sha;
}
export const head = async b => (await ok('GET', `${R}/git/ref/heads/${b}`)).object.sha;
export async function mkstack(name, n = 3, trunk = TRUNK) {
  const prs = []; let base = trunk;
  for (let i = 1; i <= n; i++) {
    const b = `sandbox/${name}/${i}`;
    await ok('POST', `${R}/git/refs`, { ref: `refs/heads/${b}`, sha: await head(base) });
    await putFile(b, `sandbox/${name}-${i}.txt`, `${name} ${i}\n`, `${name} part ${i}`);
    prs.push((await ok('POST', `${R}/pulls`, { title: `[sandbox] ${name} part ${i}`, head: b, base, body: 'Stack prototype, disposable.' })).number); base = b;
  }
  return { stack: (await ok('POST', `${R}/stacks`, { pull_requests: prs })).number, prs };
}
export async function state(prs, label) {
  const q = prs.map(n => `p${n}: pullRequest(number:${n}){id number state baseRefName headRefOid mergeStateStatus mergeable viewerCanUpdateBranch reviewDecision latestOpinionatedReviews(first:5){nodes{state}} autoMergeRequest{mergeMethod} commits(last:20){totalCount nodes{commit{oid messageHeadline signature{isValid state} statusCheckRollup{state}}}}}`).join(' ');
  const r = await gql(`{rateLimit{cost} repository(owner:"denvermullets",name:"kodiax"){${q}}}`);
  if (!r.data?.repository) throw new Error(JSON.stringify(r)); count.gqlCost += r.data.rateLimit.cost;
  const l = Object.values(r.data.repository);
  if (label) { console.log(`\n== ${label}`); for (const p of l) console.log(`#${p.number} ${p.state} base=${p.baseRefName} ${p.mergeStateStatus}/${p.mergeable} canUpdate=${p.viewerCanUpdateBranch} review=${p.reviewDecision} reviews=${p.latestOpinionatedReviews.nodes.map(x => x.state)} ci=${p.commits.nodes.at(-1)?.commit.statusCheckRollup?.state} commits=${p.commits.nodes.map(c => `${c.commit.oid.slice(0, 8)}(${c.commit.messageHeadline};sig=${c.commit.signature?.state ?? 'none'})`).join(' ')}`); }
  return l;
}
export async function settle(prs, maxMs = 240000) { // poll until CI finished and mergeability computed
  const t = Date.now(); for (;;) { const l = (await state(prs)).filter(p => p.state === 'OPEN');
    if (l.every(p => p.mergeable !== 'UNKNOWN' && p.mergeStateStatus !== 'UNKNOWN' && ['SUCCESS', 'FAILURE', 'ERROR'].includes(p.commits.nodes.at(-1)?.commit.statusCheckRollup?.state))) return Date.now() - t;
    if (Date.now() - t > maxMs) { console.log('settle timed out'); return -1; } await sleep(4000); }
}
export const update = async (p, method = 'REBASE') => gql('mutation($i:UpdatePullRequestBranchInput!){updatePullRequestBranch(input:$i){pullRequest{number headRefOid}}}', { i: { pullRequestId: p.id, expectedHeadOid: p.headRefOid, updateMethod: method } });
export async function merge(n, body = {}) {
  const t = Date.now(), r = await api('PUT', `${R}/pulls/${n}/merge-async`, body); console.log(`merge-async #${n}`, JSON.stringify(body), r.status, JSON.stringify(r.body));
  const id = r.body?.details?.uuid; if (r.status !== 202 || !id) return r; let polls = 0;
  for (;;) { await sleep(2000); polls++; const s = await api('GET', `${R}/pulls/${n}/merge-async/${id}`);
    if (s.body?.status !== 'pending' || Date.now() - t > 300000) { console.log(`  -> after ${polls} polls, ${Date.now() - t}ms:`, s.status, JSON.stringify(s.body)); return s; } }
}
