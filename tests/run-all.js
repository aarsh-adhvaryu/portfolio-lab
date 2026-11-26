// Runs every *.test.js in this folder in its own Node process and fails if any prints a non-zero ERRORS count.
const {spawnSync} = require('child_process'), fs = require('fs'), path = require('path');
const files = fs.readdirSync(__dirname).filter(f => f.endsWith('.test.js')).sort();
let failed = 0;
for (const f of files) {
  const t0 = Date.now(), r = spawnSync(process.execPath, [path.join(__dirname, f)], {cwd: __dirname, encoding: 'utf8', timeout: 15 * 60e3, maxBuffer: 64 << 20});
  const out = (r.stdout || '') + (r.stderr || ''), m = out.match(/ERRORS (\d+)/g), n = m ? +m.at(-1).split(' ')[1] : null;
  const ok = r.status === 0 && n === 0;
  console.log(`${ok ? 'pass' : 'FAIL'}  ${f}  (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
  if (!ok) { failed++; console.log(out.split('\n').filter(l => /ERRORS|THROW|EVAL FAIL|Error/.test(l)).slice(0, 8).join('\n') || out.slice(-1500)); }
}
console.log(`\n${files.length - failed} of ${files.length} test files passed`);
process.exit(failed ? 1 : 0);
