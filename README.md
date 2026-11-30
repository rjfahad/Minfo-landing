# Minfo landing page

This is the standalone landing page for the Minfo Android app. It’s plain HTML, CSS, and
vanilla JavaScript, with fonts and the app icon stored locally. It doesn’t change
the Flutter web build in `web/` or the app itself.

## Open it

From the repository root:

```bash
cd web/landing
python3 -m http.server 8010
```

Then visit <http://localhost:8010>.

Opening `index.html` directly also works, but a local server is better for
testing the font files and the mobile navigation.

## What’s real and what’s demo

- The product behaviour described on the page matches the app: one shared daily
  check, exact RAM/storage and official/unofficial tracking, price drop/increase
  alerts, per-phone alert toggle, 30-day history, stale-price labelling, unlimited
  watchlist, English/Bangla, light/dark, and offline cache.
- Prices, shop offers, and notification times shown in the previews are
  **illustrative demo values**, not live prices. They’re labelled as demo content
  on the page.
- The download button points to [AndroidFlashVerse on Telegram](https://t.me/AndroidFlashVerse).
  Minfo is in Android testing, and scheduled production price checks are not live yet.

## Files

```
index.html      page structure and copy
styles.css      design system, layout, responsive rules, app mockups
app.js          nav, variant selector, app-screen tabs, language/theme preview
assets/         app icon and self-hosted Fraunces, Manrope, Noto Sans Bengali
```
