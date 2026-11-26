// The notebook template in templates/notebook parses into target mix, limits, the pause rule, a planned buy and watchlist keys.
const H = require('./harness.js'), fs = require('fs'), path = require('path'); const sleep = ms => new Promise(r => setTimeout(r, ms));
const csv = t => t.trim().split(/\r?\n/).map(l => { const o = []; let c = '', q = false; for (let i = 0; i < l.length; i++) { const ch = l[i]; if (q) { if (ch === '"' && l[i + 1] === '"') { c += '"'; i++; } else if (ch === '"') q = false; else c += ch; } else if (ch === '"') q = true; else if (ch === ',') { o.push(c); c = ''; } else c += ch; } o.push(c); return o; });
(async () => {
  await sleep(1500); const X = globalThis.X, fail = [], dir = path.join(__dirname, '..', 'templates', 'notebook');
  const nb = X.parseNotebook(csv(fs.readFileSync(path.join(dir, 'Profile.csv'), 'utf8')), csv(fs.readFileSync(path.join(dir, 'Watchlist.csv'), 'utf8')));
  const t = nb.target, sum = ['index', 'gold', 'stocks', 'intl', 'cash'].reduce((a, k) => a + (t[k] || 0), 0);
  if (Math.abs(sum - 1) > 1e-9) fail.push('target mix does not add to 100%: ' + JSON.stringify(t));
  for (const k of ['stock', 'sector', 'gold', 'intl']) if (!(nb.limit[k] > 0)) fail.push('limit missing: ' + k);
  if (nb.rule.pauseAbove !== 0.2) fail.push('pause rule: ' + nb.rule.pauseAbove);
  if (!nb.settings.some(s => /^Planned buy/i.test(s.item))) fail.push('no planned buy row');
  if (nb.settings.some(s => /^HISTORY/i.test(s.item))) fail.push('read past the HISTORY line');
  if (!nb.watch.some(w => w.key === 'NSE:INFY')) fail.push('watchlist key not parsed');
  console.log('template:', JSON.stringify({target: t, limit: nb.limit, rule: nb.rule, watch: nb.watch.map(w => w.key)}));
  console.log('ERRORS', fail.length + H.errs.length, fail.join(' | '));
  process.exit(0);
})();
