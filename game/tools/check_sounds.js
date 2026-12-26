// node tools/check_sounds.js [6 7 8]: does every enemy of a chapter have its voice, its hit material and the sounds of its attacks in the files that the chapter loads?
// A chapter loads the common files and its own sfx_chN.mp3 only, so an enemy that comes back from an older chapter needs copies of its sounds.
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '..');
const cut = (t, i) => { let d = 0, j = i, q = ''; for (; j < t.length; j++) { const c = t[j]; if (q) { if (c === '\\') j++; else if (c === q) q = ''; continue; } if (c === '"' || c === "'") { q = c; continue; } if (c === '{') d++; if (c === '}' && !--d) break; } return t.slice(i, j + 1); };
const read = f => fs.readFileSync(path.join(D, f), 'utf8'), map = JSON.parse(cut(read('sfx_map.js'), read('sfx_map.js').indexOf('window.HZ_SFX=') + 14));
const s2 = read('sfx2.js'), bt = read('battle.js'), also = eval('(' + cut(s2, s2.indexOf('{', s2.indexOf('var ALSO ='))) + ')');
const FOE = eval('(' + cut(bt, bt.indexOf('{', bt.indexOf('const FOE='))) + ')'), fi = bt.indexOf('FOES={', bt.indexOf('const FOE=')), FOES = eval('(' + cut(bt, fi + 5) + ')'), STUFF = eval('(' + cut(bt, bt.indexOf('{', bt.indexOf('const STUFF='))) + ')');
const have = {}, files = {}; for (const f in map) for (const e of map[f]) (files[e.n] = files[e.n] || new Set()).add(f);
const loaded = (n, c) => { const a = also[n] ? also[n][0] : n, f = files[n] || files[a]; if (!f) return false; return [...f].some(q => !/^sfx_ch\d/.test(q) || q === `sfx_ch${c}.mp3`); };
global.window = global; const HZ = require(path.join(D, 'engine.js')); global.HZ = HZ; let S = null;
for (const f of fs.readdirSync(D).filter(f => /^stages(_ch)?\d*\.js$/.test(f)).sort()) { try { S = require(path.join(D, f)); } catch (e) { console.log('not read:', f, e.message); } }
const ST = S.all(), vw = read('view.js'), KIND = (() => { const m = vw.match(/KIND\s*=\s*\{/); return m ? eval('(' + cut(vw, m.index + m[0].length - 1) + ')') : {}; })();
let bad = 0; const want = process.argv.slice(2).map(Number);
for (let c = 1; c <= 25; c++) {
  if (want.length && !want.includes(c)) continue; const L = Object.values(ST).filter(s => +s.id.split('-')[0] === c); if (!L.length) continue;
  const rf = path.join(D, `rules${c}.js`), rules = fs.existsSync(rf) ? fs.readFileSync(rf, 'utf8') : '', def = {}, ids = {}, miss = {};
  for (const s of L) { Object.assign(def, HZ.MOBS, s.mobs || {}); for (const g of s.groups || []) for (const [id] of [...(g.list || []), ...(g.second || []), ...(g.third || [])]) (ids[id] = ids[id] || new Set()).add(s.id); }
  for (const id in def) if (new RegExp(`['"]${id}['"]`).test(rules)) (ids[id] = ids[id] || new Set()).add('rules');
  const no = (s, id) => (miss[s] = miss[s] || new Set()).add(id + ' ' + [...ids[id]].join(','));
  for (const id in ids) {
    const d = def[id], k = KIND[id] || id; if (!d) { console.log('  no such enemy:', id); continue; }
    for (const s of ['', '_hurt', '_end']) if (!loaded('v_' + k + s, c)) no('v_' + k + s, id);
    const m = d.material || STUFF[id] || (d.boss ? 'iron' : 'cloth'); if (!loaded('mat_' + m, c)) no('mat_' + m, id);
    for (const a of d.attacks || []) { const n = FOE[a.name] || FOES[a.shape] || 'swipe', s = n[0] === '!' ? n.slice(1) : 'foe_' + n; if (!loaded(s, c)) no(s, `"${a.name}" ${id}`.replace(/^("[^"]*") (.*)$/, '$2') ); }
  }
  console.log('chapter', c, '-', Object.keys(ids).join(' ')); for (const s in miss) { bad++; console.log('   missing', s.padEnd(22), [...miss[s]].join(' | ')); }
}
console.log(bad ? bad + ' sounds missing' : 'every enemy has its sounds');
