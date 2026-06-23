# 📚 Shelfie

A tiny reading-list app. You can add books, give each a status (*to read*, *reading*, *read*),
search them, filter by status, and delete them.

It's a small full-stack project: an Express backend with a JSON file for storage, and a
plain HTML/CSS/JavaScript front end. **No frameworks, no database, no build step.**

---

## Setup

You'll need [Node.js](https://nodejs.org/) (v18 or newer).

```bash
npm install
npm start
```

Then open **http://localhost:3000** in your browser.

The app seeds itself with a few books the first time it runs (it creates a `data.json` file).
If you ever want to start fresh, delete `data.json` and restart.

---

## Your task

This app *works*… mostly. It was put together quickly and it shows. We'd like you to spend
**about 2–3 hours** treating this like a small codebase you've just inherited from a teammate.

Please do the following:

1. **Find and fix the bugs.** There are several things that don't behave the way a user would
   expect. Track them down and fix them.

2. **Improve the code quality.** Beyond outright bugs, there are things that aren't *wrong* but
   that you'd want to clean up before being comfortable maintaining this. Use your judgment about
   what's worth changing in the time you have — we're as interested in *what you choose to fix*
   (and what you leave alone) as in the fixes themselves.

3. **Add one feature: editing a book.** Right now, once a book is added, there's no way to change
   it — if you start *reading* a book you've marked *to read*, your only option is to delete it and
   add it again. Add the ability to **update a book** (at minimum, change its status; ideally its
   title and author too), on both the back end and the front end.

4. **Write up what you did.** Add a short `FINDINGS.md` to the repo describing:
   - the bugs you found and how you fixed them,
   - the code-quality changes you made and why,
   - anything you noticed but deliberately *didn't* change (and why),
   - anything you'd do with more time.

A clear, honest write-up matters as much to us as the code. If you get stuck or run out of time,
tell us about it in `FINDINGS.md` — that's completely fine.

---

## What we're looking for

- Working, correct behavior for the things you fix.
- Readable code and clear reasoning.
- Good judgment about priorities — you are **not** expected to fix everything.
- A feature implementation that fits the existing app.

You're welcome to use whatever tools and references you'd normally use day to day. We mainly want
to understand how you think, so the write-up is where you can really show that.

Have fun, and don't over-engineer it. 🙂
