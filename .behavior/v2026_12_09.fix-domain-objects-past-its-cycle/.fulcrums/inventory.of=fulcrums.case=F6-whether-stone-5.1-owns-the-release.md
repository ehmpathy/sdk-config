# F6: does stone 5.1 own the release and the consumer proof?

## the fork

the wish's done criterion is "released to npm". reviewer r008 grades stone 5.1 as incomplete because the release and the post-release `npm view` are open.

- **A. stone 5.1 is not done until the release lands**: the stone cannot pass, and the route waits on a human with no way to progress
- **B. stone 5.1 builds and proves; the release is a human-gated act, and the consumer proof and `npm view` belong to stone 5.3 (verification)**

## taken

B. each open item is named in `5.1.execution.from_vision.yield.md` with its owner and the exact command.

## why

- the route has a stone for the consumer proof after execution (5.3). a proof of a released package cannot come before the release
- the release needs two grants a clone cannot give: a usable GitHub token (the stored one returns `HTTP 401`) and a release meter (`git.release.uses`). `rule.always.spend-own-levers-before-escalation` lists both as human levers
- the reviewer asks for sign-off that the release is a separate, later act, recorded as the resolution. the yield records that, and the final report says so
- the reviewer's other premise, h7 (an absent `CREDS_CICD_AWS_PREP_OIDC_ROLE_ARN` repo variable), is a repo config a human owns

## rework

clean. if the wisher wants the stone to wait on the release, no artifact changes.

## confidence

80%. low part: the guard may be meant to fail until the release lands. if so, the route halts on the human levers by design, which this entry also reaches.

## where

`.reviews/peer/…r008…`, `5.1.execution.from_vision.yield.md` open items.

## verdict

best-guessed. the release and the token stay with a human.
