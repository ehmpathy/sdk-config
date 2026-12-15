# F7 — whether this wish restructures test code it only reimports

## the fork

the practs bundle moved import paths in `genGetConfig.integration.test.ts` and `asSdkConfigPath.test.ts`, so both files sit in `since-main` and a reviewer judges them whole. the reviewer flags call sites that are unchanged from `origin/main`: repeated `getConfig()` calls in adjacent `then` blocks.

- a: restructure them with `useBeforeAll` in this wish
- b: leave them as they shipped in 0.4.0, dispute the concern, and say so

## taken

b. `git diff origin/main -U0` over both files shows import lines only. the flagged cases are byte-identical to `origin/main`, and the case 28 error snapshots pin the contract that proves the pin move changed no output.

## why

a restructure of 5 cases risks the pinned snapshots that are this wish's evidence, and widens a one-pin release into a test refactor.

## rework

clean. a later change can restructure the cases with no ripple to a consumer.

## confidence

85%. the read of "out of scope" is mine; a wisher who wants the suite tidied in the same release can say so.

## where

disputed in `.reviews/peer/5.3.verification._.review.i001.d67cca1a970dc5bace.r007._.taken.by_self.mech-given-when-then.md`.
