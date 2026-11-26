// First run: no notebook connected yet, then /notebook <link> connects it and remembers it.
const H = require('./harness.js'); const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  await sleep(1500); const T = H.T(), X = globalThis.X, fail = [];
  const ID = 'AbCdEfGhIjKlMnOpQrStUvWxYz_0123456789';
  if (X.sheetIdOf(`https://docs.google.com/spreadsheets/d/${ID}/edit#gid=0`) !== ID) fail.push('link not parsed');
  if (X.sheetIdOf(ID) !== ID) fail.push('bare id not accepted');
  if (X.sheetIdOf('hello there') !== '') fail.push('garbage accepted');

  delete H.store['data/users/u_test/settings']; X.NB.id = '';
  await X.loadConfig(); const nb0 = await X.loadNotebook(true);
  if (nb0 !== null || X.NB.id !== '') fail.push('read a notebook with none connected');
  if (!/no notebook connected/i.test(T.S.nbErr)) fail.push('no setup hint: ' + T.S.nbErr);

  const bad = await T.command('/notebook not-a-link');
  if (!/does not look like/i.test(String(bad))) fail.push('bad link not refused: ' + bad);
  const ok = await T.command(`/notebook https://docs.google.com/spreadsheets/d/${ID}/edit`);
  console.log('connect:', ok);
  if (!/Notebook connected/.test(String(ok))) fail.push('connect failed: ' + ok);
  if (H.store['data/users/u_test/settings']?.sheetId !== ID) fail.push('id not saved with its case: ' + JSON.stringify(H.store['data/users/u_test/settings']));
  X.NB.id = ''; await X.loadConfig(); if (X.NB.id !== ID) fail.push('id not loaded back');

  const mp = X.moneyPlan([]); if (mp.cases.length || !mp.note) fail.push('money plan without amounts should only explain');
  console.log('ERRORS', fail.length + H.errs.length, fail.join(' | '), H.errs.slice(0, 3).join(' | '));
  process.exit(0);
})();
