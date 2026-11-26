const H=require('./harness.js');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ await sleep(2500); const T=H.T(),X=globalThis.X; const f=t=>new Date(t).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'});
 for(const q of ['now: research DMart','after close review my day','before open what happened overnight','at 4 pm check Ather','tomorrow 9am plan buys','at 21:30 test RSI rule on INFY','research Adani Green']) { const w=X.parseWhen(q); console.log(q.padEnd(40),'|',w.text,'|',w.at?f(w.at):'next run','|',w.said); }
 console.log(await T.command('/deep after close: review my day'));
 console.log(await T.command('/deep list')); console.log(await T.command('/deep cancel 1'));
 console.log('ERRORS',H.errs.length,H.errs.slice(0,3).join('\n')); process.exit(0); })();
