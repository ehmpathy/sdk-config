# F3: integration keyrack `lenient` (h15) — defer to the upstream practice

## the fork

the new `jest.integration.prepare.ts` runs keyrack `lenient` for sdk-config, where the old env file ran `strict`. three choices:

- **A**: pass `mode: 'strict'` in `jest.integration.prepare.ts`.
- **B**: declare `awsAccountId` in `declapract.use.yml`, so `useKeyrack` forces strict and bars the metadata service.
- **C**: leave it local as is; fix the signal upstream (dream `reseed-usekeyrack-aws-signal-misses-packages`).

## taken

C.

## why

- A edits a practice-owned file; the next upgrade reverts it. it also turns integration red until F2's vault fill lands.
- B misuses a service variable in an `npm-package` repo, needs real prep and prod account ids, and switches on a credential splice that needs the aws cli on every host.
- tests pass today; the hazard is a wrong-account failure on a locked rack that reads like an iam gap, not a wrong result. ci is unaffected.

## rework

clean. A is one line in one file, available at any time.

## confidence

80%. why below 93: a reviewer may weigh the wrong-account failure mode high enough to want A now, drift and all.

## where

stone 3.1; hazard h15 from stone 2.

## verdict

awaits human review.
