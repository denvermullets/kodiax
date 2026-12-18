// PROTOTYPE, throwaway. Conflict, closed/draft middle PR, unstack. Usage: node 03-edges.mjs <run-suffix> <stack-to-dissolve>
import { api, ok, gql, R, TRUNK, head, mkstack, putFile, state, settle, update, merge, sleep } from './lib.mjs';
const [run, dissolve] = process.argv.slice(2); if (!run || !dissolve) throw new Error('args');
const until = async (f, ms) => { const t = Date.now(); for (;;) { if (await f()) return Date.now() - t; if (Date.now() - t > ms) return -1; await sleep(1500); } };
const stackOf = async n => JSON.stringify((await ok('GET', `${R}/stacks?pull_request=${n}`)).map(s => [s.number, s.open, s.pull_requests.map(p => [p.number, p.state, p.draft])]));
async function rebaseOne(n) { const [p] = await state([n]), r = await update(p); console.log(`rebase #${n}`, JSON.stringify(r.errors ?? 'accepted'));
  if (r.errors) return; const ms = await until(async () => (await state([n]))[0].headRefOid !== p.headRefOid, 30000); console.log(`  head changed after ${ms}ms (-1 = not within 30s)`); }
async function single() { const b = `sandbox/single-${run}`; await ok('POST', `${R}/git/refs`, { ref: `refs/heads/${b}`, sha: await head(TRUNK) });
  await putFile(b, `sandbox/conf-${run}-3.txt`, 'a different line\n', `conflicting change ${run}`);
  return (await ok('POST', `${R}/pulls`, { title: `[sandbox] single ${run}`, head: b, base: TRUNK, body: 'Disposable.' })).number; }
const [conf, closed, draft, appr, one] = await Promise.all([...['conf', 'closed', 'draft', 'appr'].map(x => mkstack(`${x}-${run}`)), single()]);
console.log({ conf, closed, draft, appr, one });
await settle([...conf.prs, ...closed.prs, ...draft.prs, ...appr.prs, one]);

console.log('\n#### F. dissolve a Stack'); const u = await api('POST', `${R}/stacks/${dissolve}/unstack`); console.log('unstack', u.status, JSON.stringify(u.body)?.slice(0, 300));
console.log('\n#### G. draft middle PR, merge from top');
const [dm] = await state([draft.prs[1]]);
console.log(JSON.stringify(await gql('mutation($i:ConvertPullRequestToDraftInput!){convertPullRequestToDraft(input:$i){pullRequest{number isDraft}}}', { i: { pullRequestId: dm.id } })));
await merge(draft.prs[2], { merge_method: 'squash' }); await state(draft.prs, 'draft middle'); console.log('stack', await stackOf(draft.prs[0]));
console.log('\n#### H. closed middle PR, merge from top');
await ok('PATCH', `${R}/pulls/${closed.prs[1]}`, { state: 'closed' }); console.log('stack', await stackOf(closed.prs[0]));
await merge(closed.prs[2], { merge_method: 'squash' }); await state(closed.prs, 'closed middle'); console.log('stack', await stackOf(closed.prs[0]));

console.log('\n#### I. ordinary PR lands a change that conflicts with the top of a Stack');
if ((await state([one], 'ordinary PR'))[0].mergeStateStatus === 'BEHIND') { await rebaseOne(one); await settle([one]); }
const l = await api('PUT', `${R}/pulls/${one}/merge`, { merge_method: 'squash' }); console.log('legacy merge of unstacked PR', l.status, JSON.stringify(l.body)); if (l.status !== 200) process.exit(1);
for (const n of conf.prs) await rebaseOne(n);
await settle(conf.prs.slice(0, 2)); await state(conf.prs, 'top conflicts');
await merge(conf.prs[1], { merge_method: 'squash' });
const ms = await until(async () => (await state([conf.prs[2]]))[0].baseRefName === TRUNK, 30000); console.log('top retargeted after', ms, 'ms');
await state(conf.prs, 'after merging the middle'); console.log('stack', await stackOf(conf.prs[2]));
