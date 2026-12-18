// PROTOTYPE, throwaway. If Kodiax rebases only the PRs about to land, does GitHub cleanly rebase the skipped one above?
// Also: can a Stack be updated with merge commits instead? Uses sandbox/trunk2, which must have no rules.
// Usage: node 06-partial.mjs <run-suffix>
import { api, ok, R, head, mkstack, putFile, state, settle, update, merge, sleep } from './lib.mjs';
const run = process.argv[2], T2 = 'sandbox/trunk2'; if (!run) throw new Error('give a run suffix');
if ((await api('GET', `${R}/git/ref/heads/${T2}`)).status === 404) await ok('POST', `${R}/git/refs`, { ref: `refs/heads/${T2}`, sha: await head('sandbox/trunk') });
const rules = await ok('GET', `${R}/rules/branches/${encodeURIComponent(T2)}`); console.log('rules on trunk2', JSON.stringify(rules));
if (rules.length) throw new Error('trunk2 has rules');
const files = async prs => { for (const n of prs) console.log(`   #${n} files`, (await ok('GET', `${R}/pulls/${n}/files`)).map(f => f.filename).join(' ')); };
const trunk = async () => { for (const x of await ok('GET', `${R}/commits?sha=${encodeURIComponent(T2)}&per_page=6`)) console.log(`   trunk2 ${x.sha.slice(0, 8)} parents=${x.parents.length} ${x.commit.verification.reason} ${x.commit.message.split('\n')[0]}`); };
async function bring(prs, method) { for (const n of prs) { const [p] = await state([n]), r = await update(p, method);
  if (r.errors) { console.log(`${method} #${n}`, JSON.stringify(r.errors)); return false; }
  const t = Date.now(); while ((await state([n]))[0].headRefOid === p.headRefOid) { if (Date.now() - t > 60000) { console.log(`${method} #${n}: head never changed`); return false; } await sleep(1000); }
  console.log(`${method} #${n}: new head after ${Date.now() - t}ms`); } return true; }
const stacks = await Promise.all(['psquash', 'pmerge', 'mupd'].map(x => mkstack(`${x}-${run}`, 3, T2))); const [sq, mg, mu] = stacks; console.log(JSON.stringify({ sq, mg, mu }));
await settle(stacks.flatMap(s => s.prs)); await putFile(T2, `sandbox/trunk2-${run}.txt`, 'moved\n', `move trunk2 for ${run}`); await sleep(3000);
for (const [s, method] of [[sq, 'squash'], [mg, 'merge']]) {
  console.log(`\n#### rebase bottom two only, land the middle PR, method ${method}`); await state(s.prs, 'stale');
  if (!await bring(s.prs.slice(0, 2), 'REBASE')) continue;
  await settle(s.prs); await state(s.prs, 'bottom two rebased, top skipped'); await files(s.prs);
  const old = (await state([s.prs[2]]))[0].headRefOid; await merge(s.prs[1], { merge_method: method });
  const t = Date.now(); while ((await state([s.prs[2]]))[0].headRefOid === old && Date.now() - t < 60000) await sleep(1000);
  console.log('top PR head changed:', (await state([s.prs[2]]))[0].headRefOid !== old, `${Date.now() - t}ms`);
  await settle(s.prs); await state(s.prs, 'after landing'); await files([s.prs[2]]); await trunk();
}
console.log('\n#### update the whole Stack with MERGE, then land it, method squash');
if (await bring(mu.prs, 'MERGE')) { await settle(mu.prs); await state(mu.prs, 'updated by merge'); await merge(mu.prs[2], { merge_method: 'squash' }); await state(mu.prs, 'after landing attempt'); await trunk(); }
