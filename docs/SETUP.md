# Setup

About 20 minutes. You need:

- a claude.ai account with artifacts and connectors (a paid plan; the deep desk also needs scheduled tasks),
- a Zerodha account (the terminal reads your holdings and prices through the Kite connector, read-only),
- a Google account (for the notebook),
- optional: a free [Alpha Vantage](https://www.alphavantage.co/support/#api-key) key for US prices, and the Parallel Search connector for web search.

## 1. Connect the connectors

In claude.ai **Settings → Connectors**, add and sign in to:

| Connector | Why | Needed? |
|---|---|---|
| Kite by Zerodha | Prices, candles, holdings (read-only) | Yes. Without it the terminal runs on sample prices |
| Google Sheets | Reads and, after your Yes, writes the notebook | Yes for the notebook |
| Parallel Search | News and web facts, with sources | Recommended |
| Alpha Vantage | US prices (free key: 25 calls a day; the terminal uses at most 20) | Only for the US screen |

## 2. Make your notebook

Follow [NOTEBOOK.md](NOTEBOOK.md): import the template into Google Sheets, then put your own plan in it.

## 3. Publish the terminal

The terminal is one HTML page plus three libraries, published as a private Claude artifact. The simplest way is to ask Claude to do it.
In a claude.ai chat or Claude Code session that can see this repository, paste:

> Publish the folder `terminal/` (index.html and lib/) as a new artifact titled "Portfolio Terminal", then declare the capabilities in
> `terminal/capabilities.json` for it. Don't change the files.

The artifact is private to you until you share it. From its menu you can also install it as a Windows or Mac app, which adds
desktop alerts.

## 4. First open

1. Allow the connectors when the page asks (once per connector).
2. Press **Connect Kite** if prices show as sample.
3. Paste your notebook link in the box under **Your money** and press **Connect** (or type `/notebook <link>`).
4. Type `/` to see the commands, or ask a question in the chat.

The first time it writes to your notebook (after you press Yes on a card), the page asks once more for permission to write.

## 5. The deep desk (optional)

The deep desk is a scheduled Claude Code task that does long jobs (backtests, research, morning and close briefs) and writes the answers
back into the terminal, even while your laptop is closed.

1. Find your **artifact slug**: the id in the artifact's address (`.../artifact/<slug>`).
2. Find your **user folder**: ask Claude in any chat with the artifact tools to "run db_whoami for artifact <slug>";
   the folder is `data/users/<id>/`.
3. Open [deep-desk/PROMPT.md](../deep-desk/PROMPT.md), fill in the three placeholders (slug, folder, notebook sheet id), and create a
   scheduled task with that prompt, cron `CRON_TZ=Asia/Kolkata 7 8-23 * * *`, and the connectors listed at the top of that file.
4. In the terminal, type `/deep now: say hello`. The answer appears on the Desk within the hour.

Each run uses your Claude plan's usage. When nothing is queued, a run only checks and stops.

## Troubleshooting

| You see | Do this |
|---|---|
| Prices say "sample" | Press **Connect Kite**; if it fails, reconnect Kite in claude.ai Settings → Connectors (Kite logins expire daily) |
| "No notebook connected yet" | Paste the Google Sheet link under Your money, or `/notebook <link>` |
| "Google Sheets is not allowed for this page yet" | Press Re-read and allow Google Sheets when asked |
| "no settings rows found on the Profile tab" | Keep the `CURRENT SETTINGS` and `HISTORY` lines; settings go between them |
| Web search says it is off | Add the Parallel Search connector, then press Test web search on the Desk |
| US prices do not update | Check the Alpha Vantage connector; the free key allows 25 calls a day |
| The Lab shows failed calls | Open the Lab (`/lab`): each failure names the connector and the reason |

## Run the tests

Node 18 or newer, no install step:

```
npm test
```
