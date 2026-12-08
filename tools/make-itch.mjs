#!/usr/bin/env node
// Builds Giggaboo for itch.io, as one zip to upload as an HTML project that plays in the browser:
//
//   node tools/make-itch.mjs [path/to/giggaboo-itch.zip]     (default: marketing/itch/giggaboo-itch.zip)
//
// The zip holds the game list (index.html at the top, as itch needs), the leaderboard, every game on the list,
// the icons and the licence. On itch the games run inside a frame on itch's own web address, so the copy is
// adjusted (the files in this project are not touched):
// - visits are counted as coming from itch (?utm_source=itch), with the game list as the page;
// - the Share buttons share the real Giggaboo site, not itch's frame address;
// - the "Install as an app" button is hidden (installing doesn't work from inside a frame);
// - links to other sites open in a new tab, because sites like GitHub refuse to open inside a frame;
// - there is no offline service worker (itch serves the files itself).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const SITE = 'https://iamgnu.github.io/giggaboo/';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'marketing', 'itch', 'giggaboo-itch.zip'));
fs.mkdirSync(path.dirname(OUT), { recursive: true });
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

const list = read('index.html');
const games = [...new Set([...list.matchAll(/<a class="card [^"]*" href="([a-z0-9-]+)\/index\.html"/g)].map(m => m[1]))]
  .filter(g => fs.existsSync(path.join(ROOT, g, 'index.html')));
if (!games.length) { console.error('No games found on the game list'); process.exit(1); }

function swap(file, html, from, to) {
  if (!html.includes(from)) { console.error(`${file}: expected text not found, so the itch changes can't be made safely:\n  ${from.slice(0, 120)}`); process.exit(1); }
  return html.split(from).join(to);
}
const newTab = html => html.replace(/<a ([^>]*?)href="(https?:\/\/[^"]+)"([^>]*)>/g, (m, a, href, b) => /\btarget=/.test(a + b) ? m : `<a ${a}href="${href}" target="_blank" rel="noopener"${b}>`);

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'giggaboo-itch-'));
const put = (f, s) => { fs.mkdirSync(path.dirname(path.join(tmp, f)), { recursive: true }); fs.writeFileSync(path.join(tmp, f), s); };

// The game list
let html = list;
html = swap('index.html', html, "    q.set('q', location.search || '');", "    q.set('q', '?utm_source=itch'); // itch.io copy: every visit here comes from itch");
html = swap('index.html', html, "  countVisit(location.pathname.replace(/index\\.html$/, ''), document.title, false);", "  countVisit('/', document.title, false);");
html = swap('index.html', html, "  const base = /^https?:$/.test(location.protocol) ? location.href.split('#')[0].split('?')[0].replace(/index\\.html$/, '') : 'https://iamgnu.github.io/giggaboo/';",
  `  const base = '${SITE}'; // itch.io copy: share the real site`);
html = swap('index.html', html, '</head>', '<style>/* itch.io copy: no installing from inside a frame */ .install, .install-hint { display: none !important; }</style>\n</head>');
put('index.html', newTab(html));
put('leaderboard.html', newTab(read('leaderboard.html')));

// The games: the Share button shares the game on the real site
const SHARE_FROM = "  var url = String(location.href).split('#')[0].split('?')[0].replace(/index\\.html$/, '');";
for (const g of games) {
  const f = g + '/index.html';
  put(f, swap(f, read(f), SHARE_FROM, `  var url = '${SITE}${g}/'; // itch.io copy: share the game on the real site`));
}
for (const f of fs.readdirSync(path.join(ROOT, 'icons'))) fs.copyFileSync(path.join(ROOT, 'icons', f), (fs.mkdirSync(path.join(tmp, 'icons'), { recursive: true }), path.join(tmp, 'icons', f)));
for (const f of ['LICENSE', 'manifest.webmanifest']) if (fs.existsSync(path.join(ROOT, f))) fs.copyFileSync(path.join(ROOT, f), path.join(tmp, f));

fs.rmSync(OUT, { force: true });
const z = spawnSync('zip', ['-q', '-r', '-9', OUT, '.'], { cwd: tmp, encoding: 'utf8' });
if (z.status !== 0) { console.error('Making the zip needs the zip command: ' + (z.stderr || z.error)); process.exit(1); }
const files = spawnSync('zip', ['-sf', OUT], { encoding: 'utf8' }).stdout.split('\n').filter(l => /^\s+\S/.test(l)).length;
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`Wrote ${OUT}: ${games.length} games, ${files} files, ${(fs.statSync(OUT).size / 1048576).toFixed(1)} MB`);
