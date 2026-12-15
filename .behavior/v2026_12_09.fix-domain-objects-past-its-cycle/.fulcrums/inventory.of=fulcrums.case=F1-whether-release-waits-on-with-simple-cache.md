# F1 — release without a wait on with-simple-cache#70

## .the fork

- **A**: land and release this branch now. it moves sdk-config's direct `domain-objects` pin to 0.34.0
- **B**: wait for with-simple-cache#70 to release, bump `with-simple-cache`, then release, so the prod tree contains no 0.31.9 at all

## .taken

A. the cycle a consumer meets is a **loaded** copy. sdk-config's only loaded 0.31.9 is its own direct pin. the transitive copies under `with-simple-cache@0.17.3` are dormant: `simple-in-memory-cache@0.4.2` and `with-bottleneck@0.1.1` never `require("domain-objects")`. B buys a cleaner `pnpm why` and no cycle fix.

## .rework

clean. B stays open as a later hygiene bump, and A tears down naught of it.

## .confidence

95%. residual: a consumer's dpdm resolves paths the same way as here. the consumer runs the same command and reports `.pnpm/` paths, which supports it; verification proves it on a real consumer.

## .where

`1.vision.yield.md` `.why the release alone suffices`.

## .verdict

settled by the runtime-require reads, 2026-12-09. an earlier best guess took B; the reads overturned it.
