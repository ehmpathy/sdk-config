# S2. the prep oidc var is a commander act; drive on past it

## .said

> your 3.2 stone is approved by your director (yield read). drive on to 3.3. the gh variable CREDS_CICD_AWS_PREP_OIDC_ROLE_ARN is a repo-admin act: I file it on the commander queue; do not wait on it for work that does not need it.

## .settled

- 3.2 approved by the director.
- the prep oidc var is set by the commander, never by this clone. this clone does not wait on it.
- in 3.3, a ci job that fails only because the var is absent is named as such, attributed to the commander queue, and does not stop the rest of the work.

## .landed

| where | what |
|---|---|
| stone 3.2 | passed |
| `3.3.repair.cicd.defects.yield.md` | the prep aws job's failure, if seen, cites the commander queue |
