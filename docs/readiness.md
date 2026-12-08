# Readiness gate

Pixa does not get a domain until every item here passes. An item passes only with
evidence from a real browser against the production deployment, not from reading code.
Anything that fails is written down with its cause. No item is closed by "looks fine".

Production is **Vercel** (`pixa-world.vercel.app`). `pixa-world.pages.dev` answers
`302` and redirects there, and the Cloudflare config in the repo builds a worker
called `pixa-world-test`. There is one live deploy target, and the repo still carries
a second, unused one.

## 1. Accounts on a shared device

| what | status | evidence |
|---|---|---|
| sign up with a new account | pass | `qa/coverage/journey.test.mts`, production |
| sign in | pass | same |
| sign out, and find it where a person looks | pass | world menu, lesson and map: `تسجيل خروج`. `qa/coverage/signout.test.mts` 9/9 on production, deploy `31640581` |
| the session really ends on a shared device | pass | after signing out, 0 stored session keys, and the world comes back as the no-saving trial; signing back in returns to the same lesson |
| the landing page reflects a live session | **fail** | the header button still says "تسجيل دخول الأبطال" for a signed-in visitor and points at `/login` |
| a visitor inside a world is offered an account | **partial** | the map carries the no-saving note; there is no button, and the four worlds sign visitors in anonymously without asking |
| the hero a child picks belongs to the account, not the device | **fail (product decision)** | hero name and gender are stored in `localStorage`, so the same child on another device picks again |

## 2. Data comes back exactly as it was

| what | status | evidence |
|---|---|---|
| a stage answered is saved on the server | pass | points and energy change after an answer; progress survives a brand new browser session |
| re-entering a station resumes the same stage | pass | `journey.test.mts`: re-entry reopens the lesson at the next stage |
| a reload mid-lesson stays in the lesson | pass | deployed `b80078af`; the check that failed before the deploy now passes |
| a lesson completed is marked complete and unlocks the next | **not covered yet** | the full-lesson test does not reach the completion screen |

## 3. Failing and empty states

| what | status | evidence |
|---|---|---|
| a locked station tells the child why | **fail** | tapping a locked station does nothing at all: no message, no navigation |
| the account check does not look like a dead end | pass (link) | `دخول المنصة` now renders only once the check has finished and failed, in all four worlds; deploy `31640581`. The ~4s itself is not addressed |
| a failed save says so | not covered | the completion card has copy for it; nothing exercises the failure path |
| an empty map, an empty review, a lesson with no tasks | not covered | nothing exercises these |

## 4. Mobile and speed

| what | status | evidence |
|---|---|---|
| every covered path at 390x844, touch, mobile Safari-sized viewport | pass | the whole journey runs at that size with `isMobile` and touch |
| desktop | not covered | the suite is mobile-only |
| first meaningful paint and lesson start time | **not measured** | no measurement exists; the 4s account check is the one known slow point |

## 5. One production target

| what | status | evidence |
|---|---|---|
| one live deploy target | pass | `pages.dev` 302s to `vercel.app`; the Vercel production deployment tracks `main` |
| no second deploy path left in the repo | **fail** | `wrangler.jsonc`, `open-next.config.ts` and `cf-worker.mjs` still build a Cloudflare worker; either it is removed or the docs say why it stays |

## 6. The CI gate actually blocks

| what | status | evidence |
|---|---|---|
| typecheck, build and the browser suite run on every PR | pass | run [48072484865](https://github.com/mohamedemadbasha716-dotcom/pixa-world/actions/runs/48072484865) on PR #21: typecheck 1m11s pass, build 1m50s pass, browser qa 11m20s fail |
| a failing check blocks the merge | **fail** | the run fails, but branch protection is not enabled on `main`, so a red run does not stop a merge |
| the browser suite is honest about what it covers | pass | 2 of 16 scripts pass; 14 are recorded in `qa/known-failures.json` with their cause, and a listed script that starts passing fails the gate |
| the suite covers the real paths | **fail** | the signed-in journey covers one world; ten scripts still drive a route that does not exist (`/qa-flow`). `journey.test.mts` is 21 passed / 2 failed: the two failures are the landing-page session control and the in-world sign-in offer above, both real gaps rather than test noise |

## How each item gets checked

- Accounts, persistence, failing states, mobile: `qa/coverage/journey.test.mts` against
  `QA_BASE=https://pixa-world.vercel.app`, with a dedicated test account created through
  the real signup page. The account's email and password come from the environment.
- Full lesson: `qa/coverage/lesson-full.test.mts`, which drives every phase explicitly.
- Deploy target: `curl -I https://pixa-world.pages.dev` and the Vercel deployments API.
- CI: a pull request that is expected to fail, and the merge button that must be blocked.
