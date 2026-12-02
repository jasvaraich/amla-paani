# Versions

Named points you can return to, newest first.

| Snapshot | Date | Commit | What it is |
| --- | --- | --- | --- |
| v1 · before the family view | 2026-12-01 | `2e58d1f` | English interface, every check-in stays on the phone, no database. Live on GitHub Pages. |

The branch `stable` points at v1 and does not move on its own.

## Make a snapshot of the next version

1. Ask the agent to commit and push everything, so `main` is clean.
2. On GitHub: **Releases → Draft a new release**, tag `v2`, target `main`, title it with the date, then **Publish**. That gives a dated tag and a downloadable zip of exactly that version.
3. Add a row to the table above with the short commit hash: the repo's **Commits** page shows it, or the release page does.

## How to go back to v1

**Ask the agent.** "Restore the files from `2e58d1f`." It reads each file's content at that commit, writes it back, commits "Revert to v1", and pushes. GitHub Pages then serves it a minute later.

**On GitHub yourself.** Open the commit `2e58d1f` → **⋯** → **Revert** → **Create pull request** → **Merge**. That undoes every change made after that commit.

**Often nothing is needed.** If only the database misbehaves, the app still works: check-ins save on the phone, the streak and the week dots keep going, and a failed sync is invisible. Only the family page looks broken, and leaving it alone costs nothing.

## What a rollback does not touch

- **The phones' check-ins.** They live in each phone's own storage under the key `amla-paani-v1`, and no code revert reaches them.
- **The Supabase rows.** Reverting the app does not delete anything in the database, so re-applying the family view later finds the old rows still there.
- **An installed Home Screen icon.** It keeps the name and icon it was added with.

## Files in v1

`index.html`, `styles.css`, `app.js`, `manifest.json`, `service-worker.js`, `icon.svg`, `apple-touch-icon.png`, `icon-1024.png`, `README.md`.
