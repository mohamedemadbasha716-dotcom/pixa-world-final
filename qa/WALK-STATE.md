# Walk state, 10 Dec 09:43 PT

Account: phgfs5+pixa-lessons@mail.instinct.com (has the yearly plan; password via vault write-file at
/home/sandbox/.vault/pixa-qa-lessons-account-38c742/password). Progress is sequential: lesson 2 opens only
after lesson 1 records completion, so every language starts with its ~109-stage alphabet drill.

## Per language, lesson 1 (the gate for everything else)
| Lang | Lesson 1 | Where it stands | Notes |
|---|---|---|---|
| ru | privet | alphabet drill DONE, word stage reached, not finished | Russian word screen photographed at both widths |
| fr | salut | drill, mid (letters F-H) | |
| it | ciao | drill, mid (letters F-H) | |
| tr | merhaba | drill, letter B, then search scene | hits "المرحلة اتزامنت مع السيرفر" repeatedly in the search scene; walker clicks outrun the save |
| zh | 你好 (see plan) | not started | |
| ja | (see plan) | not started | |
| de / es | 30 / 40 route pages | not started | separate players, not the adventure component |

## Runner
qa/walk.mjs, env: LANG LESSON TAG(desktop|phone), reads qa/walk-plan.json, writes /tmp/w-<lang>.log and
/tmp/walk-<lang>-<lesson>-<tag>.json. Resumes from the server-saved stage, so runs are additive.
Internal deadline 95s; run 3-4 in parallel with `&` and `wait` inside one bash call.

## Known walker (not product) issues, all fixed
- search scenes: selector was French-only (spans with role=button); Russian/Turkish draw real buttons,
  and a correct pick needs a second click on the primary. Fixed.
- map with 0 pins right after load: now waits instead of failing.
- "المرحلة اتزامنت مع السيرفر" alert: treated as transient, up to 6 retries, then reported. Turkish still trips it.

## Product state
- Russian Latin line live (PR #64 + #65, deploy 1cbdeb19). Phone card hides -Latn lines by world.css:612,
  left as it is by the user's decision.
- Write-stage key row fixed as a wrapped row (PR #66, deploy 5aeda853), CSS only.
