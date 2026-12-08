# Journey coverage

Walks the paths a real person takes, against a live deployment, in a real browser.

```
# anonymous half only (no credentials needed)
QA_BASE=https://pixa-world.vercel.app npm run qa -- --only coverage

# full journey
QA_BASE=https://pixa-world.vercel.app QA_EMAIL=... QA_PASSWORD=... npm run qa -- --only coverage
```

`QA_EMAIL` and `QA_PASSWORD` belong to a dedicated test account. They are read from the
environment and are never committed. Without them the signed-in half prints SKIP, never PASS.

Test account: created through the real signup page on production. Signup does not require
email confirmation (the page says so: "بدون تأكيد ايميل"), so the account works immediately.
It has no subscription, which is what a free learner sees.

`QA_BASE` defaults to the local dev server URL the runner passes in, so `npm run qa` in CI
tests the build; point it at production to test what people actually use.
