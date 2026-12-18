// PROTOTYPE, throwaway. Do approvals survive a bottom-up rebase with "dismiss stale approvals" on?
// Waits for the review rule and one approval per PR. Usage: node 04-approvals.mjs <bottom> <middle> <top>
import { ok, R, TRUNK, state, settle, update, merge, sleep } from './lib.mjs';
const prs = process.argv.slice(2).map(Number), end = Date.now() + 50 * 60e3; let rule, l;
for (;;) {
  rule = (await ok('GET', `${R}/rules/branches/${encodeURIComponent(TRUNK)}`)).find(r => r.type === 'pull_request')?.parameters;
  l = await state(prs);
  if (rule?.required_approving_review_count >= 1 && rule.dismiss_stale_reviews_on_push && l.every(p => p.reviewDecision === 'APPROVED')) break;
  if (Date.now() > end) { console.log('timed out; rule', JSON.stringify(rule)); await state(prs, 'at timeout'); process.exit(1); }
  await sleep(10000);
}
console.log('rule', JSON.stringify(rule)); await state(prs, 'approved, stale');
for (const n of prs) { const [p] = await state([n]), r = await update(p); if (r.errors) { console.log(JSON.stringify(r.errors)); process.exit(1); }
  const t = Date.now(); while ((await state([n]))[0].headRefOid === p.headRefOid) { if (Date.now() - t > 60000) { console.log(`#${n} head never changed`); process.exit(1); } await sleep(1000); } }
await settle(prs); await state(prs, 'rebased: are approvals still there?');
for (const n of prs) console.log(n, JSON.stringify((await ok('GET', `${R}/pulls/${n}/reviews`)).map(r => [r.state, r.commit_id?.slice(0, 8)])));
await merge(prs[2], { merge_method: 'squash' }); await state(prs, 'after whole-Stack merge');
