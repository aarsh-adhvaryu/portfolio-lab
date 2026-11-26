# Contributing

Issues and pull requests are welcome.

- **Keep it read-only.** No code path may place, modify or cancel an order, a GTT or an alert. Order "tickets" are text the user places.
- **Numbers come from code.** Every number the model states must come from a tool result; add a tool rather than asking the model to compute.
- **The notebook changes only after a Yes.** New write paths go through a proposal card and log the old value on the History tab.
- **No personal data in the repo.** Use synthetic values in tests and docs; never commit statements, ids, sheet ids or holdings.
- **Tests.** Add or update a test in `tests/` for any change in behaviour, and run `npm test` before opening a pull request.
  `tests/harness.js` explains how the page is run in Node with stub connectors.
- **One file.** The terminal stays a single self-contained `terminal/index.html` (plus the bundled libraries), so it can be published as
  an artifact as is.
