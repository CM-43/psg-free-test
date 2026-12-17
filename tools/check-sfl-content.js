/* ==========================================================================
   tools/check-sfl-content.js — THE CHECK FOR THE FREE TEST'S SFL CONTENT FILE

       node tools/check-sfl-content.js
       node tools/check-sfl-content.js path/to/content.js
       node tools/check-sfl-content.js path/to/content.js --not="Name One,Name Two"
                  (names that may not be in the file, such as places already used)

   It runs the game's own content check (the one that stops the game from
   starting), then the free test's extra rules. ERROR = the file may not go
   live. NOTE = look at it; a text a little too short or too long still plays.
   ========================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const args = process.argv.slice(2);
const not = (args.find(a => a.startsWith('--not=')) || '').slice(6).split(',').map(s => s.trim()).filter(Boolean);
const file = args.find(a => !a.startsWith('--')) || path.join(ROOT, 'sfl/data/sfl-free/content.js');
const errors = [], notes = [];

if (!fs.existsSync(file)) { console.log('ERROR  There is no file at ' + file); process.exit(1); }
const text = fs.readFileSync(file, 'utf8');

/* The game's own files, run the way a browser runs them. */
const box = { console };
box.window = box; box.addEventListener = function () {}; box.document = {};
vm.createContext(box);
for (const f of ['sfl/js/marking.js', 'sfl/js/content.js']) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), box, { filename: f });
}
try { vm.runInContext(text, box, { filename: 'content.js', timeout: 2000 }); }
catch (e) { console.log('ERROR  There is a typing mistake in the file: ' + e.message); process.exit(1); }
const c = box.SFL_CONTENT;
if (!c || typeof c !== 'object') { console.log('ERROR  The file does not start with "window.SFL_CONTENT = {"'); process.exit(1); }

const own = vm.runInContext('CONTENT.validate(window.SFL_CONTENT)', box);
own.errors.forEach(e => errors.push(e));
own.warnings.forEach(w => errors.push('(the game would start, but warns) ' + w));

/* The free test's own rules. */
if (c.results_mode !== 'demo') errors.push('results_mode must be "demo" (it is "' + c.results_mode + '").');
if (c.time_limit_minutes !== 30) errors.push('time_limit_minutes must be 30.');
if (c.skills) errors.push('The file must have no "skills" block.');
if (!c.labels || !c.labels.demo_note) errors.push('labels > demo_note is missing.');
[[/mock/i, 'the word "mock"'], [/case\s*mentor/i, 'the name of the course site'],
 [/harder than/i, '"harder than"'], [/guarantee/i, '"guarantee"']]
  .concat(not.map(n => [new RegExp(n.replace(/[^\w\s]/g, '.').replace(/\s+/g, '\\s+'), 'i'), 'the name "' + n + '"']))
  .forEach(([re, what]) => {
  const m = re.exec(text);
  if (m) errors.push('The file holds ' + what + ' (line ' + text.slice(0, m.index).split('\n').length + ').');
});

/* The percentile table and zones are the same in all three games. */
const rr = JSON.parse(fs.readFileSync(path.join(ROOT, 'redrock/data/rr7/version.json'), 'utf8')).benchmark;
const b = c.benchmark || {};
if (JSON.stringify(b.percentiles) !== JSON.stringify(rr.percentiles)) errors.push('benchmark > percentiles is not the table of the other games.');
if (JSON.stringify(b.zones) !== JSON.stringify(rr.zones)) errors.push('benchmark > zones is not the list of the other games.');

/* The stage texts are the same on all three days. */
(c.days || []).forEach((d, i) => {
  if (i && JSON.stringify([d.intros, d.instructions]) !== JSON.stringify([c.days[0].intros, c.days[0].instructions])) {
    errors.push((d.name || 'A day') + ': intros or instructions differ from Day 1.');
  }
});

/* Lengths, in words. */
const words = t => String(t || '').trim().split(/\s+/).filter(Boolean).length;
function length(t, from, to, where) {
  const n = words(t);
  if (n < from || n > to) notes.push(where + ': ' + n + ' words (asked for: ' + from + ' to ' + to + ').');
}
(c.days || []).forEach(d => {
  const a = d.answers || {};
  ['people', 'stations'].forEach(k => Object.keys(a[k] || {}).forEach(id => Object.keys(a[k][id]).forEach(q =>
    length(a[k][id][q].text, 24, 32, d.name + ' > ' + id + ' > ' + q))));
  (d.support || []).forEach(s => {
    length(s.message, 45, 55, d.name + ' > ' + s.id + ' > message');
    if (!/\n\n[^\n]*\?\s*$/.test(s.message || '')) notes.push(d.name + ' > ' + s.id + ': the message does not end in a question after a blank line.');
    const n = (s.options || []).map(o => words(o.text));
    (s.options || []).forEach(o => length(o.text, 25, 35, d.name + ' > ' + s.id + ' > option ' + o.id));
    if (Math.max(...n) - Math.min(...n) > 6) notes.push(d.name + ' > ' + s.id + ': the options differ by more than six words.');
  });
});

errors.forEach(e => console.log('ERROR  ' + e));
notes.forEach(n => console.log('NOTE   ' + n));
console.log((errors.length ? 'NOT READY: ' : 'READY: ') + errors.length + ' errors, ' + notes.length + ' notes.');
process.exit(errors.length ? 1 : 0);
