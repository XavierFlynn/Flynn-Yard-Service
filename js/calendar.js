(function () {
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const dowNames = ["S", "M", "T", "W", "T", "F", "S"];

  const today = new Date();
  let viewYear = today.getFullYear();
  let viewMonth = today.getMonth();

  const grid = document.getElementById("calendar-grid");
  const label = document.getElementById("calendar-month-label");
  const prevBtn = document.getElementById("cal-prev");
  const nextBtn = document.getElementById("cal-next");
  const statusEl = document.getElementById("calendar-sync-status");

  const manualDates = new Set(
    typeof unavailableDates !== "undefined" ? unavailableDates : []
  );
  let googleDates = new Set();

  function buildRangeMap() {
    const map = new Map();
    const ranges = typeof unavailableRanges !== "undefined" ? unavailableRanges : [];
    ranges.forEach((r) => {
      if (!r.start || !r.end) return;
      let d = new Date(r.start + "T00:00:00");
      const end = new Date(r.end + "T00:00:00");
      while (d <= end) {
        map.set(toDateKey(d.getFullYear(), d.getMonth(), d.getDate()), r.label || "Unavailable");
        d.setDate(d.getDate() + 1);
      }
    });
    return map;
  }

  function toDateKey(y, m, d) {
    const mm = String(m + 1).padStart(2, "0");
    const dd = String(d).padStart(2, "0");
    return `${y}-${mm}-${dd}`;
  }

  function isGoogleConfigured() {
    return (
      typeof GOOGLE_CALENDAR_ID === "string" &&
      GOOGLE_CALENDAR_ID &&
      !GOOGLE_CALENDAR_ID.includes("PASTE_") &&
      typeof GOOGLE_CALENDAR_API_KEY === "string" &&
      GOOGLE_CALENDAR_API_KEY &&
      !GOOGLE_CALENDAR_API_KEY.includes("PASTE_")
    );
  }

  const rangeMap = buildRangeMap();

  // Adds every calendar day an event covers to `set`, keyed as YYYY-MM-DD.
  function expandEventDates(ev, set) {
    if (ev.start && ev.start.date) {
      // All-day event. Google's `end.date` is exclusive.
      let d = new Date(ev.start.date + "T00:00:00");
      const end = new Date(ev.end.date + "T00:00:00");
      while (d < end) {
        set.add(toDateKey(d.getFullYear(), d.getMonth(), d.getDate()));
        d.setDate(d.getDate() + 1);
      }
    } else if (ev.start && ev.start.dateTime) {
      const s = new Date(ev.start.dateTime);
      const e = new Date(ev.end.dateTime);
      let d = new Date(s.getFullYear(), s.getMonth(), s.getDate());
      const endDay = new Date(e.getFullYear(), e.getMonth(), e.getDate());
      while (d <= endDay) {
        set.add(toDateKey(d.getFullYear(), d.getMonth(), d.getDate()));
        d.setDate(d.getDate() + 1);
      }
    }
  }

  async function fetchGoogleAvailability() {
    if (!isGoogleConfigured()) {
      if (statusEl) {
        statusEl.textContent = "Google Calendar not connected yet — showing manually set dates.";
      }
      return;
    }

    const timeMin = new Date();
    timeMin.setMonth(timeMin.getMonth() - 1);
    const timeMax = new Date();
    timeMax.setMonth(timeMax.getMonth() + 6);

    const url = new URL(
      `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(GOOGLE_CALENDAR_ID)}/events`
    );
    url.searchParams.set("key", GOOGLE_CALENDAR_API_KEY);
    url.searchParams.set("singleEvents", "true");
    url.searchParams.set("timeMin", timeMin.toISOString());
    url.searchParams.set("timeMax", timeMax.toISOString());
    url.searchParams.set("maxResults", "2500");

    try {
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error(`Google Calendar request failed (${res.status})`);
      const data = await res.json();
      const set = new Set();
      (data.items || []).forEach((ev) => {
        const title = (ev.summary || "").trim().toLowerCase();
        if (title.includes("unavailable")) {
          expandEventDates(ev, set);
        }
      });
      googleDates = set;
      if (statusEl) statusEl.textContent = "Synced with Google Calendar.";
    } catch (err) {
      console.warn("Google Calendar sync failed:", err);
      if (statusEl) {
        statusEl.textContent = "Couldn't reach Google Calendar — showing manually set dates.";
      }
    }
    render();
  }

  function render() {
    grid.innerHTML = "";
    label.textContent = `${monthNames[viewMonth]} ${viewYear}`;

    dowNames.forEach((d) => {
      const el = document.createElement("div");
      el.className = "cal-dow";
      el.textContent = d;
      grid.appendChild(el);
    });

    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
      const el = document.createElement("div");
      el.className = "cal-day empty";
      grid.appendChild(el);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const el = document.createElement("div");
      const key = toDateKey(viewYear, viewMonth, day);
      const rangeLabel = rangeMap.get(key);
      const isToday =
        viewYear === today.getFullYear() &&
        viewMonth === today.getMonth() &&
        day === today.getDate();

      if (rangeLabel) {
        el.className = "cal-day range" + (isToday ? " today" : "");
        const num = document.createElement("span");
        num.className = "day-number";
        num.textContent = day;
        const rangeText = document.createElement("span");
        rangeText.className = "range-label";
        rangeText.textContent = rangeLabel;
        el.appendChild(num);
        el.appendChild(rangeText);
      } else {
        const isUnavailable = manualDates.has(key) || googleDates.has(key);
        el.className =
          "cal-day" + (isUnavailable ? " unavailable" : "") + (isToday ? " today" : "");
        el.textContent = day;
      }
      grid.appendChild(el);
    }
  }

  prevBtn.addEventListener("click", () => {
    viewMonth -= 1;
    if (viewMonth < 0) {
      viewMonth = 11;
      viewYear -= 1;
    }
    render();
  });

  nextBtn.addEventListener("click", () => {
    viewMonth += 1;
    if (viewMonth > 11) {
      viewMonth = 0;
      viewYear += 1;
    }
    render();
  });

  render();
  fetchGoogleAvailability();
})();
