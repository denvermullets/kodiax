// PROTOTYPE, throwaway. Do approvals survive updating a Stack with merge commits, and can it then land by the rebase method?
// Usage: node 08-merge-approvals.mjs <mover-bottom> <mover-top> <bottom> <top>   (all approved, trunk strict with stale-approval dismissal)
import { ok, R, TRUNK, state, settle, update, merge, sleep } from './lib.mjs';
const [a, b, c, d] = process.argv.slice(2).map(Number), prs = [c, d];
const rules = await ok('GET', `${R}/rules/branches/${encodeURIComponent(TRUNK)}`), rp = rules.find(r => r.type === 'pull_request')?.parameters;
console.log('rules', rules.map(r => r.type).join(' '), JSON.stringify(rp));
if (rules.some(r => r.type === 'required_signatures') || !(rp?.required_approving_review_count >= 1) || !rp.dismiss_stale_reviews_on_push) throw new Error('ruleset is not restored');
const end = Date.now() + 45 * 60e3; while ((await state([a, b, c, d])).some(p => p.reviewDecision !== 'APPROVED')) { if (Date.now() > end) throw new Error('timed out waiting for approvals'); await sleep(10000); }
await state([a, b, c, d], 'before');
const reviews = async () => { for (const n of prs) console.log(`   #${n} reviews`, JSON.stringify((await ok('GET', `${R}/pulls/${n}/reviews`)).map(r => [r.state, r.commit_id?.slice(0, 8)]))); };
const m = await merge(b, { merge_method: 'squash' }); if (m.body?.status !== 'merged') throw new Error('mover stack did not land');
await sleep(5000); await state(prs, 'stale'); await reviews();
for (const n of prs) { const [p] = await state([n]), r = await update(p, 'MERGE'); if (r.errors) throw new Error(JSON.stringify(r.errors));
  const t = Date.now(); while ((await state([n]))[0].headRefOid === p.headRefOid) { if (Date.now() - t > 60000) throw new Error('head never changed'); await sleep(1000); } console.log(`MERGE #${n}: new head after ${Date.now() - t}ms`); }
await settle(prs); await sleep(5000); await state(prs, 'updated by merge: are approvals still there?'); await reviews();
await merge(d, { merge_method: 'rebase' }); await state(prs, 'after landing by rebase');
for (const x of await ok('GET', `${R}/commits?sha=${encodeURIComponent(TRUNK)}&per_page=6`)) console.log(`   trunk ${x.sha.slice(0, 8)} parents=${x.parents.length} ${x.commit.verification.reason} ${x.commit.message.split('\n')[0]}`);
