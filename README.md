# ਆਂਵਲਾ ਪਾਣੀ

A one-screen daily habit tracker for ਪਹਿਲੀ ਚੀਜ਼ ਸਵੇਰੇ ਇੱਕ ਗਲਾਸ ਆਂਵਲਾ ਪਾਣੀ।
All the text on screen is in Punjabi (Gurmukhi), the type is large, and there is one button.

**ਲਿੰਕ:** https://jasvaraich.github.io/amla-paani/

## ਮੁੱਖ ਸਕਰੀਨ 'ਤੇ ਲਗਾਉਣਾ (Add to Home Screen)

iPhone ਦੇ **Safari** ਵਿੱਚ ਲਿੰਕ ਖੋਲ੍ਹੋ (Chrome ਜਾਂ Instagram ਵਿੱਚ ਨਹੀਂ):

1. ਹੇਠਾਂ ਵਿਚਕਾਰ **Share** ਬਟਨ (ਚੌਕੌਰ ਤੀਰ ਵਾਲਾ) ਦਬਾਓ।
2. ਹੇਠਾਂ ਸਕ੍ਰੋਲ ਕਰੋ ਅਤੇ **Add to Home Screen** ਦਬਾਓ।
3. ਉੱਪਰ ਸੱਜੇ **Add** ਦਬਾਓ।

ਹੁਣ ਹੋਮ ਸਕਰੀਨ 'ਤੇ **ਆਂਵਲਾ ਪਾਣੀ** ਦਾ ਆਈਕਨ ਆ ਜਾਵੇਗਾ। ਇੱਕ ਟੈਪ ਨਾਲ ਐਪ ਪੂਰੀ ਸਕਰੀਨ ਵਿੱਚ ਖੁੱਲ੍ਹੇਗਾ।

## ਸਵੇਰ ਦੀ ਯਾਦ ਦਿਹਾਣੀ (Morning reminder)

ਐਪ ਦੇ ਹੇਠਾਂ **ਯਾਦ ਦਿਹਾਣੀ** ਦਬਾਓ, ਸਮਾਂ ਚੁਣੋ, ਫਿਰ **ਕੈਲੰਡਰ ਵਿੱਚ ਯਾਦ ਦਿਹਾਣੀ ਪਾਓ** ਦਬਾਓ।
ਇੱਕ ਰੋਜ਼ਾਨਾ ਰਿਮਾਈਂਡਰ ਤੁਹਾਡੇ iPhone ਦੇ Calendar ਵਿੱਚ ਜੁੜ ਜਾਵੇਗਾ, ਜੋ ਰੋਜ਼ ਉਸੇ ਵੇਲੇ ਆਵੇਗਾ।

## How it works

- One tap marks today as done. There is a small "ਗਲਤੀ ਹੋ ਗਈ? ਹਟਾਓ" link if it was tapped by mistake.
- The row of seven dots shows the current week, Monday to Sunday.
- The streak line shows days in a row and total days. A missed day never resets progress to nothing.
- Check-ins are saved in the phone's browser storage (`localStorage`), so no account and no internet is needed after the first load. A home-screen web app shares this storage with Safari for the same address.
- Data belongs to one web address. If the app moves to a different link, existing check-ins stay on the old one.

## Hosting

The site is plain files, so GitHub Pages serves it directly from `main`.
One-time setup on GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main, folder / (root) → Save**.
GitHub then publishes it at https://jasvaraich.github.io/amla-paani/ .

All paths in the app are relative, so it works under the `/amla-paani/` subpath.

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

The PNG icons are rendered from `icon.svg`, so edit the SVG and re-render both PNGs to change the icon.
