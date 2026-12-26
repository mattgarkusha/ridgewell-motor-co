# Ridgewell Motor Co.

A lightweight, static pre-launch brand website for Ridgewell Motor Co. No runtime dependencies, framework, or backend.

## Development

Serve the repository root with a local HTTP server, for example:

`python3 -m http.server 8080`

## Deployment

Import this repository into Vercel as an **Other** framework project (no install or build step). The repository root is the output directory.

The inquiry dialog prepares a draft entirely in the browser and never sends or stores visitor information. Real inventory, contact details, and a lead destination must be configured before public launch. Search indexing is disabled during preview. Facility and vehicle imagery is illustrative.

Local typefaces are distributed under the included licenses in `assets/`.

## Secondary pages and vehicle catalog

The About, Design Philosophy, Collection, and Vehicle Detail pages are generated from a small template script and `inventory.json`. Edit the catalog or secondary page templates, then run:

`node scripts/build-pages.mjs`

The generated pages are committed, so Vercel serves the ready-to-use static site. Vehicles marked `preview` are illustrative and explicitly not for sale. For genuine stock, set `status` to `available` and include verified listing details, photography, and optional `price`, `year`, `mileage`, `transmission`, `exterior`, `interior`, and `vin` fields. Do not include unverified claims or pricing.
