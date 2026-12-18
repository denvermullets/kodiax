// PROTOTYPE, throwaway. Whose title does each squash commit get when a Stack lands through one merge-async?
// The trunk needs one approval, so create first, have a human approve, then merge.
// Usage: node 05-titles.mjs create <name> | merge <name> <bottom-pr> <top-pr> [custom]
import { ok, R, TRUNK, mkstack, putFile, settle, merge, state, update, sleep } from './lib.mjs';
const [cmd, name, a, b, custom] = process.argv.slice(2);
if (cmd === 'create') {
  const s = await mkstack(name, 2);
  // second commit on the top PR only: GitHub's default title can differ between one-commit and many-commit PRs
  await putFile(`sandbox/${name}/2`, `sandbox/${name}-2b.txt`, 'b\n', `${name} part 2 second commit`);
  console.log(s); console.log('settle ms', await settle(s.prs)); await state(s.prs, 'created');
} else if (cmd === 'merge') {
  const prs = [+a, +b], before = await state(prs, 'before');
  if (before.some(p => p.reviewDecision !== 'APPROVED')) throw new Error('both PRs need approval first');
  if (before[0].mergeStateStatus === 'BEHIND') { for (const n of prs) { const [p] = await state([n]), r = await update(p); if (r.errors) throw new Error(JSON.stringify(r.errors));
    const t = Date.now(); while ((await state([n]))[0].headRefOid === p.headRefOid) { if (Date.now() - t > 60000) throw new Error('head never changed'); await sleep(1000); } } await settle(prs); await state(prs, 'rebased'); }
  await merge(prs[1], { merge_method: 'squash', ...(custom ? { commit_title: 'CUSTOM TITLE', commit_message: 'CUSTOM BODY' } : {}) });
  for (const x of await ok('GET', `${R}/commits?sha=${encodeURIComponent(TRUNK)}&per_page=3`)) console.log(`   ${x.sha.slice(0, 8)} ${JSON.stringify(x.commit.message)}`);
} else throw new Error('create or merge');
