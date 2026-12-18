// PROTOTYPE, throwaway. Merge bottom / middle / whole Stack with each method, against a strict trunk.
// Usage: node 02-merge.mjs <run-suffix>
import { ok, gql, R, TRUNK, mkstack, putFile, state, settle, update, merge, sleep, count } from './lib.mjs';
const run = process.argv[2]; if (!run) throw new Error('give a run suffix');
const rules = await ok('GET', `${R}/rules/branches/${encodeURIComponent(TRUNK)}`);
if (!rules.some(r => r.type === 'required_status_checks' && r.parameters.strict_required_status_checks_policy)) throw new Error('strict ruleset is not on the sandbox trunk');
const trunk = async l => { const c = await ok('GET', `${R}/commits?sha=${encodeURIComponent(TRUNK)}&per_page=8`); console.log(`-- trunk ${l}\n` + c.map(x => `   ${x.sha.slice(0, 8)} parents=${x.parents.length} ${x.commit.verification.reason} ${x.commit.message.split('\n')[0]}`).join('\n')); };
const cost = async (l, f) => { const b = { ...count }, t = Date.now(), r = await f(); console.log(`[${l}] ${Date.now() - t}ms, rest +${count.rest - b.rest}, gql +${count.gql - b.gql}`); return r; };
async function rebaseStack(prs) { // bottom-up; the mutation is async, so wait for each new head
  for (const n of prs) { const [p] = await state([n]), r = await update(p); if (r.errors) { console.log(`rebase #${n}`, JSON.stringify(r.errors)); return false; }
    const t = Date.now(); while ((await state([n]))[0].headRefOid === p.headRefOid) { if (Date.now() - t > 60000) { console.log(`rebase #${n}: head never changed`); return false; } await sleep(1000); }
    console.log(`rebase #${n}: new head after ${Date.now() - t}ms`); }
  return true;
}
// The stacks are independent until something merges, so create them together.
const [m, s, r, f, g] = await Promise.all(['merge', 'squash', 'rebase', 'fail', 'auto'].map(x => mkstack(`${x}-${run}`)));
console.log({ m, s, r, f, g });
await settle([m, s, r, f, g].flatMap(x => x.prs));

console.log('\n#### A. up-to-date Stack: bottom PR only, method merge'); await state(m.prs, 'before');
await cost('merge bottom', () => merge(m.prs[0], { merge_method: 'merge' }));
await settle(m.prs); await state(m.prs, 'after bottom merged'); await trunk('after A');
console.log('\n#### A2. the rest from the top, no rebase by us');
await cost('merge rest', () => merge(m.prs[2], { merge_method: 'merge' })); await state(m.prs, 'after rest'); await trunk('after A2');

console.log('\n#### B. stale Stack: merge middle without rebasing'); await state(s.prs, 'stale');
await merge(s.prs[1], { merge_method: 'squash' }); await state(s.prs, 'after stale attempt');
console.log('\n#### B2. rebase bottom-up, then merge middle, method squash');
if (await cost('rebase stack', () => rebaseStack(s.prs))) { await settle(s.prs); await state(s.prs, 'rebased');
  await cost('merge middle', () => merge(s.prs[1], { merge_method: 'squash' })); await settle(s.prs); await state(s.prs, 'after middle merged'); await trunk('after B2'); }

console.log('\n#### C. stale Stack: rebase, then whole Stack, method rebase');
if (await cost('rebase stack', () => rebaseStack(r.prs))) { await settle(r.prs); await state(r.prs, 'rebased');
  await cost('merge whole', () => merge(r.prs[2], { merge_method: 'rebase' })); await state(r.prs, 'after whole merged'); await trunk('after C'); }

console.log('\n#### D. middle PR lacks its required check: does the bottom PR land?');
if (await rebaseStack(f.prs)) { await settle(f.prs);
  await putFile(`sandbox/fail-${run}/2`, `sandbox/fail-${run}-2b.txt`, 'no ci\n', 'no check on this commit [skip ci]');
  await sleep(5000); await state(f.prs, 'middle has no check, top is behind it');
  await merge(f.prs[1], { merge_method: 'squash' }); await state(f.prs, 'after merging from middle');
  await merge(f.prs[2], { merge_method: 'squash' }); await state(f.prs, 'after merging from top'); await trunk('after D'); }

console.log('\n#### E. GitHub stack auto-merge on a stale Stack'); const [top] = (await state(g.prs, 'stale')).slice(-1);
console.log(JSON.stringify(await gql('mutation($i:EnablePullRequestAutoMergeInput!){enablePullRequestAutoMerge(input:$i){pullRequest{number autoMergeRequest{mergeMethod enabledBy{login}}}}}', { i: { pullRequestId: top.id, mergeMethod: 'SQUASH', includeStack: true } })));
await sleep(60000); await state(g.prs, '60s after enabling: did GitHub update it?');
if (await rebaseStack(g.prs)) { await settle(g.prs); await sleep(20000); await state(g.prs, 'after we rebased it'); await trunk('after E'); }
console.log('\ntotal calls', count);
