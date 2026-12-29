# Wedding E-Invitation

A static, mobile-first Islamic wedding invitation built with HTML5, CSS3 and vanilla JavaScript. No npm, bundler, framework, backend, or build step is required.

## Files

- `index.html` — page structure, SEO and social preview metadata
- `style.css` — responsive ivory, champagne and emerald theme
- `script.js` — envelope reveal, countdown, petals, event cards, calendar downloads, WhatsApp RSVP and contact actions
- `config.js` — all wedding-specific details in one place
- `README.md` — setup and publishing guide

## 1. Personalize your invitation

Edit `config.js` and replace the sample bride/groom names, parents, dates, event venues, addresses, map links, contact numbers and RSVP number.

Important:
- Use international phone format for WhatsApp, digits only (example: India `919876543210`, without `+`).
- Set `countdownTarget` to an ISO date/time including timezone offset. For India, use `+05:30`.
- For every event, set `start` and `end` to valid ISO timestamps including timezone offsets.
- Replace each sample `mapUrl` with the actual Google Maps share link for that venue.
- `hijriDate` is editable text. Verify it against your preferred local calendar before publishing.
- Optional audio: upload a licensed MP3/OGG file and set `audioSrc` to its relative path. Audio starts only after the envelope is opened.
- All names, dates, venues and phone numbers currently in the config are placeholders. Do not publish them unchanged.

## 2. Preview locally

Open `index.html` in a browser. For a more realistic preview, serve this folder with any static file server, such as VS Code Live Server. There is no build command.

## 3. GitHub Pages

This repository is configured for a static site. To enable Pages, open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. GitHub Pages will publish the site at:

https://shehwajkhan746.github.io/wedding-e-invitation/

The canonical and social URL metadata in `index.html` already points to this address. For a large social preview, add a public `assets/og-cover.jpg` (ideally 1200 × 630 px) and ensure the `og:image` and `twitter:image` URLs point to it.

## 4. Test before sharing

- Open the invitation on a small phone and desktop.
- Test the envelope reveal and confirm audio does not play before the tap.
- Check the countdown against the intended local time.
- Test every Maps link and phone/WhatsApp number.
- Download each `.ics` file and test importing it into a calendar.
- Test RSVP on a real device; WhatsApp must be installed or accessible in the browser.
- Check the live URL inside WhatsApp's in-app browser.

## Notes

- RSVP opens WhatsApp with a pre-filled message; there is no database and no automatic RSVP collection.
- Calendar files are generated in the browser. Google Calendar links are also provided.
- Hijri dates can vary by moon sighting and location; confirm them with the family/local authority.
- Use only music/audio you have permission to distribute.
