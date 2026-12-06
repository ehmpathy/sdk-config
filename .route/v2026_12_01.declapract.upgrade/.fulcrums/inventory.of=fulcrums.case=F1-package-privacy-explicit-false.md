# F1: sdk-config declares `"private": false`

## the fork

the upgrade set `"private": true`. the provision wish now reads that field for github repo visibility, and npm reads it to allow or refuse publish. three choices:

- keep `true` — repo goes private on next provision; publish refuses
- set `false` — repo stays public; publish works
- remove the field — the practice re-adds `true` on the next upgrade; the wish fails closed to private

## taken

set `"private": false`.

## why

- the repo is an npm package with a publish workflow and a github homepage; its value depends on public reach
- before the upgrade, the wish computed `public` from an absent field; `false` preserves that outcome
- the practice's purpose is an explicit choice, not a default to private; `false` satisfies it

## rework

clean: one field in `package.json`. no caller or downstream stone depends on the value beyond provision and publish.

## confidence

98%. the live repo and registry confirm the outcome to preserve: `gh repo view` → `PUBLIC`; `npm view sdk-config` → `0.4.0` on `latest`. the residue: an owner could intend to retire the public package. no sign of that in the repo.

## where

applies in stone 3.1 or 3.3, wherever the repair lands.

## verdict

awaits human review.
