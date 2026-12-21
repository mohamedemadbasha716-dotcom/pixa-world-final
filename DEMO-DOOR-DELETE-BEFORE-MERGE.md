# Demo door - delete before merge

The preview demo door lives at:

- page: /u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e
- api:  /api/u1demo-8oq2qr59mdonzukdarklfywxu41knmocaa4e/[resource]

It serves unit 1 lesson 1 (lesson id `u1l1`) to anyone with the path, with no
account and no token, by answering as the QA harness does. It exists so the owner
can open the lesson on his phone.

Conditions it was built under:

- the path carries 36 random characters;
- it serves that one lesson and nothing else;
- it 404s unless VERCEL_ENV is `preview`, so production cannot serve it;
- the page carries no link back into the app.

DELETE BEFORE MERGE: remove both route folders, this file, the `u1l1` lesson and
its teaching data once the owner has walked it.
