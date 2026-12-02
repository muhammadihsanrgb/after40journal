# Publishing workflow

Everything that reaches `main` is published automatically by Cloudflare Pages within about 40 seconds.
So `main` is production: nothing goes there without review.

## The rule

1. New or edited articles are written on their own branch, never on `main`
   (example branch name: `article/prostate-warning-signs`).
2. A pull request is opened against `main` with a short summary of what changed.
3. The reviewer (auditor) reads the PR and approves it.
4. Only after approval is the PR merged into `main`.
5. Cloudflare Pages builds from `main` and the change goes live.

If a build fails, Cloudflare keeps the previous deployment live — a broken
article can never take the site down.

## What the pull request must say

Every PR that touches an article names, in its description:

- the articles added or changed;
- whether a `hoplink` was added or changed, and if so, **which offer it points to**
  (merchant and product name). A raw URL does not tell a reviewer what the offer is.

## What a reviewer checks

- The article reads as a human wrote it: no filler, no keyword stuffing.
- Every health claim is either common knowledge or linked to a real source.
  Nothing is invented.
- The affiliate disclosure is present and visible above the first HopLink.
- There is no promise of a cure, a diagnosis, or a guaranteed result —
  only educational framing.
- **When a `hoplink` is present, the reviewer clicks it** and confirms:
  - it opens the offer named in the PR description;
  - it resolves to the intended merchant, not an error page, a parked domain,
    or a different product;
  - the HopLink tracking ID is the correct affiliate account.
  Reading the markdown is not enough — the URL has to be followed.
- The front matter is complete (`title`, `description`, `topic`, `pubDate`).

Only when all of the above hold does the reviewer approve.

## Note on the local working copy

The folder on the writer's computer is only a convenience. `main` on GitHub is the source of
truth: when they disagree, GitHub wins and the local copy is brought back in line.
