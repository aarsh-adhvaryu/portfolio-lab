# Tests

`harness.js` pulls the terminal's main script out of `terminal/index.html` and runs it in Node with a fake browser (DOM, timers,
localStorage), a fake artifact store (which returns frozen objects, like the real one), and stub connectors for Kite, Google Sheets,
Parallel Search, Alpha Vantage and the model (`sample`). All data is synthetic, except `fixtures/infy_daily.json`, which is public
INFY daily candles.

Run each file with Node 18 or newer:

```
cd tests
for f in *.test.js; do node "$f"; done
```

Each prints `ERRORS 0` when it passes.

| File | What it checks |
|---|---|
| commands-and-tools.test.js | slash commands, tool routing, tool size limits, the fallback when the model refuses tools |
| screens-notebook-us.test.js | Desk, Lab and US screens, notebook reads, the US buy plan |
| monitor-and-catchup.test.js | `/monitor`, name to symbol lookup, the "while you were away" catch-up |
| notebook-watchlist.test.js | watchlist edits go to the Watchlist tab (never Profile), approval cards, alert levels |
| memory-calc-deepdesk.test.js | memory, the calculator, the money plan, sending jobs to the deep desk |
| deep-desk-timing.test.js | "now", "after close", "before open", "at 7pm", "tomorrow" scheduling |
| frozen-store.test.js | every loader copes with frozen store objects |
