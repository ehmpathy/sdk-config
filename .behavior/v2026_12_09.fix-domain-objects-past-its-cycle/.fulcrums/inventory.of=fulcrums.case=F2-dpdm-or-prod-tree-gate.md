# F2 — the gate stays dpdm; no prod-tree version deny-list

## .the fork

- **A**: `test:lint:cycles` (dpdm, `exclude: []`) is the gate, as the wish says
- **B**: add a check over `pnpm list --prod --depth Infinity` that refuses `domain-objects@0.31.9` and `helpful-errors@1.5.3`

## .taken

A. dpdm follows runtime `require`s, which is exactly what makes a cycle bite. B would refuse dormant copies that no module loads, so it would block a correct release. it would also miss a cycled version not on its list.

## .rework

clean. B is one package.json command plus one entry in `test:lint`, if ever wanted.

## .confidence

90%. residual: dpdm's walk into node_modules is proven on the consumer's run, not by a tree print here.

## .where

`1.vision.yield.md` `.what this builds`; `1.vision.experience.case=2.*`.

## .verdict

settled by read, 2026-12-09. an earlier best guess took B; the runtime-require reads showed B would gate on copies no module loads.
