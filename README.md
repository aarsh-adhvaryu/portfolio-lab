# Portfolio Terminal

[![tests](https://github.com/aarsh-adhvaryu/portfolio-lab/actions/workflows/test.yml/badge.svg)](https://github.com/aarsh-adhvaryu/portfolio-lab/actions/workflows/test.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A personal investing desk built on Claude: a live dashboard with a chat for Indian equities (NSE), gold and a US sleeve, plus a
scheduled agent in the cloud that does the heavy work (research, backtests, morning and close briefs) while your laptop is closed.

It reads markets and your holdings, keeps your plan in a Google Sheet you own, remembers your decisions, runs calculations in code,
and answers in plain words with tables and charts. **It never trades**: the broker connection is read-only, and every order is a
text ticket you place yourself.

**Who it is for:** investors in India with a Zerodha account and a claude.ai plan. Setup takes about 20 minutes: see
[docs/SETUP.md](docs/SETUP.md).

![Desk](docs/screenshots/desk.png)

## How it fits together

```
           ┌────────────────────────── Portfolio Terminal (terminal/index.html) ─────────────────────────┐
   user ──▶│ Desk · Lab · US screens   chat with tool routing   memory   calculator   alerts   catch-up │
           └───────┬───────────────────────────┬──────────────────────────────┬──────────────────────────┘
                   │ connectors (MCP)          │ artifact database           │ quick model calls
                   ▼                           ▼                             ▼
     Kite (read-only) · Google Sheets ·    deepq (jobs you queue)       Claude, memoryless calls with a
     Parallel Search · Alpha Vantage       deepa (answers written back)  small tool set per question
                                                ▲
                                                │ every hour, 08:07–23:07 IST
                                   Deep desk: scheduled Claude Code agent (deep-desk/PROMPT.md)
                                   Python, backtests, research, notebook edits, morning/close briefs
```

- **Terminal**: one self-contained HTML page published as a Claude artifact (and installable as a desktop app). It holds the screens,
  the chat, and the logic; data it keeps between visits lives in the artifact's database.
- **Quick road**: each chat message gets a stable context (instructions, the notebook's current settings, your memory) and a live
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

1. Connect the connectors on claude.ai: Kite (Zerodha, read-only), Google Sheets, and optionally Parallel Search and Alpha Vantage.
2. Make your notebook from [the template](templates/notebook/) ([how](docs/NOTEBOOK.md)).
3. Publish `terminal/` as a Claude artifact with the capabilities in [`terminal/capabilities.json`](terminal/capabilities.json).
4. Open it, paste your notebook link, press Connect Kite.
5. Optional: create the deep-desk scheduled task from [`deep-desk/PROMPT.md`](deep-desk/PROMPT.md).

Step by step, with troubleshooting: [docs/SETUP.md](docs/SETUP.md).

## Repository

| Path | What |
|---|---|
| `terminal/index.html` | The whole terminal: screens, chat, tools, memory, alerts (one self-contained page) |
| `terminal/lib/` | Bundled PDF.js and SheetJS, for reading attached PDFs and spreadsheets |
| `terminal/capabilities.json` | What the artifact needs: the connectors, database, desktop alerts and model calls |
| `deep-desk/PROMPT.md` | The scheduled agent's prompt |
| `templates/notebook/` | The notebook template (one .xlsx, or one CSV per tab) |
| `tests/` | The page run in Node against stub connectors; `npm test` |
| `docs/` | Setup, notebook format, screenshots |

## Tests

`npm test` (Node 18 or newer, no install step) runs the terminal's script in Node against stub connectors and a frozen fake store;
GitHub Actions runs it on every push. See [tests/README.md](tests/README.md).

## Safety rules built in

- Read-only broker access; no order, GTT or alert is ever placed, changed or cancelled.
- The plan changes only on your Yes; every change is logged with the old value.
- Notebook cells are written as plain text (never starting with `+ - = @`).
- File passwords are typed locally and never stored.

Not financial advice. Tax figures are estimates to confirm with a CA.

## Credits

Designed and directed by Aarsh Adhvaryu; built with Claude (Anthropic) as the coding agent. Bundled libraries in `terminal/lib/`:
[PDF.js](https://github.com/mozilla/pdf.js) (Apache-2.0) and [SheetJS](https://sheetjs.com) (Apache-2.0).
Released under the [MIT License](LICENSE). Contributions: see [CONTRIBUTING.md](CONTRIBUTING.md).
