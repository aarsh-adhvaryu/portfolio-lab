const H=require('./harness.js');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ 
 H.store['data/users/u_test/deepq']={items:[{id:'x',t:1,kind:'job',text:'old',status:'waiting'}]};
 H.store['data/users/u_test/desk']={feed:[],on:true,used:[],seen:{},briefed:{},props:[{id:'p1',change:{type:'watch_add',key:'NSE:SBIN'},reason:'r',t:1}],calls:[],deepSeen:{a0:1}};
 H.store['data/users/u_test/us']={hold:[{sym:'VOO',qty:1,avg:600}],watch:[],px:{VOO:{price:650,at:1}},lrs:0,pxAt:1,hist:{},av:{d:'2026-11-26',n:1}};
 H.store['data/users/u_test/memory']={items:[{t:1,kind:'decision',text:'x'}],at:1};
 await sleep(3000); const T=H.T(),X=globalThis.X;
 console.log(await T.command('/deep now: research Dmart'));
 console.log(await T.command('/deep list'));
 X.applyProp('p1',true); console.log('prop applied', T.D.props.length);
 console.log('us upd', JSON.stringify(await X.usUpdatePrices(true)));
 H.store['data/users/u_test/deepa']={answers:[{id:'a1',qid:'x',t:Date.now(),kind:'answer',text:'hi'}],lastRun:Date.now()}; await X.pollDeep(); console.log('poll ok', T.D.feed[0].kind);
 await T.command('/forget 1'); console.log('mem', X.MEM.items.length);
 console.log('ERRORS',H.errs.length,H.errs.slice(0,4).join('\n')); process.exit(0); })();
