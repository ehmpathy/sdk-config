# F4 — grade cell 6 alterpath, not critipath

## .the fork

cell 6: a consumer on the new sdk-config keeps `/domain-objects@0\.31\.9/`, and a dep later wakes that copy. dpdm stays green, falsely.

- **critipath**: no sensor fires at the wake, so the harm ships silently. the round-1 experience-coverage review asked for this grade
- **alterpath**: the path needs two independent events (a stale entry the release notes name, and an upstream wake that does not exist today), and the entry can be deleted at any time, which restores dpdm as the sensor

a critipath must be shown to fail safe at the edge. sdk-config cannot make a consumer's own exclude fail safe, and no upstream gate covers it: the chain to 0.31.9 runs through transitive ranges (`simple-in-memory-cache`, `with-bottleneck`), so a consumer's fresh install can wake it with no sdk-config release. so critipath leaves the cell permanently unhandled.

## .taken

alterpath, with the workable fallback (delete the entry) named and prevented in advance: the pr and release notes name the entry, by exact regex, as safe to delete.

## .rework

clean: one grade in `case=_` and the case 4 header; no artifact downstream depends on it.

## .confidence — 80%

the freq × cost call is a judgment. cost when it lands is high (a shipped loop); frequency is low and the consumer controls the precondition.

## .where

`1.vision.experience.case=_.md` cell 6 · `1.vision.experience.case=4.a-kept-exclude-hides-a-woken-copy.md`

## .verdict

open.
