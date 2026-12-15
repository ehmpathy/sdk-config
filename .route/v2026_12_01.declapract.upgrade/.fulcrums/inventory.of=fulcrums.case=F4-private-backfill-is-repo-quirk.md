# F4. `"private": true` backfill on a published package: repo quirk, not practice bug

## .the fork

the upgrade backfilled `"private": true` into sdk-config, a package published to npm. classify it as:
- (a) **repo quirk**: the practice works as designed; a public package opts out by hand
- (b) **practice bug**: the practice could infer public from the `cicd-package` usecase and should not backfill `true` there

## .taken: (a), and why

`provision-github/best-practice/.declapract.readme.md:11-19` says so outright: provision fails closed, an absent key provisions private, and "a repo meant to be public declares `"private": false`, by hand, when its owner is ready". the backfill is the designed path, and the readme names the manual step. sdk-config took that step (F1).

## .rework: clean

a reclassification changes one entry of the 3.2 yield and adds one dream. no code moves: F1's `"private": false` stands either way.

## .confidence: 85%, why below 93

the `cicd-package` usecase already ships `.publish-npm.yml`, so the practice does know which repos publish. a backfill of `true` there makes `npm publish` refuse on the next release, a sharp edge every package adopter must spot by hand. a human may judge that a practice bug, not a design.

## .where

`.route/v2026_12_01.declapract.upgrade/3.2.reflect.test.defects.yield.md`, the `"private"` entry.

## .verdict

overturned to (b), practice bug, by evidence. `gh search issues --repo ehmpathy/declapract-typescript-ehmpathy private` → five open issues judge the backfill a bug on a published package: #883, #873, #817, #814, #823. the 3.2 yield now says practice bug. no code moved; F1 stands.
