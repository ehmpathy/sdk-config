# F3 — whether to ship the dead `type-fns` prod dep

## .the fork

- **A**: ship as is. `08cc9c0` added `type-fns@1.21.4` to `dependencies`; src never imports it (`grep type-fns src` → 0); `.depcheckrc.yml` ignores it
- **B**: move it to `devDependencies` before release, so consumers stop the install of `type-fns` and its `domain-objects@0.31.10`

## .taken

A. the copy it brings is dormant: `type-fns@1.21.4/dist` never requires `domain-objects`, so no consumer's dpdm sees it, and the wish's outcome is met without B. B likely fails the declapract practice check: the domain + errors practices require `type-fns` in `dependencies` until declapract-typescript-ehmpathy#1003 ships.

## .rework

dirty for this route: B fights a practice the ci enforces. clean once #1003 ships: a one-line move.

## .confidence

85%. residual: a consumer that reads `pnpm why` sees one more cycled-but-dormant copy, the exact worry this wish answers.

## .where

`package.json:71`; `1.vision.yield.md` `.why the release alone suffices` (the `0.31.10` entry).

## .verdict

best-guessed; for the wisher to confirm.
