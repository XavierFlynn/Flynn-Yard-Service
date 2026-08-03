/*
  ============================================================
  CONNECT YOUR GOOGLE CALENDAR — Xavier only, one-time setup
  ============================================================

  Full step-by-step instructions are in README.md under
  "Connecting Google Calendar". Short version:

  1. In Google Calendar, create a NEW calendar just for this site
     (don't use your personal calendar) — e.g. "Flynn Yard Service
     Availability". This keeps your personal events private, since
     the connection below can read every event on whichever
     calendar you point it at.

  2. Open that calendar's Settings > "Access permissions for events"
     and turn on "Make available to public" with
     "See all event details".

  3. Still in Settings, scroll to "Integrate calendar" and copy the
     Calendar ID. Paste it below as GOOGLE_CALENDAR_ID.

  4. Create a Google Cloud API key (Google Cloud Console > APIs &
     Services > Credentials), restricted to the "Google Calendar
     API" and to your website's domain under "HTTP referrers".
     Paste it below as GOOGLE_CALENDAR_API_KEY.

  5. From then on, any event you create on that calendar with a
     title containing the word "Unavailable" will mark that day (or
     date range) red on your website — no need to touch this site's
     code again.

  Until both values below are filled in, the website just falls
  back to the dates you set manually in unavailable-dates.js.
*/

const GOOGLE_CALENDAR_ID = "PASTE_YOUR_CALENDAR_ID_HERE";
const GOOGLE_CALENDAR_API_KEY = "PASTE_YOUR_API_KEY_HERE";
