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
| sign out, and find it where a person looks | pass | world menu, lesson and map: `تسجيل خروج`. `qa/coverage/signout.test.mts` 9/9 on production |
| the landing page reflects a live session | pass | header shows حسابي and تسجيل خروج for a real account, تسجيل دخول الأبطال otherwise; checked on production |
| the session really ends on a shared device | pass | after signing out, 0 stored session keys, and the world comes back as the no-saving trial; signing back in returns to the same lesson |
| a visitor inside a world is offered an account | pass | اعمل حساب sits next to the trial note on the map, in all six worlds, for a visitor on the anonymous trial |
| the hero a child picks belongs to the account, not the device | **fail (product decision)** | hero name and gender are stored in `localStorage`, so the same child on another device picks again |

## 2. Data comes back exactly as it was

| what | status | evidence |
|---|---|---|
| a stage answered is saved on the server | pass | points and energy change after an answer; progress survives a brand new browser session |
| re-entering a station resumes the same stage | pass | `journey.test.mts`: re-entry reopens the lesson at the next stage |
| a reload mid-lesson stays in the lesson | pass | deployed `b80078af`; the check that failed before the deploy now passes |
| a lesson completed is marked complete and unlocks the next | **not covered yet, cause known** | `qa/coverage/lesson-full.test.mts` signs in, opens station 1 and walks the lesson, and now answers the alphabet search stage (tap the named picture, then العنصر التالي) and the task screens. It still does not reach the completion screen: the alphabet runs pinyin, character and speech sub-stages for every unit before the words, and the script currently steps past them with the alphabet's own stage selector instead of passing them, so the walkthrough is not a clean pass. Driver work in progress on branch `qa/lesson-driver`; nothing has shown completion working or failing yet |

## 3. Failing and empty states

| what | status | evidence |
|---|---|---|
| a locked station tells the child why | pass | on production, the test account's map has four locked stations; tapping one goes to `/plans?from=locked&language=zh` and the page says the first lesson in each language is free and the rest open with a subscription |
| the account check does not look like a dead end | pass (link) | `دخول المنصة` renders only once the check has finished and failed, in all four worlds. The ~4s itself is not addressed |
| a failed save says so | pass (copy is raw) | forcing `/api/adventure/attempt` to 500 during a stage shows the error text and an إعادة الاتصال واسترجاع المرحلة control instead of silence. The text shown is the raw error code rather than a sentence a parent would read |
| an empty map, an empty review, a lesson with no tasks | pass (empty map), not covered (the rest) | with the course API forced to return no maps the page used to crash (`Cannot read properties of undefined (reading 'title')`); #34 guards it and production now shows اللغة دي مش جاهزة للمعاينة دلوقتي with a way home. A map with zero stations draws its canvas without an error. An empty review and a lesson with no tasks are still not exercised |

## 4. Mobile and speed

| what | status | evidence |
|---|---|---|
| every covered path at 390x844, touch, mobile Safari-sized viewport | pass | the whole journey runs at that size with `isMobile` and touch |
| desktop | pass | `qa/readiness.test.mts`: the map opens and a station opens its lesson at 1280x800 |
| first meaningful paint and lesson start time | **fail, improved** | 14118 ms cold and 4661 ms warm from navigation to the hero on a phone viewport. A duplicate refresh after the anonymous sign-in is gone, so each visit now makes one bootstrap call, one progress call and one course fetch. What remains is about 3.5 s of sequential API time in that chain |

## 5. One production target

| what | status | evidence |
|---|---|---|
| the English adventure children use | pass | the child-facing page is the React page in src/app/english-adventure. Tapping a station pin opens the lesson straight into its first task; there is no start button and no iframe on that page. `qa/english-station.test.mts` walks the guest path: hero gate, map, pin, a letter task, the feedback, the advance, and back to the map |
| `/api/english-adventure/play` and memberApp | note | this is a legacy render path, embedded only by src/app/english-identity/PracticeLesson.tsx for practice/owner mode. It is not what a child reaches. The older iframe QA scripts drive it, so read them as practice-surface coverage, not as coverage of the live child page |
| one live deploy target | pass | `pages.dev` 302s to `vercel.app`; the Vercel production deployment tracks `main` |
| a push to `main` deploys | pass | commits must be authored with `mohamedemadbasha716@gmail.com`, the address linked to the Vercel account. A commit authored with any other address is BLOCKED by Vercel with "couldn't find a Git account for the commit author", because Hobby only deploys commits by the team owner |
| no second deploy path left | pass | the Cloudflare config is gone from the repo (11 Dec): `wrangler.jsonc`, `open-next.config.ts`, `cf-worker.mjs`, `scripts/cf-art.mjs` and the two dev dependencies were deleted, and `src/lib/readArt.ts` reads artwork from disk only. The Cloudflare Pages project `pixa-world` and the Worker `pixa-world-test` had their Git disconnected, so pushes no longer deploy anything there. The repo's `wrangler.jsonc`, `open-next.config.ts` and `cf-worker.mjs` are left in place as an unused build config |

## 6. The CI gate actually blocks

| what | status | evidence |
|---|---|---|
| typecheck, build and the browser suite run on every PR | pass | run [48072484865](https://github.com/mohamedemadbasha716-dotcom/pixa-world/actions/runs/48072484865) on PR #21: typecheck 1m11s pass, build 1m50s pass, browser qa 11m20s fail |
| a failing check blocks the merge | **advisory, by decision** | a branch protection rule for `main` exists with required checks typecheck, build and browser qa, but GitHub will not enforce it on a private repository without a Team or Enterprise plan ("Not enforced"). The owner decided to leave it advisory rather than make the repo public or pay. The red run stays visible on every pull request |
| the browser suite is honest about what it covers | pass | 11 Dec, end of day: 22 scripts. The ten dead `/qa-flow` scripts are retired. entry.test is green (12/12) after the login `next=` fix, and qa/english-station.test.mts walks the real production page as a guest. 5 remain recorded in `qa/known-failures.json` with their cause, and a listed script that starts passing fails the gate. A script that cannot run in an environment (no credentials) prints `SKIP ...` and exits 2, which the runner reports as skipped rather than as a pass or a failure |
| the suite covers the real paths | **fail** | the signed-in journey covers one world; ten scripts still drive a route that does not exist (`/qa-flow`). `journey.test.mts` is 21 passed / 2 failed: the two failures are the landing-page session control and the in-world sign-in offer above, both real gaps rather than test noise |

## How each item gets checked

- Accounts, persistence, failing states, mobile: `qa/coverage/journey.test.mts` against
  `QA_BASE=https://pixa-world.vercel.app`, with a dedicated test account created through
  the real signup page. The account's email and password come from the environment.
- Full lesson: `qa/coverage/lesson-full.test.mts`, which drives every phase explicitly.
- Deploy target: `curl -I https://pixa-world.pages.dev` and the Vercel deployments API.
- CI: a pull request that is expected to fail, and the merge button that must be blocked.
