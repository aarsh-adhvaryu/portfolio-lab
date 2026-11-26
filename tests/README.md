# Tests

`harness.js` pulls the terminal's main script out of `terminal/index.html` and runs it in Node with a fake browser (DOM, timers,
localStorage), a fake artifact store (which returns frozen objects, like the real one), and stub connectors for Kite, Google Sheets,
Parallel Search, Alpha Vantage and the model (`sample`). All data is synthetic, except `fixtures/infy_daily.json`, which is public
INFY daily candles.

Run them all with Node 18 or newer (no install step):

```
npm test
```

`run-all.js` runs each `*.test.js` in its own process; a file passes when it prints `ERRORS 0`. One file: `node tests/setup.test.js`.

| File | What it checks |
|---|---|
| commands-and-tools.test.js | slash commands, tool routing, tool size limits, the fallback when the model refuses tools |
| screens-notebook-us.test.js | Desk, Lab and US screens, notebook reads, the US buy plan |
| monitor-and-catchup.test.js | `/monitor`, name to symbol lookup, the "while you were away" catch-up |
| notebook-watchlist.test.js | watchlist edits go to the Watchlist tab (never Profile), approval cards, alert levels |
| memory-calc-deepdesk.test.js | memory, the calculator, the money plan with planned buys, sending jobs to the deep desk |
| deep-desk-timing.test.js | "now", "after close", "before open", "at 7pm", "tomorrow" scheduling |
| frozen-store.test.js | every loader copes with frozen store objects |
| setup.test.js | first run with no notebook, `/notebook <link>`, the setting saved and read back |
| template.test.js | the notebook template parses into mix, limits, the pause rule, a planned buy and watchlist keys |
