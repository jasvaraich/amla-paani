# Amla Paani

A one-screen daily habit tracker for the morning glass of amla (gooseberry) water with pink salt.
The type is large, there is one button, and the check-in takes a single tap.

**Link:** https://jasvaraich.github.io/amla-paani/

The interface is in English. The encouragement is deliberately left in Punjabi (Gurmukhi):
the line after a check-in, the milestone messages, the missed-day line, and the title of the
daily calendar reminder.

## Add to Home Screen (iPhone)

Open the link in **Safari** on the iPhone (not Chrome, not the Instagram browser):

1. Tap the **Share** button at the bottom (the square with an arrow).
2. Scroll down and tap **Add to Home Screen**.
3. Tap **Add** at the top right.

The **Amla Paani** icon then sits on the Home Screen, and one tap opens the app full screen.

## Morning reminder

Tap **Reminder** at the bottom of the app, pick a time, then tap **Add reminder to Calendar**.
A daily repeating event is added to the iPhone's Calendar, and it notifies at that time every day.
The notification title is in Punjabi: **ਆਂਵਲਾ ਪਾਣੀ ਪੀਓ**.

The download goes through Safari's file handling, so the first time it may ask whether to open
the file; open it to add the event.

## How it works

- One tap marks today as done. A small "Tapped by mistake? Undo" link removes it again.
- The row of seven dots shows the current week, Monday to Sunday.
- The streak line shows days in a row and total days. A missed day never resets progress to nothing.
- Check-ins are saved in the phone's browser storage (`localStorage`), so no account and no internet is needed after the first load. A Home Screen web app shares this storage with Safari for the same address.
- Data belongs to one web address. If the app moves to a different link, existing check-ins stay on the old one.
- The app name and icon are taken when it is added to the Home Screen, so a renamed or redesigned app needs to be removed from the Home Screen and added again.

## Health note

Amla with pink salt is a common morning drink, but salt and amla can matter for blood pressure,
kidney or sugar conditions, or with some medicines. Worth a word with their doctor.

## Hosting

The site is plain files, so GitHub Pages serves it directly from `main`.
One-time setup on GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main, folder / (root) → Save**.
GitHub then publishes it at https://jasvaraich.github.io/amla-paani/ .

All paths in the app are relative, so it works under the `/amla-paani/` subpath.

## Versions

`VERSIONS.md` lists the snapshots you can return to, with their dates and commit hashes, and how to go back.
The branch `stable` points at v1, the version from before the family view.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The single screen |
| `styles.css` | Layout, colours, the glass illustration styling |
| `app.js` | Saving check-ins, streaks, week dots, the calendar reminder |
| `manifest.json` | Makes it installable on the Home Screen |
| `icon.svg` | App icon, drawn as vector |
| `apple-touch-icon.png` | 180×180 icon iOS puts on the Home Screen |
| `icon-1024.png` | Large icon for the web app manifest |
| `service-worker.js` | Keeps the app opening fast, and working without internet |
| `VERSIONS.md` | The snapshots you can return to, and how to go back |

The PNG icons are rendered from `icon.svg`, so edit the SVG and re-render both PNGs to change the icon.
Bump the cache name in `service-worker.js` whenever the other files change, so an installed copy
picks up the new version.
