# ਆਂਵਲਾ ਪਾਣੀ

A one-screen daily habit tracker for ਪਹਿਲੀ ਚੀਜ਼ ਸਵੇਰੇ ਇੱਕ ਗਲਾਸ ਆਂਵਲਾ ਪਾਣੀ।
All the text on screen is in Punjabi (Gurmukhi), the type is large, and there is one button.

## ਮੁੱਖ ਸਕਰੀਨ 'ਤੇ ਲਗਾਉਣਾ (Add to Home Screen)

1. Safari ਵਿੱਚ ਇਹ ਲਿੰਕ ਖੋਲ੍ਹੋ।
2. ਹੇਠਾਂ ਵਿਚਕਾਰ **Share** ਬਟਨ (ਚੌਕੌਰ ਤੀਰ ਵਾਲਾ) ਦਬਾਓ।
3. ਹੇਠਾਂ ਸਕ੍ਰੋਲ ਕਰੋ ਅਤੇ **Add to Home Screen** ਦਬਾਓ।
4. ਉੱਪਰ ਸੱਜੇ **Add** ਦਬਾਓ।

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

## Files

| File | What it is |
| --- | --- |
| `index.html` | The single screen |
| `styles.css` | Layout, colours, the glass illustration styling |
| `app.js` | Saving check-ins, streaks, week dots, the calendar reminder |
| `manifest.json` | Makes it installable on the Home Screen |
| `icon.svg` | App icon |
| `service-worker.js` | Keeps the app opening fast, and working without internet |
