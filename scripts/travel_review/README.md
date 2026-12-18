# Reusable travel-review code

The website source remains in the project root: `index.html`, `app.js` and `styles.css`. This folder preserves the supporting code from the review.

Run the read-only validation from the project root:

```sh
python3 scripts/travel_review/validate.py
```

Requires Python 3 and either Node.js or JavaScriptCore's `jsc`. The validator discovers the runtime automatically, including the system JavaScriptCore on macOS. To override the project location or runtime:

```sh
python3 scripts/travel_review/validate.py --root /path/to/project --js-runtime /path/to/node
```

It checks HTML nesting, IDs, section links, itinerary day targets, map references, directions URLs, JavaScript execution, checklist entries and mug-deposit calculations. Checklist totals are compared across the page heading, initial progress display and app data, so new entries do not require changing a hardcoded test count. It uses temporary files and leaves the website unchanged. It does not run a browser or verify current travel information online. The itinerary-day and pricing expectations belong to this trip; update them when adapting the code to another trip.

The `archive/` directory retains the one-time editing scripts:

| Script | Purpose |
| --- | --- |
| `revise_trip.py` | Original itinerary, city guide, source and practical-tip revisions. |
| `revise_map.py` | Map data, directions, checklist and initial calculator corrections. |
| `refine_trip.py` | Round-two refinements, venue sources and HTML formatting. |

These migrations were written for intermediate versions of the files. They are reference code, not a rebuild pipeline: rerunning them on the current guide can duplicate content or replace later corrections. Review and adapt them in a separate checkout before invoking `--apply`. The map migrations use the macOS JavaScriptCore runtime. The final website files include additional edits beyond these scripts and remain the source of truth.

For another critic review, use [CRITIC_PROMPT.md](CRITIC_PROMPT.md). The independent critic ran through the assistant's agent tools; it is not implemented by the Python validator. Scores and source findings are in [TRAVEL_REVIEW.md](../../TRAVEL_REVIEW.md).
