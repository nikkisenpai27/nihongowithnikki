# Deployment

Production: **[www.jlptnikki.com](https://www.jlptnikki.com)** — served by
**GitHub Pages** from the `gh-pages` branch, custom domain via `CNAME`.

<br />

## How the Pipeline Works (automatic)

Pushing to `main` is all you do. GitHub Actions (`.github/workflows/deploy.yml`) then:

1. Checks out `main`, sets up **Bun**
2. `bunx prisma generate` (best effort — the API layer is self-host-only)
3. `bun run build` — Next.js **static export** into `./out`
   (no `NEXT_PUBLIC_BASE_PATH` — the site is served from its own domain)
4. Touches `out/.nojekyll` so GitHub serves the `_next/` folder as-is
5. Publishes `out/` to the **`gh-pages` branch**
   (`peaceiris/actions-gh-pages@v4`, `force_orphan: true`)

> Repository setting **Settings → Pages → Source: Deploy from a branch →
> `gh-pages` / (root)** — *not* the "GitHub Actions" source.

<br />

## Manual Deployment (bypassing CI)

If you need to ship the exact bytes from your machine:

```bash
bun run build                                   # static export → ./out
touch out/.nojekyll

git fetch origin gh-pages
git worktree add /tmp/ghp-tree origin/gh-pages --detach

# sync, but never touch the worktree's .git pointer or the CNAME
rsync -a --delete --exclude CNAME --exclude .git out/ /tmp/ghp-tree/

cd /tmp/ghp-tree
git add -A
git commit -m "Deploy $(git -C /home/z/me/project rev-parse --short HEAD) to GitHub Pages"
git push origin HEAD:gh-pages                    # push from INSIDE the worktree

git worktree remove --force /tmp/ghp-tree        # back in the main repo
```

Gotchas learned the hard way:

- **Never** `git push origin main:gh-pages` — push the worktree's own `HEAD`.
- `rsync --delete` eats the worktree's `.git` file and the `CNAME` unless
  they are excluded (restore `.git` with
  `echo "gitdir: <repo>/.git/worktrees/ghp-tree" > .git`).
- Push rejected as non-fast-forward → the CI deployed while you were working:
  `git fetch origin gh-pages` and re-check before forcing anything.

<br />

## Verifying a Deploy

```bash
# 1. The gh-pages tip should say "Deploy <commit> to GitHub Pages"
git fetch origin gh-pages && git log origin/gh-pages --oneline -1

# 2. Live bytes must match the deployed tree
diff <(curl -s https://www.jlptnikki.com/ | sha256sum | cut -d' ' -f1) \
     <(git show origin/gh-pages:index.html | sha256sum | cut -d' ' -f1)

# 3. Feature markers actually live (grep a lazy chunk by name from gh-pages)
```

Page CDN propagation takes ~1–2 minutes; chunk names are reused across
builds, so always grep for a *feature string* (e.g. `Saved for later`), not
just the file name.

<br />

## Custom Domain

`CNAME` (repo root + gh-pages branch) contains `www.jlptnikki.com`; DNS
points `www` at `nikkisenpai27.github.io`. HTTPS + "Enforce HTTPS" is on in
Settings → Pages; the API layer also sends HSTS when self-hosted.
