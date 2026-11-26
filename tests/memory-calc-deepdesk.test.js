const H=require('./harness.js');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ await sleep(2500); const T=H.T(),X=globalThis.X;
 console.log('calc', X.calc('round(total*0.4 - stocks, 0)',{total:2949386,stocks:395857}), X.calc('min(1,2)+2^3'));
 try{X.calc('alert(1)')}catch(e){console.log('calc blocks', e.message)}
 const mp=X.moneyPlan([1000000,1500000]); console.log('planned', JSON.stringify(mp.planned_buys), '\n case1', JSON.stringify(mp.cases[0].parts)); if(!mp.planned_buys.length||mp.planned_buys[0].total!==300000||mp.planned_buys[0].units.NIFTYBEES!==500) throw new Error('planned buy not parsed'); if(mp.cases.length!==2) throw new Error('cases');
 console.log('rich', X.richText('**Split**\n| Part | Add |\n|---|---|\n| Stocks | ₹7.8L |\n| Gold | ₹2.8L |\nafter\n```chart {"type":"bar","title":"Add in Jan","labels":["Stocks","Gold"],"series":[{"name":"₹","values":[780000,280000]}]}```').slice(0,420));
 H.sampleCalls.length=0; await T.ask('Plan my January money split across the parts and compare 10 vs 15 lakh'); await sleep(200);
 console.log('deep call', JSON.stringify(H.sampleCalls.filter(c=>!c.json).map(c=>({turns:c.turns,tier:c.tier,tools:c.tools.join(',')}))), 'mem', X.MEM.items.slice(-1));
 console.log('deep cmd', await T.command('/deep research DMart valuation vs its own past'), 'q', JSON.stringify(X.DEEP.q.slice(-1)));
 H.store['data/users/u_test/deepa']={answers:[{id:'a1',qid:X.DEEP.q[0].id,t:Date.now(),kind:'answer',text:'**DMart**: done\n| A | B |\n|---|---|\n| 1 | 2 |'}],memory_add:[{id:'m1',kind:'decision',text:'DMart: no trigger yet'}],lastRun:Date.now()};
 await X.pollDeep(); console.log('feed', T.D.feed[0].kind, T.D.feed[0].text.slice(0,40), 'mem', X.MEM.items.length, 'qstatus', X.DEEP.q[0].status);
 console.log('memory cmd', (await T.command('memory')).slice(0,120));
 console.log('ERRORS',H.errs.length,H.errs.slice(0,4).join('\n')); process.exit(0); })();
