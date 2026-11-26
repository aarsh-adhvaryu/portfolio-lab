# Portfolio Terminal

A personal investing desk built on Claude: a live dashboard with a chat for Indian equities (NSE), gold and a US sleeve, plus a
scheduled agent in the cloud that does the heavy work (research, backtests, morning and close briefs) while the laptop is closed.

It reads markets and holdings, keeps a notebook of the owner's plan in Google Sheets, remembers his decisions, runs calculations in
code, and answers in plain words with tables and charts. **It never trades**: the broker connection is read-only, and every order is a
text ticket the owner places himself.

![Desk](docs/screenshots/desk.png)

## How it fits together

```
           ┌────────────────────────── Portfolio Terminal (terminal/index.html) ─────────────────────────┐
  owner ──▶│ Desk · Lab · US screens   chat with tool routing   memory   calculator   alerts   catch-up │
           └───────┬───────────────────────────┬──────────────────────────────┬──────────────────────────┘
                   │ connectors (MCP)          │ artifact database           │ quick model calls
                   ▼                           ▼                             ▼
     Kite (read-only) · Google Sheets ·    deepq (jobs he queues)       Claude, memoryless calls with a
     Parallel Search · Alpha Vantage       deepa (answers written back)  small tool set per question
                                                ▲
                                                │ every hour, 08:07–23:07 IST
                                   Deep desk: scheduled Claude Code agent (deep-desk/PROMPT.md)
                                   Python, backtests, research, notebook edits, morning/close briefs
```

- **Terminal**: one self-contained HTML page published as a Claude artifact (and installable as a desktop app). It holds the screens,
  the chat, and the logic; data it keeps between visits lives in the artifact's database.
- **Quick road**: each chat message gets a stable context (instructions, the notebook's current settings, his memory) and a live
  context (prices, holdings, what changed). The stable part goes first so it can be cached. A keyword router picks the tools for the
  question (5 base tools, up to 14, or 18 for deep questions) and keeps every tool description within the model's size limits.
- **Deep road**: anything long (a backtest, a study, "research X") is queued with a time (`now`, `after close`, `before open`,
  `at 7pm`, `tomorrow`). The scheduled agent picks it up, does the work with Python and the same connectors, and writes the answer back;
  the terminal shows it on the Desk and merges any decision into memory.
- **Notebook**: a Google Sheet is the source of truth for the plan (target mix, limits, rules, watchlist triggers). The terminal
  proposes changes as Yes/No cards and writes only after a Yes, keeping the old value on a History tab.

## Features

- **Desk**: holdings vs target mix, triggers near, a news and filings feed, "while you were away" catch-up after the laptop was closed.
- **Chat**: markdown tables and inline charts, attached PDFs, spreadsheets and chart screenshots, slash command palette (`/`).
- **Monitoring**: `/monitor NAME below 1700` watches a name and raises a desktop alert; levels can also be read from the notebook's triggers.
- **Memory**: decisions and open threads are extracted from the chat and from deep-desk answers, and fed back into every answer.
- **Calculations in code**: a safe calculator, a money-split planner, Indian capital-gains tax estimates, risk and range checks;
  numbers in an answer come from a tool, never from the model.
- **Lab**: a health view of the system itself: tool calls, failures, the scorecard of past views and how they scored.
- **US screen**: US holdings and watchlist, prices from Alpha Vantage (free tier, capped at 20 calls a day) with web prices as a fallback,
  and a buy planner that accounts for the yearly overseas remittance limit.
- **Light and dark themes**.

| Palette | Lab | US | Dark |
|---|---|---|---|
| ![](docs/screenshots/palette.png) | ![](docs/screenshots/lab.png) | ![](docs/screenshots/us.png) | ![](docs/screenshots/dark.png) |

Screenshots use sample prices and holdings.

## Setup

1. **Connectors** on claude.ai: Kite (Zerodha, read-only), Google Sheets, Parallel Search, Alpha Vantage.
2. **Notebook**: make a Google Sheet with tabs Profile (a `CURRENT SETTINGS` block ending at a `HISTORY` line), Watchlist, History,
   Scorecard. Put its id in `terminal/index.html` in place of `YOUR_NOTEBOOK_SHEET_ID`.
3. **Terminal**: publish `terminal/` (with `lib/`) as a Claude artifact and declare its capabilities: the four connectors, `sample`
   (with images), `db`, `desktop` and `user`.
4. **Deep desk**: create a scheduled Claude Code task with `deep-desk/PROMPT.md` (fill in the placeholders there), cron
   `CRON_TZ=Asia/Kolkata 7 8-23 * * *`, and the same connectors plus the claude-artifacts tools.

## Tests

`tests/` runs the terminal's script in Node against stub connectors and a frozen fake store; see [tests/README.md](tests/README.md).

## Safety rules built in

- Read-only broker access; no order, GTT or alert is ever placed, changed or cancelled.
- The plan changes only on the owner's Yes; every change is logged with the old value.
- Notebook cells are written as plain text (never starting with `+ - = @`).
- File passwords are typed locally and never stored.

Not financial advice. Tax figures are estimates to confirm with a CA.

## Credits

Designed and directed by Aarsh Adhvaryu; built with Claude (Anthropic) as the coding agent. Bundled libraries in `terminal/lib/`:
[PDF.js](https://github.com/mozilla/pdf.js) (Apache-2.0) and [SheetJS](https://sheetjs.com) (Apache-2.0).
No license has been chosen for this project's own code yet.
