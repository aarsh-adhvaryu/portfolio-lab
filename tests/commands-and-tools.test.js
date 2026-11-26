const H=require('./harness.js');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{ await sleep(2500); const T=H.T(); const S=T.S;
 console.log('live',S.live,'holdings',S.holdings.length,'nb',!!S.nb,S.nbErr||'','watch',S.watch.length,'cash',S.cash,'macro',Object.keys(S.macro).join(','));
 const cmds=['help','refresh','simulate','exposure','options NIFTY','test INFY','entry INFY','tax INFY','bbs ATHERENERG','macro','score','past','testalert','alerts','notebook','why ATHERENERG','pre','mid','post','candles INFY','today INFY','sectors','together INFY TCS','pulse','buy ATHERENERG 20000 at 1500 1600','add NSE:SBIN','remove NSE:SBIN','loop'];
 for(const c of cmds){ const e0=H.errs.length; let r; try{ r=await Promise.race([T.command(c), sleep(20000).then(()=>'TIMEOUT')]); }catch(e){ r='THROW '+(e.stack||e.message||JSON.stringify(e)).slice(0,250);} console.log(('/'+c).padEnd(36), String(r===undefined?'(ok)':r).replace(/\s+/g,' ').slice(0,110), H.errs.length>e0?' ERR:'+H.errs.slice(e0).join(' | ').slice(0,200):''); }
 // every tool, auto and chat
 for(const auto of [true,false]){ for(const t of T.tools(auto)){ const inp={page_state:{},forecast_range:{symbol:'INFY',sessions:20},entry_price:{symbol:'INFY'},run_timing_tests:{symbol:'NIFTYBEES'},run_custom_test:{symbol:'INFY',dip:0.05,lookback:20},simulate_portfolio:{},macro_state:{},exposure:{},option_range:{symbol:'NIFTY'},tax_estimate:{symbol:'INFY',qty:10},library_search:{query:'tariff'},records:{action:'notebook'},buy_plan:{symbol:'ATHERENERG',amount:20000,levels:[1500,1600]},rule_test:{conditions:[{indicator:'rsi',n:14,op:'<',value:30}],hold_days:20,symbols:['INFY']},sectors:{},move_together:{extra:['NSE:INFY','NSE:TCS']},performance:{symbol:'ATHERENERG'},plan:{action:'get',symbol:'ATHERENERG'},watchlist:{action:'show',symbol:'INFY'},kite_data:{action:'quote',instruments:['NSE:INFY']},web_search:{objective:'why Ather fell',queries:['Ather Energy shares']},read_link:{url:'https://example.com'}}[t.name]||{};
  let r; try{ r=await Promise.race([t.execute(inp,{signal:new AbortController().signal}), sleep(20000).then(()=>({error:'TIMEOUT'}))]); }catch(e){ r={THROW:(e.message||e.code||JSON.stringify(e))}; }
  const js=JSON.stringify(r)||'undefined'; console.log((auto?'auto ':'chat ')+t.name.padEnd(20), js.length, js.slice(0,120)); } }
 console.log('ERRORS',H.errs.length, H.errs.slice(0,8).join('\n'));
 console.log('prompt sizes', H.sampleCalls.map(x=>x.len).sort((a,b)=>b-a).slice(0,5));
 console.log('store docs', Object.keys(H.store));
 process.exit(0);
})();
