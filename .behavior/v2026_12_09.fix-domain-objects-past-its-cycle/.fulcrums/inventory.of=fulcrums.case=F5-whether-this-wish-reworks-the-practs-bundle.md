# F5: does this wish rework the practs bundle that rides with it?

## the fork

the peer reviewers read the whole `since-main` diff. most of it is the `08cc9c0` practs bundle (118 files), which the wish did not ask for and this route did not write: test infra under `src/.test/`, `jest.integration.env.db.ts`, `.husky/*`, `provision/`, the `@/src` alias moves. a reviewer grades each of those files against the mechanic rules (one procedure per file, injected context, decode-friction) and rejects on them.

- **A. rework the bundle here**: split files, inject context, add hook tests. makes every lane green
- **B. leave the bundle as the template shipped it**: dispute each concern that lies in a file this wish did not write, and name the owner

## taken

B. dispute each such concern, with this entry as the `--why`.

## why

- the wish moves one pin (`domain-objects`, `helpful-errors`). the bundle is declapract output; the next `declapract.upgrade` rewrites those files, so a local rework is lost or conflicts. the fix belongs to the practice (`declapract-typescript-ehmpathy`), which is another repo
- git shows the flagged production lines were not touched by this branch beyond import paths: `git diff origin/main -- src/domain.operations/asStaticConfig.ts`, `getOneRepo.ts` and `genSdkConfigSupplierAwsParameterStore.ts` change only `../domain.objects/…` to `@/src/domain.objects/…`
- a rework of 118 files would blur whether the release ships what was tested, the same reason the `yaml` duplicate and `type-fns` were left (F3)

## rework

dirty. a rework here would diverge this repo from the practice, and the next upgrade would conflict. reversal means a revert of local edits plus an upstream fix.

## confidence

85%. low part: a reviewer may be right that a rule is broken. that is true of the practice, and the right home is a `reseed` against `declapract-typescript-ehmpathy`, not this release.

## where

`.reviews/peer/5.1.execution.from_vision._.review.i002.*.r003` to `.r009`.

## verdict

open to the wisher. the lanes that name a real defect in the practice are caught as a dream, not fixed here.
