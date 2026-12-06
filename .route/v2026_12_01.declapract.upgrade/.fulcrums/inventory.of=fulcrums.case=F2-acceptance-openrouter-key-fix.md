# F2: local acceptance gate on `OPENROUTER_API_KEY` — source keyrack `lenient`

## the fork

`jest.acceptance.prepare.ts` (new, from the practice) sources keyrack `strict`. the repo rack extends the mechanic role manifest, which declares `OPENROUTER_API_KEY` under `env.test` (`rhachet-roles-ehmpathy` 1.45.2; at 1.39.0 it was `FIREWORKS_API_KEY`). no suite here reads it; strict mode refuses the run while it is absent.

- **A**: keep `strict`; a human fills the key into the `ehmpath` test vault.
- **B**: `lenient`, as `jest.integration.prepare.ts` already runs.
- **C**: narrow the strict source to the root rack's keys, locally.

## taken

B: `useKeyrack({ env: access })` in `jest.acceptance.prepare.ts`, no explicit mode, so `useKeyrack` picks `lenient` where no aws auth is declared. the same choice as rheuse F02, in the exact shape upstream issue #872 proposes and `jest.integration.prepare.ts:41` already uses.

## why

- the demand is a practice defect: a test gate that sweeps agent-tool keys no test reads. its fix lives upstream, in tree `declapract-typescript-ehmpathy.beav.fix-test-suites-demand-unread-keys`.
- B is one argument; the upstream fix supersedes it on the next upgrade.
- `useKeyrack` still forces `strict` wherever a repo declares aws auth.
- caveat: sdk-config declares no aws auth signal, so acceptance, like integration, no longer fails fast on a locked rack (see F3).

## rework

clean. one argument in one file.

## confidence

90%. the director confirmed the direction; the residue is the locked-rack caveat, shared with F3.

## where

`jest.acceptance.prepare.ts`, stone 3.1, defect D2.

## verdict

confirmed by the director (seed S1).
