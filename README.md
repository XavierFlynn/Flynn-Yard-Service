# Flynn Yard Service Website

A simple static website (plain HTML/CSS/JS, no build tools needed).

## File guide

1. `index.html` — all page content (text, sections, structure)
2. `css/style.css` — colors, fonts, layout
3. `js/unavailable-dates.js` — single dates you set unavailable **by hand** (shown red)
4. `js/unavailable-ranges.js` — multi-day stretches like the school year (shown blue, with a soft label)
5. `js/google-calendar-config.js` — paste your Calendar ID + API key here once
6. `js/calendar.js` — calendar logic, combines manual dates + ranges + Google Calendar, no need to touch this
7. `js/gallery-images.js` — list of gallery photos to show
8. `js/gallery.js` — renders the gallery from that list, no need to touch this
9. `images/gallery/` — put your real work photos in here
10. `admin/gallery-helper.html` — a local tool to help you rename photos and generate the gallery code (not linked from the public site)

## Adding gallery photos

Easiest way:

1. Open `admin/gallery-helper.html` directly in your browser (just double-click it).
2. Pick your photos, edit filenames/captions if you want, and click "Download" on each one — it saves a cleanly-named copy to your Downloads folder.
3. Move those downloaded files into `images/gallery/`.
4. Click "Generate code" in the helper, copy the result, and paste it between the brackets in `js/gallery-images.js`.
5. Save and reload the site.

You can also skip the helper and do it manually: copy a photo into
`images/gallery/`, then add a line like this to `js/gallery-images.js`:

```js
{ file: "your-photo.jpg", caption: "Short caption" },
```

Leave `js/gallery-images.js` empty and the site just shows "Photo coming soon" placeholders.

## Updating availability manually

Open `js/unavailable-dates.js` and add a line for each date you're
unavailable, in `"YYYY-MM-DD"` format. Every date you don't list shows as
available (grey) automatically. This works whether or not Google Calendar
is connected — it's always checked as a backup.

## Marking long stretches unavailable (e.g. the school year)

For a single day here and there, use `unavailable-dates.js` (red). For a
multi-day stretch, use `js/unavailable-ranges.js` instead — it shows as
**blue** with the label written softly across those days, and you only
need one line instead of hundreds:

```js
{ start: "2026-08-14", end: "2027-06-14", label: "School" },
```

Both the start and end dates are included. You can add more than one
range with different labels (e.g. a `"Vacation"` block over winter break)
by adding more lines the same way.

## Connecting Google Calendar (optional, one-time setup)

Once connected, any event you create on a chosen Google Calendar with a
title containing the word **"Unavailable"** will automatically mark that
day (or range of days, for multi-day events) red on your website — no code
edits needed after that.

**Recommended: use a separate calendar just for this**, not your personal
one — the connection below can read every event on whichever calendar you
point it at, so keep other private events off it.

Steps:

1. In [Google Calendar](https://calendar.google.com), click the **+** next
   to "Other calendars" → **Create new calendar**. Name it something like
   "Flynn Yard Service Availability" and create it.
2. Find that calendar in the left sidebar → hover it → click the **⋮**
   menu → **Settings and sharing**.
3. Under **"Access permissions for events"**, check **"Make available to
   public"** and set it to **"See all event details"**.
4. Scroll down to **"Integrate calendar"** and copy the **Calendar ID**
   (looks like an email address, or ends in `@group.calendar.google.com`).
5. Paste it into `js/google-calendar-config.js` as `GOOGLE_CALENDAR_ID`.
6. Go to the [Google Cloud Console](https://console.cloud.google.com/):
   - Create a project (or use an existing one).
   - Go to **APIs & Services → Library**, search for **"Google Calendar
     API"**, and click **Enable**.
   - Go to **APIs & Services → Credentials → Create Credentials → API
     key**.
   - Click into the new key and under **"Application restrictions"**
     choose **"Websites"**, then add your site's domain (and
     `localhost` while testing).
   - Under **"API restrictions"**, restrict the key to just **"Google
     Calendar API"**.
7. Paste the key into `js/google-calendar-config.js` as
   `GOOGLE_CALENDAR_API_KEY`.
8. From now on, create events on that calendar titled "Unavailable" (or
   "Unavailable — vacation", etc. — anything containing that word) for any
   day you can't work, and the website calendar will show it in red.

Until both values are filled in, the site just uses the manual
`unavailable-dates.js` list. If Google Calendar can't be reached (offline,
misconfigured key, etc.), it silently falls back to the manual list too —
the site never breaks because of this.

**Important — this only works once the site is served over `http(s)`**,
not opened directly as a local file (`file://...`). It'll work fine once
deployed to GitHub Pages/Netlify/Vercel. To test it locally beforehand,
run a local server (e.g. `npx serve` in this folder) and open the printed
`http://localhost` link instead of double-clicking `index.html`.

## Hosting it for free, always-on

Since this is a static site, you can host it for free and it'll run
continuously with no server to maintain. Two easy options:

1. **GitHub Pages** — push this folder to a GitHub repo, then enable Pages
   in the repo settings. You get a free `yourname.github.io/...` URL, or
   you can point a custom domain at it.
2. **Netlify or Vercel** — drag-and-drop this folder onto their dashboard
   for an instant free live URL, with easy custom domain support too.

Both keep the site running 24/7 at no cost for a simple site like this.
