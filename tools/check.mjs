// Checks the plans and the links of this repository: node tools/check.mjs
// A plan is in the open or the closed index, as the first line of its implementation.md says.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = f => readFileSync(f, 'utf8');
const problems = [];
const say = (file, text) => problems.push(`${relative(root, file).replaceAll('\\', '/')}: ${text}`);

const pages = readdirSync(root, { recursive: true })
  .map(f => f.replaceAll('\\', '/'))
  .filter(f => f.endsWith('.md') && !/(^|\/)(\.git|\.cache|private)\//.test(f))
  .map(f => join(root, f));

// Links to files and headings
const slug = t => t.toLowerCase().replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/ /g, '-');
const headings = f => read(f).split(/\r?\n/).filter(l => /^#+ /.test(l)).map(l => slug(l.replace(/^#+ /, '')));
const links = f => [...read(f).matchAll(/\]\((?![a-z]+:)([^)\s]+)\)/g)].map(m => m[1].split('#')).map(([to, head]) => ({ to: to ? join(dirname(f), to) : f, head, text: to }));
let count = 0;
for (const f of pages) for (const l of links(f)) {
  count++;
  if (!existsSync(l.to)) say(f, `link to a missing file ${l.text}`);
  else if (l.head && !headings(l.to).includes(l.head)) say(f, `link to a missing heading ${l.text}#${l.head}`);
}

// Plans and their indexes
const listed = name => new Set(links(join(root, 'plans', name)).map(l => l.to).filter(t => t.endsWith('plan.md')).map(dirname));
const open = listed('open.md'), closed = listed('closed.md');
const plans = pages.filter(f => /[\\/]plans[\\/]\d{4}-\d\d[\\/]\d\d[\\/][^\\/]+[\\/]plan\.md$/.test(f)).map(dirname);
for (const p of plans) {
  const log = join(p, 'implementation.md');
  const status = existsSync(log) && read(log).split(/\r?\n/)[0].match(/^Status: (Open|Closed)$/)?.[1];
  if (!status) { say(p, 'implementation.md must start with "Status: Open" or "Status: Closed"'); continue; }
  if (open.has(p) !== (status === 'Open')) say(p, `is ${status}, but ${open.has(p) ? 'is' : 'is not'} in open.md`);
  if (closed.has(p) !== (status === 'Closed')) say(p, `is ${status}, but ${closed.has(p) ? 'is' : 'is not'} in closed.md`);
}

console.log(problems.length ? problems.join('\n') : `${plans.length} plans and ${count} links are fine`);
process.exitCode = problems.length ? 1 : 0;
