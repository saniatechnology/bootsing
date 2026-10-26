# Research brief — local event population

Edit anything below, then tell me to run it. I (Copilot / Claude Opus 4.8) will research
using my own web tools (no Anthropic API, no web-search rate limits), assemble events that
match this brief, validate them, and insert them into the Supabase `events` table.

---

## 1. Scope (edit these)

- **Target week(s):** Current week and following three. (You may need to add the new weeks to the meta file.)
- **Mode:** `replace`  <!-- "replace" = delete events starting in each target week, then insert fresh | "append" = keep existing -->
- **Count per week:** `up to 50` — this is a **cap, not a target**. It exists only so research
  stops at a reasonable point; do NOT pad to reach it. Include fewer if fewer relevant events
  exist. Quality and relevance always beat quantity.
- **Favorite-venue events are separate from this cap.** Pull **all** available events from the
  favorite venues (section 2) regardless of the per-week count — they do not count against, and
  are not limited by, the 50 cap.
- **User scope:** insert under `DEFAULT_USER_ID` (from `.env.local`) — the app's single current user.
- **Geographic scope:** Barcelona **plus nearby towns** within easy day-trip reach — e.g. Sitges,
  Sant Cugat, Badalona, L'Hospitalet, Viladecans, Terrassa, Sabadell, Mataró. Don't drop an event
  just because it's outside the city limits; drop it only if it's a long trip away (e.g. Girona,
  Lleida, Tarragona) and not a major festival (see section 2).

---

## 1b. Research log — read and update every round

A persistent findings log lives at **`research/research-log.md`**. It is written for agents who
do NOT have this session's context. Every research round MUST:

1. **Read it first.** Use it to avoid repeat work — it records which sources worked / failed /
   are blocked, which events were already retrieved (dedupe list), and which were checked and
   deliberately skipped as uninteresting (do not re-surface these).
2. **Update it after.** Add newly found/checked sources and their status, newly retrieved events,
   newly skipped events, out-of-window items noted for later, and open TODOs for the next round.

Keep the log concise and machine-scannable but human-readable. It is a data/working file, not
change documentation.

---

## 2. Configuration — what to look for (edit freely)

> Pulled from your live Supabase `preferences`. Edit here to change what I research;
> this file drives the research, it does NOT write back to your Configuration page.

**Intro / framing:**
These are the preferences events are gathered against — what I want to see, what to skip,
and the music I like for dancing.

### Event types I'm interested in

*In rough priority order — what I most want to discover first.*

1. Independent / artist-run spaces
2. Creative arts, contemporary art & design — including galleries, openings and closings,
   graphic and interaction design, digital art / digital design, audiovisual and generative
   art, immersive installations, creative coding, and art / technology crossovers.
   Creative arts in general are welcome; digital art and design are particular priorities.
3. Queer events
4. Music — pop / electronic, small-scale — discovery-oriented club nights and small-room
   shows, not big-room mainstream acts
5. Music production — meetups, workshops, gear / modular-synth culture
6. Games / anime / comics / nerd culture
7. Barcelona World Capital of Architecture 2026 — including the guided-tour ("Rutas") program
8. Fashion
9. Tech & software — in-person Barcelona congresses, conferences, talks, workshops,
   developer meetups, community gatherings, hackathons, and startup / software events.
   Include relevant tech congresses even when large or well known; the small-scale music
   bias must not exclude them. Exclude online-only sessions, webinars, job listings, grants,
   and application deadlines. Tag these events `TECH`.
10. Neighborhood festivals — festes majors, La Mercè, etc.
11. "Chic but interesting" standout events — polished picks that are still a genuine choice,
    not tourist spectacle
12. Major cultural festivals — film / cinema, music, art, design, digital arts, performance,
    literature — e.g. MIRA Digital Arts Festival, the Sitges Film Festival, Serielizados Fest,
    Loop. Cultural events in general (including
    cinema: festivals, premieres, special screenings, cycles) are welcome. **Exempt from the
    "smaller / less-obvious wins" bias below:** include the important ones even when they're
    big and well known. Pick the closest-fitting category (e.g. `CHIC`, `IND`, `GAME` for
    genre / fantasy, `QUEER` for queer film).

### Music styles I like for dancing

- Latin — *primary*
- Hip-Hop — *primary*
- Pop — *primary*
- Electronic / EDM — *secondary (wanted, lower priority)*

### Favorite venues, festivals & events

Get all events from these as far as they're available online, independent of the general number of desired events result:
- Apollo.
- Fluid.
- Razzmataz.
- Candy Darling.
- Santa Mónica.
- CCCB.
- Ssuave.
- La Bonne — https://labonne.org/activitats/ (all available events).

### Sources

Always check these on top of any other sources you might use.
- https://bcn.convoca.la/
- https://graf.cat/es/agenda/

### Online agendas for queer events

- Qlist Barcelona — check the dated event feed and load more results: https://qlist.app/cities/Spain/Barcelona/88
- Halo LGBT Barcelona — queer events across the city: https://www.halolgbt.com/es/barcelona

### Tech sources

- Tech Barcelona's events agenda: https://www.techbarcelona.com/en/events/
- Local developer/community event pages and dated Meetup or Luma listings.
- Official congress, conference and venue programmes; verify the Barcelona location,
  in-person attendance, actual event dates and ticket/registration details.

### Creative arts, design and digital arts sources

- MIRA Digital Arts Festival: https://mirafestival.com/ — check the main festival,
  programme, installations and MIRA Week activities, not only partner-venue listings.
- Disseny Hub Barcelona / DHub, OFFF, Llum BCN, LOOP, IDEAL and local art/design
  schools and independent creative spaces: check dated official programmes, not assumed annual dates.
- When a side event mentions a festival, follow the official festival site and check the
  main edition against the target window. Side-event coverage is not main-festival coverage.
- Use the existing best-fitting category: `GAL` for art/design exhibitions, installations
  and arts-led festivals; `IND` for independent-space programming; `MUS` for primarily
  musical performances; `TECH` for technical talks, creative-coding workshops and meetups.
  Digital art is not automatically Tech. Do not duplicate a mixed event across categories.

### Calendar filter groups

The four top-level filters are **Culture**, **Dancing**, **Queer**, and **Tech**.
`TECH` belongs to the **Tech** group, coloured blue (`#2563EB`), not Culture.
Groups can be selected independently; an event is visible when it belongs to **any**
selected group. All toggles every group on/off; an empty selection shows no events.
This is display filtering only: it does not change research scope or delete events.


### What to skip

*General bias: favor independent, emerging, discovery-oriented events. When two options are
similar, the smaller / less-obvious one wins. (Major cultural festivals — interest 12 — are the
exception.)*

- Tourist-oriented events
- Big-room mainstream music acts

---

## 3. Sourcing rules (edit if you want stricter/looser)

- Only include **real events** found on a real source (venue site, ticketing page, listings
  site, official festival program). Every event gets a `link` to its most specific source.
- Prefer primary sources (venue / official program) over aggregators.
- **Dig past incomplete previews — mandatory completeness gate.** Venue agendas may use
  JavaScript, lazy loading, cookie overlays, filters, and date pickers. A plain fetch, the
  initial browser snapshot, or the first visible results are not a complete agenda. **Never
  report "no events" or finish a source pass based only on an initial preview, search
  snippet, or above-the-fold page.** For each required source and favorite venue:
  1. Open its actual agenda in the browser when available. Dismiss cookie/consent overlays
     if they block content. Select an all-events view and remove restrictive filters unless
     a filter is needed to include the relevant categories.
  2. Navigate the calendar to every target date/week. If target dates are in a later month,
     use the calendar's next/previous controls; do not assume the initially selected month
     or week is the only one available.
  3. **Scroll the actual page to the bottom** to trigger lazy loading. If the agenda/list
     has its own scrollable container, scroll that container too. Continue scrolling in
     increments and wait for loading after each scroll until the end is reached and another
     scroll produces no new events. Use "load more", next-page, date-cell, and other
     pagination controls as well. A single scroll or snapshot is not proof of completeness.
  4. Enumerate every relevant event in the target window, including small-room and club
     listings and the final days of the week. For every relevant candidate, open its own
     detail page and verify its actual date, venue, time, ticket status, price, and
     description. Do not rely on the listing card alone when a detail page exists. Exclude
     cancelled events and record sold-out status when relevant.
  5. Before marking a source complete, compare the loaded dates with the entire target
     window. Record in the research log the date range checked and actions used (scrolling,
     pagination, filters, or calendar navigation), plus any limitation that prevented full
     verification.
  - If browser interaction is unavailable or still fails, do not silently treat the source
    as empty. Search for the venue/source plus each target date or week, follow specific
    event links to their detail pages, and corroborate with another reputable listing or
    ticketing site. Mark the source **partial/blocked** in the log if the full schedule
    still cannot be verified; continue with other sources and report the gap.
  - Only conclude a venue has no relevant events after checking the full target date range
    and reaching the end of the loaded listing. If completeness cannot be established, the
    result is "not verified", not "no events".
- **Open each event's own detail page for the full data.** Agenda / listing / calendar views
  usually show only a title and maybe a room — the **start time, door time, price, and full
  description often live only on the individual event page**. Click through to each event's
  detail page (or fetch its URL) to collect these before saving; don't leave `start_time` or
  `cost` empty just because the listing view omitted them.
  - Prices are frequently under labels like "Advance" / "Box office" / "Door"; capture the
    advance price and note the door price when both exist (e.g. `"€19 (€22 door)"`).
  - For late-night club nights that only list a "Doors open at" time, use that as the start
    time. If a detail page genuinely publishes no time or price, only then fall back to
    leaving it blank / `cost: "Unknown"`.
- If a date is uncertain, set `approx: true` rather than dropping the event.
- If price is unconfirmed, use `cost: "Unknown"` (or "Free" only when clearly free).
- **Include every event that takes place on at least one day of the target week**, even if it
  started earlier or ends after the week (festivals, exhibitions). Record its **real** `start`
  and `end` — the calendar clips spanning events to each week automatically.
  - Before inserting, **dedupe against the database** (same name + start date): an ongoing
    event inserted by an earlier week's round must not be inserted again.
  - In `replace` mode, only events *starting* in the target week are deleted, so ongoing
    events from earlier weeks survive and are caught by the dedupe above.
- Keep descriptions short (one or two sentences), factual, in English.

---

## 4. Event shape & vocabulary (reference — don't need to edit)

Each event must fit `NewEventInput`:


| Field    | Required | Notes                                          |
| -------- | -------- | ---------------------------------------------- |
| `name`   | yes      | event title                                    |
| `venue`  | yes      | place / venue name                             |
| `cat`    | yes      | one category key (below)                       |
| `start`  | yes      | ISO`yyyy-mm-dd`; may precede the target week for an ongoing event |
| `end`    | yes      | ISO`yyyy-mm-dd` (same as start for single-day); may run past the week |
| `cost`   | yes      | free text, e.g. "Free", "€12", "Unknown"      |
| `desc`   | yes      | short description                              |
| `link`   | yes      | source URL                                     |
| `approx` | no       | `true` if date uncertain (default `false`)     |
| `genre`  | no       | only meaningful when`cat: "MUS"`               |

**Category keys** → label:

- `IND` Independent art spaces
- `GAL` Contemporary art & galleries
- `QUEER` Queer events
- `MUS` Music
- `MUSPROD` Music production
- `GAME` Games / anime / nerd culture
- `ARCH` World Capital of Architecture 2026
- `FASH` Fashion
- `TECH` Tech & software
- `NEIGH` Neighborhood festivals
- `CHIC` Chic / standout
- `BONUS` Also on (bonus filler)

**Genre keys** (only for `cat: "MUS"`):
`latin`, `hiphop`, `pop`, `electronic`, `mixed`, `other`

---

## 5. What happens when you say "go"

1. I read `research/research-log.md` (section 1b) to skip already-done / blocked / skipped work.
2. I research the target week(s) per this brief using `fetch_webpage`, respecting the per-week
   cap (up to 50, not a target) and pulling **all** favorite-venue events on top of that.
3. **Regional festival sweep:** for each target week, I search for major cultural festivals in
   Barcelona and nearby towns (film, music, art, design, digital arts, performance, literature) running that week or
   in the following month — official festival sites, barcelona.cat / Catalan agenda
   (agenda.cat, cultura.gencat.cat), and press listings. Matches go in under interest 12;
   upcoming ones go in the log's "Out-of-window but noted for later".
4. I assemble a validated `NewEventInput[]` and show it to you for a quick look.
5. I update `research/research-log.md` with new sources, retrieved/skipped events, and TODOs.
6. I run a throwaway script that (optionally deletes events starting in each week, then)
   inserts them into Supabase with the correct column mapping, skipping events already in the
   database (same name + start date).
7. I re-query and report counts + titles; you reload the running dev app to see them.
