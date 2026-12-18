// PROTOTYPE, throwaway. On a strict trunk that requires signed commits, which kind of Stack update can still land?
// Waits for a human to require signed commits and set required approvals to 0 on sandbox/trunk.
// Usage: node 07-signed.mjs <run-suffix>
import { ok, R, TRUNK, mkstack, putFile, head, state, settle, update, merge, sleep } from './lib.mjs';
const run = process.argv[2]; if (!run) throw new Error('give a run suffix');
const end = Date.now() + 40 * 60e3; let rules;
for (;;) { rules = await ok('GET', `${R}/rules/branches/${encodeURIComponent(TRUNK)}`);
  const strict = rules.some(r => r.type === 'required_status_checks' && r.parameters.strict_required_status_checks_policy), pr = rules.find(r => r.type === 'pull_request');
  if (strict && rules.some(r => r.type === 'required_signatures') && !(pr?.parameters.required_approving_review_count > 0)) break;
  if (Date.now() > end) { console.log('timed out waiting for the ruleset', JSON.stringify(rules)); process.exit(1); } await sleep(10000); }
console.log('rules', JSON.stringify(rules));
const trunk = async () => { for (const x of await ok('GET', `${R}/commits?sha=${encodeURIComponent(TRUNK)}&per_page=6`)) console.log(`   trunk ${x.sha.slice(0, 8)} parents=${x.parents.length} ${x.commit.verification.reason} ${x.commit.message.split('\n')[0]}`); };
async function bring(prs, method) { for (const n of prs) { const [p] = await state([n]), r = await update(p, method);
  if (r.errors) { console.log(`${method} #${n}`, JSON.stringify(r.errors)); return false; }
  const t = Date.now(); while ((await state([n]))[0].headRefOid === p.headRefOid) { if (Date.now() - t > 60000) { console.log(`${method} #${n}: head never changed`); return false; } await sleep(1000); }
  console.log(`${method} #${n}: new head after ${Date.now() - t}ms`); } return true; }
const cases = [['MERGE', 'squash'], ['MERGE', 'merge'], ['REBASE', 'squash'], ['REBASE', 'merge']];
const stacks = await Promise.all(cases.map(([u, m]) => mkstack(`sig-${u.toLowerCase()}-${m}-${run}`, 2)));
// a lone PR lands first, so every Stack starts out of date
const mb = `sandbox/mover-${run}`; await ok('POST', `${R}/git/refs`, { ref: `refs/heads/${mb}`, sha: await head(TRUNK) }); await putFile(mb, `sandbox/mover-${run}.txt`, 'x\n', `mover ${run}`);
const mover = (await ok('POST', `${R}/pulls`, { title: `[sandbox] mover ${run}`, head: mb, base: TRUNK, body: 'Stack prototype, disposable.' })).number;
console.log('mover', mover, 'stacks', JSON.stringify(stacks)); await settle([mover, ...stacks.flatMap(s => s.prs)]);
console.log('mover merge', JSON.stringify(await ok('PUT', `${R}/pulls/${mover}/merge`, { merge_method: 'squash' })));
for (const [i, [u, m]] of cases.entries()) { const { prs } = stacks[i];
  console.log(`\n#### update by ${u}, land by ${m}`); await state(prs, 'stale');
  if (!await bring(prs, u)) continue;
  await settle(prs); await state(prs, 'updated'); await merge(prs[1], { merge_method: m }); await state(prs, 'after landing attempt'); await trunk(); }
