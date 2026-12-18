// PROTOTYPE, throwaway. Can the App bring an out-of-date Stack up to date, bottom-up?
import { api, ok, R, TRUNK, head, mkstack, putFile, state, settle, update, count } from './lib.mjs';
if ((await api('GET', `${R}/git/ref/heads/${TRUNK}`)).status === 404) await ok('POST', `${R}/git/refs`, { ref: `refs/heads/${TRUNK}`, sha: await head('main') });
const name = process.argv[2], s = await mkstack(name); console.log(s);
console.log('settled ms', await settle(s.prs)); await state(s.prs, 'fresh');
await putFile(TRUNK, `sandbox/trunk-${name}.txt`, 'moved\n', `move trunk for ${name}`);
await settle(s.prs); await state(s.prs, 'trunk moved');
for (const n of s.prs.slice(0, 2)) { const r = await api('PUT', `${R}/pulls/${n}/update-branch`, { expected_head_sha: '0'.repeat(64) }); console.log(`REST update-branch #${n} (wrong sha on purpose)`, r.status, r.body.message); }
const before = { ...count };
for (const n of s.prs) { const [p] = await state([n]); console.log(`GraphQL REBASE #${n}`, JSON.stringify(await update(p))); await state(s.prs, `after rebasing #${n}`); }
console.log('settled ms', await settle(s.prs)); await state(s.prs, 'all rebased');
console.log('calls', before, count);
for (const n of s.prs) console.log(n, 'files', (await ok('GET', `${R}/pulls/${n}/files`)).map(f => f.filename));
