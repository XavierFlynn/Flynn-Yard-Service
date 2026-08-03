/*
  ============================================================
  MARK LONG STRETCHES OF UNAVAILABILITY — Xavier only!
  ============================================================

  Use this for multi-day stretches (school year, vacation, etc.)
  instead of adding hundreds of lines to unavailable-dates.js.
  These days show up BLUE on the calendar with the label written
  softly across them, instead of red.

  Format:
    { start: "YYYY-MM-DD", end: "YYYY-MM-DD", label: "School" },

  Both start and end are included in the unavailable range.

  Example:
    { start: "2026-08-14", end: "2027-06-14", label: "School" },
    { start: "2026-12-20", end: "2027-01-02", label: "Vacation" },

  Just add, edit, or remove lines inside the [ ] brackets below,
  then save the file and reload the site.
*/

const unavailableRanges = [
  { start: "2026-08-14", end: "2027-06-14", label: "School" },
];
