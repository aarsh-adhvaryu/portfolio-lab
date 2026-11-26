const H=require('./harness.js');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ await sleep(2500); const T=H.T(),X=globalThis.X,D=T.D;
 for(const c of ['remove that and Nvidia','remove SBIN','add TCS below 3200','add the stock that fell most','unmonitor JPL']) { const r=await T.command(c); console.log(c.padEnd(30), String(r).slice(0,80)); }
 const rec=T.tools(false).find(t=>t.name==='records');
 console.log('guard', JSON.stringify(await rec.execute({action:'propose_setting',item:'EVENT until 28-Nov-2026: Jio',value:'remove'})));
 console.log('guard2', JSON.stringify(await rec.execute({action:'propose_setting',item:'Ather Energy',value:'x'})));
 await rec.execute({action:'propose_watch_change',item:'Ather Energy',field:'trigger',value:'Rs1,700/1,600/1,500 in thirds'});
 await rec.execute({action:'propose_watch_change',item:'Kotak Mahindra Bank',field:'archive',reason:'test'});
 const ids=D.props.slice(0,2).map(p=>p.id); console.log('cards', D.props.slice(0,2).map(p=>JSON.stringify(p.change)));
 for(const id of ids) globalThis.X.applyProp(id,true); await sleep(800);
 console.log('feed', D.feed.slice(0,4).map(f=>f.kind+': '+f.text.slice(0,100)));
 const ps=await T.tools(false).find(t=>t.name==='page_state').execute({}); console.log('terminal', JSON.stringify(ps.terminal));
 console.log('WRITES\n'+H.sheetWrites.join('\n')); console.log('ERRORS',H.errs.length,H.errs.slice(0,3).join('\n')); process.exit(0); })();
