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
| sign out, and find it where a person looks | **fail** | no sign-out control anywhere on production; fix on PR #23, not deployed |
| the landing page reflects a live session | **fail** | a signed-in visitor still sees "تسجيل دخول الأبطال" |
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
| the account check does not look like a dead end | **fail** | the world shows "بنتحقق من دخول حسابك" for about 4s with a "دخول المنصة" button on screen |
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
| typecheck, build and the browser suite run on every PR | **half** | `.github/workflows/ci.yml` is on `ci/browser-qa`, added through the web UI; no run has been observed yet |
| a failing check blocks the merge | **fail** | branch protection is not enabled on `main` |
| the browser suite is honest about what it covers | pass | 2 of 16 scripts pass; 14 are recorded in `qa/known-failures.json` with their cause, and a listed script that starts passing fails the gate |
| the suite covers the real paths | **fail** | the signed-in journey covers one world; ten scripts still drive a route that does not exist (`/qa-flow`) |

## How each item gets checked

- Accounts, persistence, failing states, mobile: `qa/coverage/journey.test.mts` against
  `QA_BASE=https://pixa-world.vercel.app`, with a dedicated test account created through
  the real signup page. The account's email and password come from the environment.
- Full lesson: `qa/coverage/lesson-full.test.mts`, which drives every phase explicitly.
- Deploy target: `curl -I https://pixa-world.pages.dev` and the Vercel deployments API.
- CI: a pull request that is expected to fail, and the merge button that must be blocked.
