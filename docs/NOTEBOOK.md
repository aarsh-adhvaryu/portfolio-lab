# The notebook

The notebook is a Google Sheet that holds your plan: target mix, limits, rules and watchlist. The terminal reads it before every
answer and treats it as the source of truth. It only writes to it after you press **Yes** on a proposal card, and it keeps the old value
on the History tab.

## Make one from the template

1. Download [`templates/notebook/Portfolio_notebook_template.xlsx`](../templates/notebook/Portfolio_notebook_template.xlsx).
2. In Google Drive: **New → File upload**, pick the file, then open it and choose **File → Save as Google Sheets**.
   (Or make an empty Google Sheet and use **File → Import** with each CSV in `templates/notebook/`, one tab each, keeping the tab names.)
3. Replace the example rows with your own plan.
4. Copy the sheet's address from the browser and paste it into the terminal: the box under **Your money**, or `/notebook <link>`.

The sheet stays in your own Google Drive. The terminal reaches it only through your Google Sheets connector.

## Tabs

| Tab | Columns | Used for |
|---|---|---|
| Profile | Item, Value, Date set | Your current settings (read on every answer) |
| Watchlist | Name, Why, Trigger, Alert set in Kite | Names you follow and your buy triggers |
| Watchlist archive | same as Watchlist | Rows moved out of the watchlist |
| History | Item, Value, Date | Every change, with the old value |
| Scorecard | Date, What, Name, Call, Checked, Outcome, Hit | How the terminal's ranges and entry prices turned out |

## Profile rows the terminal understands

Rows are read from the `CURRENT SETTINGS` line down to the line starting with `HISTORY`. Item names are matched by how they start, so
keep the first words. Other rows are allowed: they are passed to Claude as written.

| Item starts with | Example value | What the code does with it |
|---|---|---|
| Target mix | `Index core 30%, gold 10%, own stocks 40%, international 15%, cash 5%` | Splits your money into five parts and measures each against its target (words: index, gold, stocks, international, cash) |
| Limit per stock | `10% of portfolio` | Flags a stock above it; caps the size of a buy plan |
| Limit per sector | `25% of portfolio` | Given to Claude with every answer (not yet checked by code: the terminal has no sector map for every stock) |
| Limit gold | `15% of portfolio` | Ceiling for gold and silver |
| Limit international | `20% of portfolio` | Ceiling for international ETFs and US shares |
| Stock buy rule | `... unless its price is more than 20% above its 200-day average` | A buy plan says "pause" above that percentage. Leave the row out for no pause rule |
| Planned buy | `Rs1L: 200 NIFTYBEES and 300 GOLDBEES; the rest stays as cash` | The money plan counts these units as already bought. Use one row per planned buy (`Planned buy: March`, `Planned buy: bonus`) |
| US investing | `Wait until ...` / `Nothing until ...` | US buy plans say you have chosen to wait |
| US price monitoring | `Paused until 31-Mar-2027` | Shown on the US screen as a reminder; scheduled runs skip US prices while it says paused |

Amounts in a planned buy: `Rs50,000`, `Rs2L` (lakh) or `Rs1Cr` (crore). Percentages: a number followed by `%`.

## Watchlist rows

- **Name**: put the exchange and symbol in brackets so the terminal can find it on Kite: `Infosys (NSE:INFY)`.
  A US name without brackets is fine; it shows on the US screen.
- **Trigger**: any words. A price level written as `price <= Rs1,400` (or `<= about Rs1,400`) is watched as an alert level.
- **Alert set in Kite**: `yes` once you have set the alert in Kite yourself. The terminal never sets alerts or orders.
- **Dated watches**: a name starting `EVENT until 31-Mar-2027:` is checked daily until that date, then reported as ended.

## Writing rules

The terminal writes cells as plain text and never starts a cell with `+`, `-`, `=` or `@`, so nothing it writes can become a formula.
