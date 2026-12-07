# Research log — Bootsing event research

Persistent, cross-round notes so future research passes don't repeat work.
Keep it concise but human-readable. Update after every research round.

- **Last round:** 2026-12-07 (by Claude Code; Round 10 — Barcelona Dec 7–27)
- **Round 10:** 2026-12-07 — researched Barcelona Dec 7–27 (three weeks); appended 189 events to the JSON and inserted all into Supabase (ids 770–958); 25 trimmed for the cap.
- **Round 9:** 2026-12-04 — **one-off city switch to Zürich** for Fri Dec 4 → Sun Dec 6; appended 84 events to the JSON and inserted all 84 into Supabase (ids 686–769).
- **Round 8:** 2026-11-21 — researched Nov 21–29; inserted 163 events (ids 523–685), 43 trimmed for cap; total 644.
- **User-supplied event:** 2026-11-05 — added La Escocesa's “Congreso Diputades 2026” event from the provided URL and inserted it into Supabase as event **469**. It is a free public queer/political gathering on 2026-11-12, 16:00–21:00, at La Escocesa, Pere IV 345, 08020 Barcelona; no registration required.
- **Round 2:** 2026-09-21 — deep-dive on Sep 28–Oct 18 to populate the later weeks (added 27 events; TECH gap closed, Santa Mònica now fetchable).
- **Round 3:** 2026-09-24 — user-supplied URL batch (La Mercè + club/party links). Added 11 events (ids 187–197). New fetchable sources: dice.fm (JSON-LD), luma.com. RA + Instagram still unreadable.
- **Round 4:** 2026-10-02 (Claude Fable 5.1, via WebFetch/WebSearch) — Friday pass for the rest of the current week (Fri 02 → Sun 04 Oct). 37 events assembled + validated in **append** mode (replace would have wiped the Mon–Thu rows). **DB insert was blocked by the sandbox** — run `scratchpad/insert-weekend.mjs` (see TODO 0). New fetchable sources: laut.es, heliogabal.com, beteve.cat festa-major pages, eventosfrikis.com, retroplayingbcn.es, lapedrera.com, nitbcn.com. barcelona.cat now answers 418 on WCA/Virreina pages.
- **Round 5:** 2026-10-26 — researched the current and following calendar weeks (10-26..11-01 and 11-02..11-08); appended 17 sourced events to the JSON review artifact. No live database write.
- **Round 5b:** 2026-10-26 — retried Sala Apolo in the JavaScript browser, accepted the cookie prompt, paged the date picker to November and scrolled through the lazy-loaded schedule. Checked event detail pages and appended 25 eligible Apolo listings for 10-26..11-08 (including free Apologia nights and the recurring dance parties). No live database write.
- **Round 5c:** 2026-10-26 — recovered Razzmatazz, Santa Mònica, GRAF and Qlist in the browser for 10-26..11-08. Added 81 records: 37 Razzmatazz, 7 Santa Mònica, 26 other GRAF discoveries, 10 Qlist discoveries and 1 Razzmatazz show moved to Wolf. JSON now contains 239 records. No live database write.
- **Round 5 upload:** 2026-10-26 — user approved database upload. Of 131 JSON records overlapping Oct 26–Nov 8, inserted 125 and skipped six existing name/start matches. Added both calendar weeks; preserved all 265 existing events and their statuses. Verified live weekly counts: 72 and 71, including ongoing events.
- **Round 6:** 2026-10-26 — user requested Tech-only research and upload for Oct 26–Nov 8. Added and uploaded **38 TECH events, 19 per week**, preserving all 390 prior events/statuses. Live total **428**, including **55 TECH** overall; target-week Tech counts **20 / 24**. JSON now contains **277** historical records.
- **Round 7:** 2026-11-05 — researched Nov 2–15 and appended 34 events (6 current-week, 28 next-week). Added the verified Befaco workshop plus 18 missing Apolo listings, including one moved to Jamboree; total Round 7 additions are **53** (7 for Nov 2–8, 46 for Nov 9–15). Supabase start-date counts are **87 / 47**, live total **482**, and the JSON contains **332** records. All writes used append/dedupe; existing rows and statuses were preserved.
- **Window researched:** 2026-09-21 → 2026-11-29 (weeks of 09-21, 09-28, 10-05, 10-12, 10-26, 11-02, 11-09, plus 11-21..11-29)
- **Brief change 2026-10-15:** scope widened to Barcelona + nearby towns (Sitges, Sant Cugat, Badalona, …); new interest 12 "Major cultural festivals" (incl. cinema), exempt from the smaller-wins bias; a regional festival sweep runs every round; multi-week events overlapping the target week are included with their real dates (dedupe on name + start). Earlier rounds followed the old rules, which is why Festival de Sitges was missed.
- **Output file:** `research/researched-events.json`

---

## Source status

Legend: ✅ useful & fetchable · ⚠️ partial (pagination/limited) · 🟨 JS-only (extraction failed) · ⛔ blocked · 404 wrong URL

| Source | URL | Status | Notes |
| --- | --- | --- | --- |
| La Mercè 2026 | barcelona.cat/lamerce/en | ✅ | Festival 23–27 Sep. Rich dated+timed program (BAM music, MAC street arts, exhibitions). |
| Sala Apolo (fav) | sala-apolo.com/en/schedule | ✅ | Round 7 queried the public `/en/load-events` agenda by exact date through Nov 15 and opened individual event pages. Use nested form fields such as `filter[date]`; a flat JSON `filter` returns HTTP 500. Verified the full Nov 2–15 window, ticket prices and room-specific ticketing. |
| Razzmatazz (fav) | salarazzmatazz.com/en/agenda/ | ✅ | Browser retry succeeded by opening the bare-domain URL, which redirected to www. Reject cookies, scroll, click Load more. Expanded from Nov 6 through Nov 19; verified target-window detail pages. Shared-ticket club rooms grouped. See Round 5c for cancellations, relocation and conflicting times. |
| CCCB (fav) | cccb.org/en/calendar | ✅ | Full multi-month dated calendar. Best single source. Note: homepage is /en, calendar is /en/calendar (NOT /en/whats-on → 404). |
| MACBA | macba.cat/en/exhibitions | ✅ | Long-running exhibitions w/ date ranges. Good spanning GAL filler. |
| WCA2026 Architecture | barcelona.cat/capitalmundialarquitectura/en/programme | ⚠️ | 1310 activities, lazy-loaded/paginated. First page ≈ 20–24 Sep only. **October routes need pagination/browser automation** (known issue, see docs/architecture.md). |
| Arts Santa Mònica (fav) | www.santamonica.cat/ca/visita/agenda | ✅ | Working Catalan agenda found through homepage. Read October, then select BOTH Novembre and 2026; selecting month alone leaves October results unchanged. Scrolled to end of November, through Nov 26. Detail pages may lack a main element: read body text instead. |
| Tech Barcelona | techbarcelona.com/en/events | ✅ | Dated ecosystem events. Filter OUT online/webinars/giveaways/grants/abroad/deadlines. In-person BCN talks/meetups fill the TECH gap (Tech Up Nights, Shift AI, FAIR, afterworks). |
| An Open Room Barcelona | anopenroom.com/barcelona | ✅ | Useful dated tech discovery agenda. Round 6 scrolled through both target weeks and beyond to Nov 13/footer. Open individual listings and follow original registration links: dates, prices and default two-hour durations can be wrong; see Round 6 corrections. |
| MIRA Digital Arts Festival | mirafestival.com | ✅ | Main festival, art programme, timetable and tickets readable; browser consent dismissed and homepage/tickets scrolled to footer. Main 2026 edition billed Nov 6–7 at Fira Montjuïc, continuing to Nov 8 at 05:30. Do not confuse main festival with MIRA Week at Apolo. |
| graf.cat (mandatory) | graf.cat/agenda/ | ✅ | Open homepage, follow AGENDA; /es/agenda/ and direct fetch failed while browser /agenda/ worked. Scroll and click BOTH Veure Tot buttons: upcoming dates and ongoing exhibitions expand independently. Upcoming list checked beyond Nov 8; ongoing list reached exhibitions ending in 2027. Open detail pages; some links are openings, not full exhibition runs. |
| WCA2026 CityMakers | barcelona.cat/capitalmundialarquitectura/es/programa?tipus_format=Rutas | ⚠️ | Rutas filter shows 325 results but still lazy-loaded. Got Oct 1–9 routes (CityMakers Summit, Llars Mundet, Can Batlló, Barcelona Valenta). Oct 10–18 routes still need date-filter/browser. |
| Fundació Joan Miró | fmirobcn.org/en/exhibitions/ | 🟨 | Extraction failed. Try browser automation next round. |
| Arts Santa Mònica (fav) | artssantamonica.gencat.cat | 🟨 | Extraction failed on /en and /en/activitats. Try browser automation. |
| Moog | moogbarcelona.com/en | 🟨 | Only club-hours boilerplate; agenda is JS. |
| Resident Advisor | ra.co/events/es/barcelona | ⚠️ | Plain fetch: HTTP 403 on every path. **Browser works (2026-10-16):** open `es.ra.co/events/<id>` in the browser tool, wait for the device check to pass, then read the page's JSON-LD (`MusicEvent`: start/end, price, performers) + body text (genres, full lineup). Best club/electronic/queer source. |
| DICE | dice.fm/event/<slug> | ✅ | Individual event pages carry schema.org `MusicEvent` JSON-LD (exact startDate/endDate, venue address, price). Reliable for club nights (e.g. La Terrrazza). |
| Luma | luma.com/<code> | ✅ | Event pages are fetchable (date, time, venue, price, description). Good for social/party/meetup events (e.g. Sky Sinner). |
| Instagram post | instagram.com/p/<id> | ⛔ | Cookie/login wall — `fetch_webpage` returns only the cookie consent page, no post text. User must paste caption/date/venue. |
| Time Out BCN | timeout.com/barcelona | ⚠️ | Generic listicles, no reliable per-date events. |
| barcelona.cat/en/whats-on | — | 404 | Wrong path. |
| LAUT (small electronic club, Poble-sec) | laut.es | ✅ | Homepage lists weekend lineups by date; no times/prices (those sit on RA, 403). `/agenda` is 404. |
| Heliogàbal (small-room shows, Gràcia) | heliogabal.com | ✅ | Dated concerts with times + advance/door prices. |
| beteve.cat festa-major pages | beteve.cat/agenda/festa-major-<barri>-programa/ | ✅ | Best NEIGH source: exact dates + per-day programme (pregó, correfoc, concerts, DJ nights). Also /agenda/festes-majors-barcelona-barris/ for the city map. |
| eventosfrikis.com | eventosfrikis.com/barcelona/ | ✅ | GAME: conventions by date with detail pages (venue, hours, price). |
| retroplayingbcn.es | retroplayingbcn.es | ✅ | Retro-gaming news/events (Retromaniacs). |
| La Pedrera | lapedrera.com/en/exhibitions/<slug>/ | ✅ | Exhibition pages give dates, hours, price. Listing page is less reliable. |
| nitbcn.com | nitbcn.com/en/<venue-slug> | ⚠️ | Aggregator; venue pages fetchable but incomplete (missed La Paloma's Fri/Sat club nights). |
| Barcelona Ajuntament press | ajuntament.barcelona.cat/premsa/... | ✅ | Fallback for WCA2026 programme items (e.g. Aparadors d'Arquitectura) while barcelona.cat/capitalmundialarquitectura is 418. |
| WCA2026 programme (en + es Rutas) | barcelona.cat/capitalmundialarquitectura/... | ⛔ | **HTTP 418** on every path on 2026-10-02 (was ⚠️ lazy-loaded before). Also 418: barcelona.cat/lavirreina. 403: barcelona.cat/fabraicoats. Likely bot-blocking; retry later or browser. |
| Hangar | hangar.org/en|ca/agenda/ | ⛔ | HTTP 403 (2026-10-02). |
| DICE venue pages | dice.fm/venue/<slug> | ⛔ | 403. Individual `dice.fm/event/<slug>` pages still ✅ (see Round 3). |
| Entradium (Fluid's Weird Glam) | entradium.com/en/organizers/weid-glam | ⛔ | HTTP 418 (2026-10-02). |
| Meetup (Jam!! Analog Jam Sessions) | meetup.com/es-es/jam-analog-jam-sessions-barcelona/events/ | ⚠️ | Fetchable but 0 upcoming events listed. |
| Luma city page | luma.com/barcelona | ⚠️ | Lists titles without dates — useless for a date window; individual event pages still ✅. |
| xceed.me | xceed.me/es/barcelona/events | 🟨 | JS-only; only surfaces via search snippets (e.g. ULTRAVIOLETA @ La Nau 02 Oct) — not verifiable. |
| La Bonne (fav) | labonne.org/activitats/ | ✅ | Official activities page with dated cultural programming and an archive. Include all available week events. |
| Qlist Barcelona | qlist.app/cities/Spain/Barcelona/88 | ✅ | Browser shows dated Events in Barcelona below city advice. Decline cookies, click the FIRST Load more (events, not venues), then scroll. Loaded dates through Nov 29, covering both weeks. Follow Visit website on detail pages: aggregator ranges can be shortened. |
| Halo LGBT Barcelona | halolgbt.com/es/barcelona | ✅ | City-specific queer events listing; dated listings include venue, times, and prices. |

### Favorite venues still UN-sourced (from brief)
- **Fluid** — IG `@fluidbcn`; site `fluidbcn.com` (no /agenda — 404) + linktr.ee/fluidbcn. Queer natural-wine bar, C/ Salvà 21, Poble Sec. Open Wed–Thu 20:00–01:00, Fri–Sat 20:00–03:00, Sun 18:30–00:00. Special parties (e.g. "Weird Glam") ticket via Entradium organizer `weid-glam` — but checked 2026-09-21: "Ahora mismo no hay eventos abiertos" (none open). Announce on IG only.
- **Candy Darling** — IG `@candydarlingbar`; queer bar, Gran Via 586 (nr. Universitat), open daily. Nightly drag/burlesque/live music/poetry/talks. Email candydarlingbcn@gmail.com. No dedicated events site found.
- **Ssuave** — IG `@ssuave3000` (confirmed by user); reggaeton/hip-hop/dembow/baile-funk party (roving venues).
- ~~Arts Santa Mònica~~ — SOLVED: use santamonica.cat/en (the gencat.cat mirror is the JS-only one).
> Handles now known, but NONE expose a machine-readable agenda: Fluid's Entradium has no open events; Candy Darling & Ssuave are IG-only. `fetch_webpage` can't read Instagram. To add their events, user must paste dates/flyers, or re-check Fluid's Entradium (`weid-glam`) later for open ticketed parties.
> Round 4 (2026-10-02): still nothing fetchable for Fluid (Entradium 418), Candy Darling or Ssuave (web search finds only venue reviews). Note the Round 3 JSON records an event *at* Ssuave (Tidur Lambak, 09 Oct) — it may be a fixed space, not only a roving party; confirm with user.

---

## Category coverage (this window)

| Cat | Coverage | Notes / gaps |
| --- | --- | --- |
| IND | thin | Ateneu Llibertari (SUTRAS), La Cinètika cinema, Apolo emerging showcases. Mine convoca.la + Hangar/La Escocesa/Fabra i Coats next. |
| GAL | good | MACBA (5), CCCB (Cult of Beauty). Add Tàpies/Miró/Virreina next round. |
| QUEER | ok | Lizz Chismoteka, Milkshake, CCCB "Queer mythologies" tour. Nalgas Club (Apolo) needs a date. |
| MUS | strong | Razzmatazz + Apolo + La Mercè + CCCB Tresor. Well covered. |
| MUSPROD | **none** | No modular-synth/gear/production meetups found. Needs targeted sources (synth shops, Meetup, ESMUC). |
| GAME | thin | OH! Comics Fest (02–04 Oct, user-supplied). Still need anime/gaming/nerd sources: Norma Còmics, conventions, gaming bars. |
| ARCH | good | WCA2026 program (routes, talks, Sant Pau/Mies open days) + Barcelona 2035 exhibition. October routes still to paginate. |
| FASH | very thin | Only CCCB "Dressing the Body" DHub guided tour (Amics-only). Add 080 Barcelona Fashion / DHub exhibitions. |
| TECH | ok | Round 2 (techbarcelona.com): Petit Comitech, FAIR, Tech Barcelona afterworks, Tech Up Nights Vol.21, Shift AI Europe, Growing Without Losing Your Roots. Gap closed. |
| NEIGH | good | La Mercè 2026 (city festa major, 23–27 Sep). |
| CHIC | ok | CCCB Biennial of Thought (13–18 Oct), Cult of Beauty, Sant Pau open day. |

### Round 4 coverage — Fri 02 → Sun 04 Oct (37 new; favourite venues 14 of them)
MUS 15 (Apolo 6, Razz 6, LAUT 2, Heliogàbal 1) · QUEER 3 (Churros con Chocolate/Drag Factor, Paris Is Burning @ La Cinètika, Bananas @ Safari) · IND 4 (E:\ART open studios, Homesession workshop, Konvent @ Antic Teatre, GUIXOFRÉNIA @ Ateneu Gràcia) · GAL 4 (Kiefer @ La Pedrera opens 02 Oct, MACBA Kitchen School, BETA Contemporary talk, Brossa visit + Vampir-Cuadecuc) · GAME 4 (Retromaniacs, NECROCON, VilaFrik, NIT8BIT chiptune) · NEIGH 4 (Les Corts, Sarrià, Barceloneta, Congrés) · ARCH 2 (CCCB Sert seminar, Aparadors d'Arquitectura) · MUSPROD 1 (free live-sound workshop — first ever MUSPROD hit, marginal) · TECH 0 (Tech Barcelona has nothing Fri–Sun) · FASH 0 (080 is 20–23 Oct) · CHIC 0.

---

## Events already retrieved (dedupe list — don't re-add)
See `research/researched-events.json` for full records. Titles+dates:
- La Mercè 2026 (09-23→27); Kiw & Mourad Belouadi (09-23); María Terremoto (09-24)
- Apolo: Bresh XL (09-23); Milkshake Karamelo Club (09-24); Citric Collective (09-25); Shrek Rave (09-26); Apologia x Polyglot (09-26); María Escarmiento (10-09)
- Razzmatazz: El Dirty Verano Sin Fin (09-23); Mandanga Adiós Verano (09-24); Lizz Chismoteka (09-25); BMT Mala (09-26); Nørbak+Sandrien+Sylvia (09-26); Thunder Valley Rebels (09-26); Mandanga Pika Pika (10-01); Mount Kimbie DJ (10-02); 2Spicy Club (10-02); Oney1 (10-02); Prestige Pak (10-03); Function 30 (10-03); Blood Red Shoes (10-03); Vampirina Club (10-09); Rivvaa (10-10)
- CCCB: Cult of Beauty (to 11-08); Édouard Louis & Zadie Smith (09-21); Adania Shibli (09-26); Queer mythologies tour (09-30); Sert dialogues (10-01); Dressing the Body tour (10-01); Eric Mumford Sert (10-02); Tresor club culture (10-02); Remedios Zafra (10-05); Biennial of Thought (10-13→18); European Prize Urban Public Space (to 10-15)
- MACBA: Like a Dance of Starlings; Anna Moreno; Basel Abbas & Abou-Rahme; Counter-Information; A Museum Outside the Museum
- WCA2026: Barcelona 2035 exhibition; Modern Architectures 20th-c Spain; Architecture of MACBA tour (09-22, 10-06); Sant Pau open day (09-24); Tous & Fargas lecture (09-22); Archikubik (09-22); Mies Pavilion open day (10-04)
- convoca.la: SUTRAS exhibition (to 09-24); Cinema dilluns @ La Cinètika (09-21)
- OH! Comics Fest Barcelona 2026 @ Fabra i Coats (10-02→04) [GAME, user-supplied]

**Round 2 (Sep 28–Oct 18 fill):**
- Arts Santa Mònica: Marc Vilajuana concert (09-29); FLUX SUMMA (09-29); Devour Me (09-30); Solaria (10-06); Mesurem la vida (10-06); Embodied Physis (10-07); Poesia de mars i oceans (10-08); Reinventing Care Technologies (10-13); estómago que digiere (10-13); Tea Ceremony (10-14); /ˈrej.nə/ (10-15)
- Razzmatazz: El Dirty Troglodita (09-30); The Riven (10-04)
- Tech Barcelona: Petit Comitech (09-30); FAIR Conference (10-01); Pier 01 Afterwork (10-01); Tech Up Nights Vol.21 (10-08); Shift AI Europe (10-13); Growing Without Losing Your Roots (10-14)
- WCA CityMakers routes: Gaudí (10-01); Eixample de Cerdà (10-01); Vila de Gràcia (10-02); 22@ Poblenou (10-02); Llars Mundet (10-03); Can Batlló spanning (10-02→09); Barcelona Valenta Verde (10-09)
- Museu Tàpies: Proyecto Extramuros Dora García (07-04→12-13, spanning) [via graf.cat]

**Round 3 (2026-09-24, user URL batch — ids 187–197):**
- La Mercè / BAM: Queer Falafel & MadMonKey (09-25, La Rambla del Raval); Uzi Freyja (09-25, La Rambla del Raval); Cristina Len (09-26, Antiga Fàbrica Estrella Damm); La Valentina (09-26, Moll de la Fusta); Sandra Monfort (09-26, Plaça de Catalunya)
- La Mercè / other: Open-air Cinema 'La amiga de mi amiga' (09-24, Filmoteca) [QUEER]; Guided tour MACBA from the sky (09-24) [ARCH]; La Mercè Procession + Rolling Lantern Show (09-24, Pl. Catalunya) [NEIGH]; Drone display 'El fil vermell' BCN–Shanghai (09-24, Barceloneta) [CHIC]
- Clubs/parties: NEO Open Air Takeover @ La Terrrazza (09-24, via dice.fm); Tall People Night @ Sky Sinner (10-02, via luma.com)
- **Could NOT fetch (blocked):** ra.co/events/2513739, ra.co/events/2499616 (403); instagram.com/p/DdmKy7HDgNe, instagram.com/p/DdmAFmiM2yX (login wall). Awaiting user-pasted details.

**Round 3b (2026-09-24, user-pasted details for blocked URLs — ids 198–200):**
- La Paloma pres. Moltes Mercès: Me Siento Extraña x Planet Venus (09-25, La Paloma, Calle Tigre 27 Raval) [MUS/electronic] — was ra.co/events/2499616 (RA 403, user pasted).
- La Mercè Festa a la Platja del Fòrum pres. Hassler aka Coyu [FREE] (09-24, Sunseabar Beach Club, Platja del Fòrum) [MUS/electronic] — was ra.co/events/2513739 (RA 403, user pasted).
- Latineo end-of-summer @ La Caseta de Garraf (09-26, 16:00–22:00) [MUS/latin] — was instagram.com/p/DdmAFmiM2yX (login wall, user pasted). Lineup: Verushka Sirit, Acid Nena, Albert Santana, Lil Fe Miranda + closing salsa set.
- **Still pending:** instagram.com/p/DdmKy7HDgNe (login wall). New venues to remember: La Paloma (Calle Tigre 27, Raval — RA club/207515), Sunseabar Beach Club (Platja del Fòrum — RA club/289040), La Caseta de Garraf (beach chiringuito, Garraf).

**Round 4 (2026-10-02, Fri 02 → Sun 04 Oct; ids assigned on insert — see `insert-weekend.mjs` output):**
- Apolo: Sara Hebe (10-02, La [2]); Nitsa: Pegassi + Pau Grima (10-02); Astin: Ignez + Shed live + DJ Fra (10-02); Apologia x Celosia (10-03, La Cinc, free); Astin: SOUNDIT Club — Kyle Hall + Steven Julien + Pau Roca (10-03); Nitsa: Anetha + Drazzit (10-03); Churros con Chocolate: Drag Factor with Arrietty (10-04) [QUEER]
- Razzmatazz: La Cangri (10-02); AUX1 3rd Anniversary (10-02); Hxllywxxd666 + Downites + DJ2D2 (10-02); Selectors x Disturbia: Decka + Mystral (10-03); Ramsexxx + Buffalo Negra (10-03); Naguiyami + D'Riddim (10-03)
- CCCB: Seminar Josep Lluís Sert (10-02 10:00) [ARCH]
- MACBA: The Kitchen School with IDRA & Francesc Ruiz (10-02)
- La Pedrera: The Secret Life of Plants — Anselm Kiefer (10-02 → 2027-01-24, €16)
- graf.cat: Tallers Oberts @ E:\ART (10-02); Homesession × Albert Gironès @ Biblioteca Montserrat Abelló (10-02); Zac Craig artist talk @ BETA Contemporary (10-03); Brossa guided visit + Vampir-Cuadecuc screening (10-03, €5); Konvent 11th ed. @ Antic Teatre — Erik Forsberg Subterrània (10-01 → 10-04)
- convoca.la: GUIXOFRÉNIA exhibition @ Ateneu Llibertari de Gràcia (10-01 → 10-23); Cinema divendres: Paris Is Burning @ La Cinètika (10-02) [QUEER]; NIT8BIT chiptune @ Roots Audiophile Cafe (10-02) [GAME]; Taller bàsic de sonorització @ Casal el Noi Baliarda (10-02, free) [MUSPROD]
- Heliogàbal: Azulceleste + M Train (10-02). LAUT: BOOTLEG Delta Funktionen + Radial (10-02); Samira + Spacer (10-03)
- Bananas @ Safari Disco Club (10-02) [QUEER]
- GAME: Retromaniacs Arcandreu 2026 @ Espai Josep Bota, Fabra i Coats (10-03 → 10-04, free); NECROCON 2026 @ CC Sant Josep, L'Hospitalet (10-02 → 10-04, free); Festival VilaFrik @ Cúbic, Viladecans (10-02 → 10-04)
- NEIGH: Festa Major de les Corts (10-02 → 10-12); Festa Major de Sarrià (10-02 → 10-12); Festa Major de la Barceloneta (09-25 → 10-05, real start kept); Festa Major del Congrés (10-03 → 10-11)
- ARCH: Aparadors d'Arquitectura (10-03 → 10-10, ~100 shop windows)
- **Already in DB, not re-added:** Eric Mumford, Tresor (CCCB); Mount Kimbie, 2Spicy, Oney1, Prestige Pak, Function 30, Blood Red Shoes, The Riven (Razz); OH! Comics Fest; Mies Pavilion open day; CityMakers routes; Llars Mundet tour.
- **User-supplied 2026-10-16:** Latineo: Manuka Honey + Kinara @ Sala Upload (10-16, 23:59–06:00, €22.75) [MUS/latin, status interesting] — id 303, from ra.co/events/2551363 via browser.
- **User-supplied 2026-10-18:** Queer Spam Poetry, 3rd edition × Barcelona Queer Film Festival @ Cinema Maldà (10-23, 20:30, €6.15 online / €7 door) [QUEER] — id 304, from instagram.com/p/DeZD1K7jczs via browser (caption readable from the page's `og:description` meta, no login needed). Added week 10-19..10-25 (position 8) so it's visible.

## Checked but SKIPPED as uninteresting (ignore in future rounds)
Reason in brackets. Mostly big-room/mainstream per user's "skip" bias.
- Razzmatazz: Haken/Ihlo (prog metal); Xandria (symph metal); Transvision Vamp (mainstream); Only The Poets (pop-rock); Fat Freddy's Drop (sold-out, big); The Damned (legacy punk, big); Luke Winslow-King (roots); Enzocerobulto; Valeria Lynch (mainstream); La K'onga (cuarteto); Shé (mainstream); Íñigo Quintero (mainstream pop); La Kermesse Redonda; Hillbilly Moon Explosion (rockabilly); The Riven; Sr Blanco (canceled); Avern+Ósserp (canceled)
- Apolo: Luis R Conriquez (regional Mexican, mainstream); Luca Bizzarri (Italian comedy)
- Apolo (R4): Please U2 (tribute act); Los Yakis (viral mainstream, €35–90); Tabanka Djaz (cancelled)
- Razzmatazz (R4): Sr Blanco (cancelled); Kermesse Redonda / Shé / Íñigo Quintero already on this list
- Input High Fidelity Dance Club (R4): SHDW (10-02), Joyhauser (10-03) — big-room techno
- CCCB (R4): Family workshop Macarena Recuerda; Xcèntric "Everything that Dances" (kids)
- graf.cat (R4): Bòlit Girona, La Panera Lleida items — too far (long trip). *Note: art.santcugat and M|A|C Mataró were also skipped in R4 as "outside Barcelona"; since 2026-10-15 nearby towns are in scope (brief §1), so re-check them.*
- convoca.la (R4): vegan lunches/dinners, bike self-repair workshop (not cultural)
- **Found but NOT verifiable, left out (R4):** La Paloma "meets Toy Tonics" (Stump Valley, ALOT, Sam Ruffillo, Gee Lane — 10-02, only via search snippet/RA 403; Hot Chip DJ set "03 Oct" turned out to be 2025); Glove Party w/ Zonzo (10-03); ULTRAVIOLETA @ La Nau (10-02 21:00, xceed JS-only). Re-check via dice.fm/event/<slug> if a slug turns up.
- convoca.la: housing assemblies, vegan lunches, language classes, circus classes, data-center protest (not cultural events)
- CCCB: Institut d'Humanitats lecture series (El segle XVIII, Emily Dickinson, Foucault, etc. — recurring academic courses); family/kids Xcèntric cinema; Amics-only members events (except noted)

## Out-of-window but noted for later
- CCCB: The Atomic Age (from 26 Nov); Josep Lluís Sert season. Bivac 2026 (29 Oct) and World Press Photo (6 Nov–13 Dec) were added to the target weeks in Round 5.
- Nearby queer festivals: Endimaris Sitges (19–29 Nov) and Barcelona Queer Film Festival (23–29 Nov) [Halo LGBT; verify official programmes next round].
- Swab Barcelona 2026 art fair: 8–10 Oct, Palau Victòria Eugènia (swab.barcelona) [GAL/CHIC — week of 10-05]
- PopAir Barcelona (queer party) 9 Oct; Barcelona Queer Market, Eixample 10 Oct [QUEER — week of 10-05]
- 080 Barcelona Fashion, 38th ed.: 20–23 Oct, Marina Vela–Port Vell; PLEC festival 21–22 Oct; free Open Area [FASH — week of 10-19]
- 48h Open House Barcelona: 24–25 Oct [ARCH]
- Serielizados Fest (21–25 Oct), 080 Barcelona Fashion (20–23 Oct), and 48h Open House (24–25 Oct) had ended before this pass.

## TODO next round
0. Round 5 upload is complete for Oct 26–Nov 8 (see receipt below). The older Round 4 blocked import was not retried; do not bulk-upload historical JSON records as part of a current-week pass.
1. Razzmatazz, GRAF, Santa Mònica and Qlist retries are done (Round 5c). Recheck the specific source conflicts below, rather than treating these agendas as blocked.
2. Recheck nearby-town galleries (art.santcugat and M|A|C Mataró) when graf.cat is available.
3. Continue the source gap work for Fluid, Candy Darling and Ssuave; their schedules remain Instagram-only or otherwise unavailable.
4. Continue MUSPROD and GAME discovery beyond the thin coverage in earlier rounds.
5. Verify the official programmes for Endimaris Sitges (19–29 Nov) and Barcelona Queer Film Festival (23–29 Nov) before the next target-week import.

## Round 5 — retrieved event titles (dedupe list)
- 2026-10-26: Tu Peluca Me Suena – Late Show
- 2026-10-28: Photoscriptures
- 2026-10-29: Seminar with Paco Gómez and Laura C. Vela; Bivac 2026; I Festival de Cinema LGTBIAQ+ Llatinoamericà Diversivas (29–31 Oct)
- 2026-10-31: Transplantades 2: què cogombres li passa a la meva planta
- 2026-11-01: A beam of light
- 2026-11-02: Seminar with Bonnie Honig; Bonnie Honig: Laughing in the Face of Disaster
- 2026-11-03: Beirut: Cities and The Myth of Resilience
- 2026-11-05: Aurèlia Muñoz. Beings (runs through 2 May 2027)
- 2026-11-06: World Press Photo 2026 (runs through 13 Dec); A face made out of pixels; Radial #3: Andrea El Ameri, Panzetti/Ticconi and Camilo Mejía
- 2026-11-07: Walking, Writing; Body, Algorithm, Image; Desire, dream, success, expense
- **Checked but not added:** Kassava Urban Club and Popair dates were stale on their detail pages. Other recurring Arena listings (ICÓNICAS, Glow Fluor Night, Halloween) were omitted as repetitive/commercial; Tu Peluca was kept as the current dated late show. CCCB's Amics-only, family sessions and recurring academic-course listings were not added.
- **Existing spanning events retained, not duplicated:** The Cult of Beauty; Anna Moreno. The Third Twist; Basel Abbas & Ruanne Abou-Rahme: Prisoners of Love; Counter-Information; A Museum Outside the Museum; Barcelona 2035; Proyecto Extramuros — Dora García; The Secret Life of Plants: Anselm Kiefer in the Grothe Collection.
- **Database:** unchanged. Review the JSON records before any insert.

### Round 5 source outcomes
- **CCCB:** ✅ Calendar and event detail pages covered the target dates; prices were recorded where published and left Unknown otherwise.
- **MACBA:** ✅ Official page verified the dates for Aurèlia Muñoz. Beings (5 Nov 2026–2 May 2027).
- **Halo LGBT:** ⚠️ Useful for dated queer events, but recurring-event detail URLs can point to past editions. Tu Peluca Me Suena, Diversivas and Transplantades were directly checked; stale Kassava and Popair records were excluded.
- **Apolo:** ⛔ Browser navigation failed and the text fetch returned only the cookie notice.
- **Razzmatazz:** ⚠️ Listing rendered dates/times/prices but hid most event titles in extracted text; no unidentifiable entries were added.
- **Santa Mònica / graf.cat:** ⛔ DNS/TLS and transport failures blocked this round's agenda checks.
- **Qlist:** ⚠️ Page returned general city advice, not a dated event feed. **La Bonne:** ✅ no target-week event was visible. **bcn.convoca.la:** ✅ visible in-window listings were not a fit for the cultural brief.
- **Festival sweep:** Sitges Film Festival was over before these weeks; Endimaris Sitges (19–29 Nov) and Barcelona Queer Film Festival (23–29 Nov) are saved for later verification.

### Round 5b — Apolo retry
- **Sala Apolo schedule:** ✅ Browser automation worked after accepting cookies. Scrolling the schedule loaded additional dates; the calendar had to be paged to November first. Official schedule showed target-week listings through 8 Nov.
- **Detail pages checked:** Cindy Cats; b1n0; both Milkshake dates; El Dúplex (weekly Thu); Tussiwarriors; Nitsa Miss Bashful; Astin Cinthie / Paula Tape / Sama Yax; Apologia x DNBabes; Astin Me Siento Extraña; Halloween Bresh XL; MIRA Week VJam and MIRA.exe; Gurriers; Guarres!; Mouse on Mars & Lee “Scratch” Perry; Camellos; Astin horsegiirL; Haus of Beat; Vincen García; Repion; Black Pony; Bresh Club; Santero y Los Muchachos.
- **Added:** 25 date-specific records to `researched-events.json`, covering 10-26..11-08. Exact times and ticket prices were used where the agenda/detail pages published them; otherwise cost is Unknown.
- **Checked but omitted:** cancelled Aleks Syntek; sold-out Dorian and Nitsa: Oscar Mulero; other large/conventional headline shows (Sananda Maitreya, Ibrahim Maalouf, Digitalism, Farru / Pitingo & guests, Pendragon) were excluded under the brief's discovery/smaller-show bias. The 25 included records are date-specific, non-cancelled and not marked sold out.
- **Database:** unchanged; records remain staged for user review.

### Round 5c — other failed-source retries

- **Window:** 26 Oct–8 Nov 2026, including events already underway. Added **81** records, bringing the JSON from 158 to **239**. These are curated general-source discoveries plus favorite-venue coverage; this is not an assertion that every GRAF or Qlist listing was imported.
- **Razzmatazz — recovered:** initial www agenda and homepage navigations failed; opening `https://salarazzmatazz.com/en/agenda/` succeeded and redirected to www. Rejected cookies, scrolled to the bottom and clicked **Load more**. The initial batch stopped Nov 6; expanded agenda reached Nov 19, including every date through Nov 8. Opened individual concert and club pages. Saved 37 records, retaining sold-out shows with clear notices instead of silently excluding them. Shared-ticket rooms are represented by one event with room programmes in its description.
  - **37 records:** Los Palmeras; Finojet/Tom River; Nanpa Básico; Dublon; El Dirty Pre-Halloween; No Te Va Gustar (both Oct 29 and 30); Ruel; Glossip; Mandanga del Terror; A.CHAL; both Razzlloween nights; ICONIQA/Niohuru X; Calva Louise; Mártin Sánchez; Fury; Bliss; The Browning; Poison Ruïn; ElGrandeToto; Cinema Stereo; Kid Francescoli; Seattle Supersonics; El Dirty Pijama Party; MSG/Robin McAuley; El Diablo de Shanghai; Mandanga Pika Pika; Partiendo La Pana; Romanthica/Lex Lüger; Ginestà; Grunge Is Not Dead; the Nov 6 RazzClub/Fuego bill; the Nov 7 RazzClub/Human bill; Las Pastillas del Abuelo; Chameleons; Palo Domado.
  - **Cancelled:** Feeble Little Horse, Nov 5 — verified on detail page, not added.
  - **Relocation resolved:** Master Boot Record/Fulci/Arottenbit, Nov 7. Razzmatazz says Change of venue; followed promoter Madness Live, searched the artist and opened its ticket page. Correct venue is **Wolf, Almogàvers 88**, doors 18:00, sets 18:45/19:45/21:15. Added as a separate moved-show discovery, not as a Razzmatazz event.
  - **Misleading URL:** `/08-11-2026-la-h-no-murio/` actually displays **Nov 12**; excluded from this window.
  - **Time conflict:** Kid Francescoli detail says start 19:30 but doors 20:30; time left null with explicit warning. The Browning has no published start time. After-midnight club openings use the actual next calendar date, retaining the venue's billed night in descriptions.
- **Santa Mònica — recovered:** opened working Catalan homepage and followed Agenda. Read/scrolled October, then selected **Novembre AND 2026**; month-only selection warns that year is missing and does not refresh results. Scrolled November to its end (Nov 26), then opened all six in-window official detail pages. Added 7 records including the distinct exhibition opening from GRAF.
  - **7 records:** Boom Crash Candy Crush (Oct 28–Jan 31) and opening (Oct 28, 19:00–20:30); Shona Illingworth (Oct 29); Luz ígnea (Nov 3); Interrupcions (Nov 4); Veus Lliures and Tatiana Bazzichelli (Nov 5).
  - **Primary-source discrepancies:** Luz ígnea ends 20:10 on the venue detail, not GRAF's 20:15; Veus Lliures ends 20:15, not GRAF's 20:00. Used venue details. Both Veus Lliures and Bazzichelli are published for Sala Bar at 19:00 Nov 5; retained both, flagged the clash rather than inventing a resolution.
- **GRAF — recovered:** `/es/agenda/` and web fetch failed, but homepage → `/agenda/` worked in the browser. Scrolled, expanded **Veure Tot** under upcoming dates and checked the chronological list through Nov 8 into Nov 9 onward. Independently expanded the second **Veure Tot** under ongoing exhibitions, scrolled to the end and reached exhibitions ending in 2027. Opened selected detail pages, preserving full runs and distinguishing openings from exhibitions.
  - **26 records beyond Santa Mònica:** Sâlmon; Panoràmic; Llet tallada; Kintos opening; Secrets de fabricació opening; Mai Bach-Ngoc Nguyen/Unknown Name; Ikram Bouloum; Art a la pàgina; Pol Guasch; Auri Alós; ArtsLibris; Jay Tan opening; Anna Dot/Libacions; apolo pablo/AnarCarCasa; foXXY boXXY; Albert Gironès fanzine workshop; IMMENSIVA; damoridemort/Xenia; Deep Forest opening; La Dolce Vista opening; Carlos Casas opening; Besòs performative walk; Overflow; Anima Mundi; Hacerse rala; Clin.
  - **Dedupes:** Homesession and ARTefACTe list the same Mai Bach-Ngoc Nguyen performance; added once. Photoscriptures and its seminar were already present. Santa Mònica events corroborated across both sources, not duplicated.
  - **Selection:** nearby L'Hospitalet included. Distant Girona/Tarragona/Lleida listings and family-only activities not selected. Other visible gallery/recurring listings were not all selected; the source is usable, not empty.
  - **IMMENSIVA:** festival Nov 4–13; exhibition sessions Nov 5–9 at 16:00/18:00/20:00, opening Nov 4 at 18:30; advance reservation required. Do not describe all 13 projects as on view in November: eight are in November and five belong to February 2027.
- **Qlist — recovered:** city introduction was not the whole page. Declined cookies, expanded the first **Load more** in Events in Barcelona and scrolled; dated cards reached **Nov 29**. Opened ten event pages plus ICONIQA, followed **Visit website** links and verified primary pages where accessible.
  - **10 records:** feminist/queer tango workshop; Manual para follarse a un macho con vagina; Freedom Otoño; POPair Halloween; HALAL; Festa del Fantasma Lesbià; YASS Halloween; TAN QUEER; Queer Game & Party Night; Queer Me Out.
  - **Corrections from linked sources:** Freedom runs **Oct 30–Nov 1** (not Oct 30–31); Manual's full run is **Oct 21–Nov 1**, Wed–Sun 20:00 plus Sunday 12:30 shows. POPair's official current ticket page now confirms Oct 30–31, unlike the stale Halo link in Round 5; its header says 23:55 while terms say 00:30, so opening time is null and explicitly flagged. HALAL's festival page confirms Oct 31, 21:30, 120 minutes, free. BIG confirms Nov 7, 22:00–23:00 for Queer Me Out.
  - **Limits:** Queer Game's Gayout primary link returned 403; Qlist verifies date and meeting point but not time/price. No speculative weekly recurrences were generated. ICONIQA is counted under Razzmatazz, not twice. Diversivas, Transplantades and Tu Peluca were already present. Support-group meetings and repetitive venue listings not selected.
- **Related data correction:** fixed Nov 5 El Dúplex's source link, which incorrectly reused the Oct 29 URL.
- **Validation:** parsed JSON; all required fields present; no duplicate normalized name/start pairs; valid date ranges, HH:MM times, categories, music-only genres and HTTP(S) links; all additions overlap the target weeks; whitespace check passed. No Supabase writes or commits.

### Round 5 — approved database upload receipt

- **Approval:** user requested "ok upload to database" on 2026-10-26.
- **Destination:** configured Bootsing Supabase project, account scoped using `DEFAULT_USER_ID`; no other account touched.
- **Selection:** only JSON events overlapping **2026-10-26–2026-11-08**, not all 239 historical records. 131 candidates, **125 inserted**, six existing normalized name/start matches skipped.
- **Existing matches preserved:** Counter-Information; A Museum Outside the Museum; Barcelona 2035; Proyecto Extramuros — Dora García; The Secret Life of Plants; Festival Sâlmon. Sâlmon's existing `interesting` status retained.
- **Replacement:** no existing events started in either target week, so no deletion was needed. All **265 pre-existing rows** were compared after upload and remained unchanged, including saved statuses. Account now has **390 events**.
- **Calendar metadata:** appended Oct 26–Nov 1 and Nov 2–8 at positions 9 and 10; existing weeks preserved.
- **Persistence verified:** re-read every inserted event and compared all mapped fields; verified each researched candidate is present exactly once by normalized name/start, and both calendar weeks exist. Independent database query confirms **72 events visible Oct 26–Nov 1** and **71 visible Nov 2–8**, counting spanning events in each applicable week.
- **Remaining research caveats:** source conflicts and incomplete Apolo favorite-venue coverage noted above are unchanged; upload did not invent or re-research missing data.

### Tech setup — 2026-10-26 (no event research)

- Added **Tech** as the fourth top-level calendar group, blue `#2563EB`.
  Existing `TECH` events now belong to Tech instead of Culture; no event rows were changed.
- Updated the brief, shared agent taxonomy, seed preferences and live Configuration preference:
  include in-person Barcelona tech congresses, conferences, talks, workshops, developer meetups,
  community gatherings, hackathons and startup/software events. Relevant large tech congresses
  are eligible; exclude online-only sessions, webinars, job listings, grants and deadlines.
- Applied `20261026183612_add_tech_group` to the live database, preserving other metadata and
  preference items. Event count remains **390**, including **17 existing TECH events**.
- Explore filters now toggle independently and combine with OR. All selects/deselects every
  group; none selected shows no events. Grid, list and ongoing counts share these rules.
- **No events researched, inserted, deleted or retagged in this setup task.**

### Round 6 — Tech-only research and upload, 2026-10-26

- **Scope override:** user's current request is **Oct 26–Nov 1 and Nov 2–8 only**, Tech only,
  **append**, not the brief's default four-week replacement. Other categories and saved statuses untouched.
- **Discovery completeness:** Tech Barcelona agenda opened in browser, rejected cookies and
  scrolled incrementally through target dates to later events in February/May 2027.
  Load more was already disabled with `done`; attempted click confirmed no further page.
  An Open Room agenda scrolled in 14 increments, then to its footer: scrollY 13299,
  document height 13715, viewport 416, 59 event links; listings included Nov 9–13 beyond scope.
  A repeated footer-scroll check stalled in the browser tool; no claim of an exhaustive
  citywide search. Canòdrom's Open Tech Week detail was checked; its browser scroll also
  stalled, so the umbrella listing alone was not treated as complete or inserted as another event.
- **Verification:** opened individual discovery listings and original Luma, Meetup, Eventbrite,
  organiser and congress pages. Read structured calendar data as well as full descriptions,
  programmes, ticket prices and registration status. Original sources won over aggregator defaults.
  MozFest's JavaScript checkout was opened in browser to verify actual badge prices.
- **New events / dedupe list (all `TECH`, full records in JSON):**
  - **Oct 26–27:** Open Technology Research Symposium.
  - **Oct 27–28:** Vaadin Create.
  - **Oct 27:** W3PN x MozFest; Superhero Battler Arena Hackathon; Mozilla Barcelona Meetup;
    ReactJS/Lodgify; DevOpsDays BCN Meetup.
  - **Oct 28–30:** Mozilla Festival; Decidim Fest.
  - **Oct 28:** Ethereum @ MozFest; Product & Tech: Betting the Company; Building AI in Europe.
  - **Oct 29:** FutureTravel Summit; HR/AI roundtable; Tech Spirit BIVA (Sant Cugat);
    Snowflake Cortex Code lab; ProductTank at MANGO; TechBio at Cosymbio Labs.
  - **Oct 30:** BSides Barcelona.
  - **Nov 2:** Urban Mobility Challenges symposium; Lighthouse Innovation Day; MobiNexus.
  - **Nov 3–5:** Smart City Expo; Barcelona Deep Tech Summit; Tomorrow.Mobility;
    Tomorrow.Blue Economy; Barcelona Cybersecurity Congress.
  - **Nov 3–4:** Digital Health Conference.
  - **Nov 3:** Cloud Native Sustainability Month; 22@Afterwork.
  - **Nov 4:** Data Products & Data Security; Women in Tech at Monzo.
  - **Nov 5:** Codeway x Google Growth Meetup; TechFems AI hiring talk; UX Hub/SITA ecosystem design.
  - **Nov 6:** WomanLiderTIC. **Nov 6–8:** PyConES. **Nov 7:** Claude & Coffee.
- **Existing in-window Tech events preserved, not reinserted:** Shona Illingworth; MIRA x
  Syncra VJam; MIRA.exe; Tatiana Bazzichelli; Body, Algorithm, Image; IMMENSIVA Festival.
- **Important primary-source corrections / restrictions:**
  - Codeway actual event **Nov 5, 18:00**, not Tech Barcelona's Oct 27. Applications close Oct 30.
  - Le Wagon/WTM **Nov 4, 18:00–20:30, free**, not discovery listing Nov 5 / €10.
  - Snowflake official calendar and Meetup both confirm **Oct 29, 18:00–20:00 CET**;
    descriptions retain stale Oct 8 text. Official Snowflake calendar shows 17:00–19:00 UTC.
  - W3PN updated agenda **16:00–21:00**, header ends 20:00. Mozilla meetup agenda ends
    20:00, header 21:00. React doors 18:00, agenda ends 20:45. DevOps agenda ends 21:00,
    header 20:30. Preserve the conflict notes rather than inventing agreement.
  - Eventbrite confirms BSides **09:00–18:00**, WomanLiderTIC **09:30–19:00**, urban
    mobility symposium **09:00–14:00**, MobiNexus **14:30–17:30**, FutureTravel **09:15–18:00**.
  - Mozilla meetup full/waitlist; TechBio and HR roundtable registration closed.
    TechBio and Claude & Coffee keep private street addresses private. Monzo prioritises
    women, welcomes allies and requires ID. Several other office events also require ID.
  - PyConES programme starts Friday workshops at **16:00** while generic ticket timing differs;
    stored programme time and noted discrepancy. Decidim page has stale 2025 help text:
    use the actual 2026 introduction/programme.
  - Congress passes have different entitlements; co-location is not universal access.
    Deep Tech advertises free registration including Smart City Expo. Cybersecurity Expo+
    code `R4SMYDVA` is advertised by Tech Barcelona, not guaranteed redeemed/available.
- **Skipped:** online TaleS/preincubation programmes; Web Summit Lisbon and Porto conference
  (outside geography); application deadlines; recruitment-only job fair and job-search session;
  generic marketing breakfast (weak tech fit). CyberSec's Nov 3 congress session is covered
  by the parent congress rather than duplicated as another event.
- **Out of window:** Gartner IT Symposium Nov 9–12; STEM Women Congress Nov 10;
  DevOpsDays Barcelona Nov 13–14; Bcombinator AI Day and HackIAmm Nov 26;
  Tech Spirit Barcelona Dec 2. Not uploaded.
- **Upload receipt:** 38 new candidates validated with the app's `newEventInputSchema`;
  no name/start or source/start duplicates against the configured account. Inserted **38**
  (IDs **430–467**), skipped **0**, deleted/updated **0**. Existing calendar weeks already
  present; no metadata changes needed. Re-read and compared every inserted field and all
  **390 pre-existing rows**, including statuses. Live total **428**, **55 TECH** overall.
  Target weeks now show **20 / 24 TECH** and **91 / 90 events across all categories**.

### Round 6b — MIRA correction and explicit creative-arts interest

- **User clarification:** creative arts in general, especially design and digital art/design.
  Expanded the art preference in the manual brief, seed and live Configuration; added the
  existing major-cultural-festivals interest to live/seed preferences where it was missing.
  Shared chat/research taxonomy now covers audiovisual/generative art, immersive installations,
  interaction design, creative coding and art/technology crossovers. No new category needed.
- **Diagnosis:** MIRA already qualified under the manual brief's art, electronic music and
  major-cultural-festival interests. Its omission was a research gap, not a justified exclusion.
  MIRA Week VJam and MIRA.exe were present but did not substitute for the main edition.
  Research instructions now require following side-event references to the main festival.
- **Verified official sources:** homepage, `/about/`, `/horarios/`, `/tickets/`, and the
  September 22 digital-art programme announcement. Dismissed browser consent and scrolled
  homepage and tickets to footer. Timetable has Friday 6 / Saturday 7 tabs and a digital-art
  area open **17:30–05:30** both nights. Public day tickets **€63 + fees**, pass **€117 + fees**;
  paired-ticket promotions available. Installations and AV performances include work by
  Pinar Yoldas, Andreas Lutz, Sarabiotic, Onionlab and Nosaj Thing x Daito Manabe.
- **Inserted:** **MIRA Digital Arts Festival 2026**, `GAL` (arts-led festival, Culture filter),
  Fira Montjuïc. Billed **Nov 6–7**, stored **Nov 6 17:30 → Nov 8 05:30** to reflect
  the final overnight session; real dates explained in description. Existing MIRA Week
  activities retained separately. Do not duplicate the main festival under TECH or MUS.
- **Receipt:** event **468** inserted; all **428** previous rows and statuses verified unchanged.
  Live total **429**; research JSON **278** records. Live preferences reread and verified,
  preserving unrelated items/sections and intro. Prompt regression suite: **11 tests passed**.

### Round 7 — November 2–15 research and upload, 2026-11-05

- **Scope:** current week Nov 2–8 and following week Nov 9–15. Appended, never replaced.
  The first pass inserted 34 researched events (six current-week and 28 next-week); the
  Befaco Eurorack DIY workshop at Hangar was then verified at 10:00–19:00 on Nov 15 and
  inserted as event **504**.
- **Apolo completion:** the previous browser pass had not captured its whole November agenda.
  Correctly nested `filter[date]` requests to `/en/load-events` returned dated results for
  Nov 2–15; opened individual detail pages for the full listing, doors, prices, lineups and
  ticket status. Added 18 additional records: one current-week Nitsa night and 17 next-week
  events, including NAPA, Bresh Club, Michelle David and The True-tones (moved to Jamboree),
  Jayahadadream + Barna Grime, Robert Finley, Milkshake's El Desliz, El Dúplex, Arlo Parks,
  Benny Sings, Yesteban, Apologia x A·BUNDAH, Quim Mandado, Fulminacci, the Nitsa/Astin
  club programmes, and Churros con Chocolate's 15th anniversary. The Nov 13 Nitsa and Astin
  events have different tickets and remain separate; the Nov 14 Nitsa/Astin listings share
  one DICE ticket and are grouped. The Churros/Antichurros room listings also share one
  ticket and are grouped. The Michelle
  David concert was retained as a Barcelona event at Jamboree after Apolo's official
  relocation notice; its new schedule is TBC.
- **Other source outcomes:** CCCB, Arts Santa Mònica, Razzmatazz, Halo, La Bonne, GRAF,
  Convoca, Tech Barcelona, An Open Room and Befaco were checked for the target dates.
  Canceled/postponed or stale Halo/venue listings were excluded. Apolo's moved Michelle
  David show is not counted as an Apolo-room event. Apolo's page marks it moved to Jamboree,
  refunds the old tickets and says new tickets are available; the event's time remains TBC.
  Apolo event pages show Yesteban on Nov 13 even though its slug contains `20261103`.
- **Coverage limits:** Apolo's public agenda confirms its dated listings but is not a
  full-city listing; the Apolo source is verified through Nov 15. GRAF had a transport
  failure this round. The documented Instagram-only or incomplete sources remain Fluid,
  Candy Darling, Ssuave, Qlist and other citywide feeds noted above; no absence is inferred
  from those sources.
- **Receipt:** 53 additions for the round: seven with starts Nov 2–8 and 46 with starts
  Nov 9–15 (including the Befaco workshop and 18 Apolo-related events). Start-date counts
  are **87 / 47**; the account total is **482**, and the JSON has **332** records. All
  existing events and statuses were preserved.

### Round 8 — November 21–29 research and upload, 2026-11-21

- **Scope:** user asked for "today, tomorrow and next week" on Sat Nov 21: window **Nov 21–29** (tail of week Nov 16–22 plus week Nov 23–29). **Append/dedupe**, not replace (replace would have wiped the week's earlier rows). Weeks past Nov 8 are synthetic in the app (`src/lib/weeks.ts`), so no `weeks` metadata change was needed.
- **Method:** five parallel agents by source group (favourite venues; arts/indie incl. GRAF + convoca; queer; tech/musprod/games; music + festival sweep + NEIGH/ARCH/FASH). Merged, validated against the event schema, deduped against the DB (name+start, link+start) and fuzzily across agents; 11 cross-agent duplicates resolved in favour of primary-source pages.
- **Cap:** non-favourite candidates were 48 (Nov 21–22) and 93 (Nov 23–29). Trimmed Nov 23–29 to 50 per the brief; favourite-venue events (Apolo, Razzmatazz, CCCB, Santa Mònica, La Bonne, Fluid, Candy Darling) are exempt.
- **Receipt:** inserted **163** (ids **523–685**), skipped 0, deleted/updated 0. Account total **644**. Visible events: Nov 16–22 **70**, Nov 23–29 **133**; Nov 21 **58**, Nov 22 **47**. JSON now **495** records.
- **Source updates:**
  - Apolo: `filter[date]` alone returned HTTP 500 this time; paging `/en/load-events` with `token`/`offset` worked (Nov 21–Dec 2).
  - Santa Mònica: page data feed `agenda.json?month=11&year=2026` gives the whole month.
  - Fluid: dated flyer cards on fluidbcn.com homepage carousel + IG captions (⚠️ last card Nov 27). Candy Darling: monthly calendar image on IG (⚠️). Ssuave: nothing dated since Oct 22.
  - Hangar: now ✅ in browser (was 403). DHub: use dissenyhub.barcelona (dhub-bcn.cat dead). Museu Tàpies closed for renovation since Oct 13.
  - RA: `es.ra.co/graphql` via browser lists the Barcelona area. Jamboree marks everything "Sold out" (ignore). WCA2026 date filter doesn't apply: scroll all ~1,368 cards and filter by date.
  - Halo: Popair "27 Nov" and Kassava links stale (POPair actually Dec 4). Sant Andreu festa-major page on beteve still shows 2025.
  - ⛔ this round: NauEstruch, M|A|C Mataró, art.santcugat, Phonica, Tecla Sala, Norma Còmics, Palo Alto Market, La Paloma/Meteoro/Sidecar own sites (RA instead).
- **Festival corrections:** Endimaris Sitges runs **Nov 15–28** (not 19–29). Barcelona Queer Film Festival screenings run **Nov 27–29** at Cine Maldà; Queer Market Nov 26 and presentation Nov 24. HackIAmm runs Nov 26–28. Fira de Santa Llúcia: Nov 27–Dec 23.
- **Retrieved (dedupe list):** 09-17 Premis Enjoia't 2026; 10-08 Escena Tardor 2026 – Barcelona Districte Cultural; 10-09 Charlotte Perriand. Free to Rethink the World; 10-15 Tú pones el cuerpo. Yo pongo la piel: arquitectura y diseño gráfico; 10-23 An Unlikely Shadow — TAC! 2026 Urban Architecture Festival pavilion; 10-29 André Ricard. Disseny en ús; 10-31 An American Story — Marion Scemama & David Wojnarowicz; 11-04 Asunción Bastida. Barcelona i l'alta costura; 11-05 Humanizer – Artificial Cognition (Panoràmic); 11-06 Viaje al centro de la tierra — Carlos Casas; 11-09 Los Hijos de Sodoma — Daniel Gasol; 11-10 Loop Festival 2026; 11-10 Natasha Tontey — Macho Mystic Meltdown; Chapter 2: Monster; She Wrote (Loop); 11-10 Tarantism — Joachim Koester (Loop); 11-12 Festa Major de la Sagrera; 11-12 Pabellón-Laberinto: Ciro Najle y Josep Ferrando; 11-14 LED LIGHT — Victor Ruiz Colomer (Espai 13); 11-14 30 Years of Normal Music — Gràcia Territori Sonor (1996–2026); 11-15 Endimaris Sitges 2026 — LGTBIQ+ Film Festival; 11-20 Karla Kracht — Ghost in the Machine (IF Barcelona); 11-20 Difracta '26 — research & creation festival on the quantum paradigm; 11-20 To Be Seen — queer photography exhibition; 11-21 In/visible — Dedé Lins (opening vermut); 11-21 Mireia Molina Costa. Visibilitat inferior a 1 km; 11-21 Apologia x Drifting Echoes: Vanyra + Agustin Bosco + Majo Alarcón + Freddiess + Sol Valeriani; 11-21 Pre-Human x Refractor: Alohn live + Andrae Durden live + Malesa live + Convoluted Mental Mirror + Garber; 11-21 The Scissor Cult — FLINTA* night with DJ Isovel + La Burger de mi Amiga; 11-21 Mirena + Kiu; 11-21 La Zipera Records presenta Obijuan; 11-21 Technicolor Club + Panam; 11-21 Samfaina: Conciertos & DJs; 11-21 Indie Is Not Dead: Pony Bravo; 11-21 MIDLINE: DJ Censura B2B ABSIS; 11-21 Hunky Funky: DJ Paulette; 11-21 Fira de Nadal i encesa de llums a la Sagrada Família; 11-21 Paisajes perdidos: Esquerra de l'Eixample i Sant Antoni; 11-21 Música y arquitectura en el corazón de la Model; 11-21 Flea Market Gavà – 12th edition; 11-21 Endimaris: The Rocky Horror Picture Show (special session); 11-21 YASS! Party Barcelona; 11-21 8ª Feria ARCOIRIS — LGTBIQ+ Entrepreneurs Market (Christmas edition); 11-21 Codex & ChatGPT Hackathon Barcelona (DevDay Exchange Community); 11-21 Pokémon Market; 11-21 Jugateca de novembre; 11-21 Shinobi Murder Game – learn to play with its author; 11-21 Survival Zombie Sentmenat; 11-22 Nitsa: Cloonee + Hanie; 11-22 Astin: Somoslas x PLAYGIRL — KASI + Nina GGG + Tom Chiesa; 11-22 Afrobrunch Rhapsody Trilogy: Tekno, Yapi, Franglish; 11-22 RazzClub (Sat night): Lizz presents La Chismoteka · 100x100 Techno · Lil Moss + D'Riddim · Nitro · Alohn; 11-22 Laura Muñoz; 11-22 Sistema de Caricias: ¿Votar o Desaparecer? — Haciendo Movidas, Lechedetigre, Miri TNTC, Balabimbambum; 11-22 Manuelas; 11-22 Afro Latin Jam All Stars; 11-22 BLÓT 001: First Contact; 11-22 Materiales de Sant Martí: construcción contemporánea e industrializada; 11-22 Lizz presenta La Chismoteka: Entropika + 4alya + Orfigyal; 11-22 Ravalada Drag Tour — Eixample Edition; 11-23 Piñata presents: Infinity Song; 11-23 Gauchito Club; 11-23 Cities and Extreme Heat: The Case of the Gulf and the Limits of Adaptation; 11-23 VisibLES 2026 — CinèFiLES: Lesvisibles + The Archivettes + lesbian-archives talk; 11-23 Me Siento Extraña: Clothing Swap + SXCL DJ set; 11-24 Kingfishr; 11-24 Yuraa; 11-24 Permafrost or the Many Faces of a Transformation; 11-24 Dimarts de vídeo: Estampa. Models de mirar; 11-24 Barcelona Queer Film Festival 3rd edition presentation: "Gorda y Divina" + music-video section; 11-24 Un/Known Pleasures: Arquitectures de l'interior; 11-25 Dibuix++ — generative art & design masterclass with Zachary Lieberman; 11-25 Vectors. Art digital per pensar el futur; 11-25 Anatomy of an Oyster — Rita Puigserra (opening); 11-25 Submón — Patricia Dauder (opening); 11-25 Sessions d'escolta col·lectiva with Chica Acosta; 11-25 Setmana de l'Art a Catalunya 2026; 11-25 Kyle Alessandro — AURA tour; 11-25 Mind Enterprises; 11-25 DIVAS "A New Battle" by Churros con Chocolate; 11-25 Trinix — Origin Tour 2026; 11-25 Opening of "The Atomic Age" + Merche Blasco performance; 11-25 Dimecres de so i cos: Rèplica / Retorn — Sandra Artigas & Bruma; 11-25 Plano B cineclub: Hedwig and the Angry Inch; 11-26 Presentació a 2 — Zachary Lieberman + Playmodes; 11-26 Pa i fotocòpies (3rd edition); 11-26 polinaires — conversation with Guiu Gimeno Bardis; 11-26 #Blendícete vol. 1: Intro to 3D design & modelling with Blender; 11-26 DVOYE — Marina Pravkina & Alesya Dobysh; 11-26 Bresh Club; 11-26 Mind Enterprises (second date); 11-26 Muerdo — "Volver a donde nacen las canciones"; 11-26 El Dirty (Wed night): El Dirty Airlines · El Sucio · The Rave; 11-26 Cobrah — TORN; 11-26 The Atomic Age; 11-26 Conferència amb Flavia Dzodan — (crear) Situacions #11; 11-26 Dijous de veu i paraula: Marçala; 11-26 Unique Horn: Don't Call Me Turkey — A Tale of Turkish Delight; 11-26 Inauguració expo de ONG Stop; 11-26 IsaTofu: Dominació mundial; 11-26 Piñata presenta Romare (live); 11-26 Queer Market (Barcelona Queer Film Festival, 3rd edition); 11-26 AI Day @Bcombinator: From Pilots to Operations; 11-26 HackIAmm 2026 – Damm's AI hackathon; 11-26 Tech Barcelona Afterwork (November); 11-26 Meet the creators [#91] – Barcelona Music Creation Collab Group; 11-27 MURMURS XII. Esther Ferrer: Moving Around a Square in Every Way Possible; 11-27 Milkshake: Stile & ADCØ; 11-27 El Dúplex; 11-27 Saramalacara — Mataderos World Tour; 11-27 Maria Jaume — Sant Domingo Forever Tour; 11-27 Mandanga (Thu night): Verbenera · Perreo Room · La Electrónica · Karaoke Room; 11-27 La Milagrosa; 11-27 Migue de Antílopez — "Yo, Me, Mi… ConMigue"; 11-27 Rufus T. Firefly; 11-27 Send Me Colors: Mechanical Gestures to Preserve Flowers (Xcèntric 25); 11-27 Xcèntric 25: The Hand; 11-27 Emo Burgers #4 — Bingo set by Sparkle DJ; 11-27 Maria Fort + D'Marius; 11-27 The Bashment Episode; 11-27 Latin Underground: La Portenya DJ + La Porteña y los Piratas; 11-27 Jamboree Friday Night: Muuz + DJ Toyo / BichisClub: Bichigyalli; 11-27 Hiru: Mental D + Martí Cros; 11-27 La Paloma meets Dance Elements: Steffi x Virginia; 11-27 DNIT: Martyn (live) + Just Claudia; 11-27 Radio Folia Social Club; 11-27 Festa Major de Sant Andreu; 11-27 Fira de Santa Llúcia; 11-27 Barcelona Queer Film Festival 2026 (3rd edition); 11-27 Bananas Gay Party; 11-28 ADN Galeria openings: Nicolas Daubanes 'Foudre / Lightning' + Caterina Miralles 'L'espai encara'; 11-28 A*DESK + GRAF route with Daniel Gasol: Degeneración, doctrinas higienistas y nacionalismo; 11-28 AL FONS #2: Sala Parés storeroom talk; 11-28 Nitsa: Overmono DJ Set; 11-28 Astin: LATINEO x Club Romantico — DNGDNGDNG live + re:ni + M8NSE + Kaidara; 11-28 Apologia x Turbo Team: MomaSé + Alex Garcia + Brea b2b Paco Cavaller + Luca Papaleo b2b URI; 11-28 Empremtes 2026: Renaldo & Clara; 11-28 RazzClub Fuego (Fri night): Casa Pepa x Gallery Sessions · BCM · Alex Wilcox live · Lasai + Little Lion Sound · David Makes + Presunta; 11-28 Saint Levant; 11-28 Bauer — Si Hubiéramos Sido Más Valientes tour; 11-28 Xcèntric 25: The Eye; 11-28 Radial 4: underthepulse, Jana Jacuka, Carles Castaño & Sau-Ching Wong; 11-28 VisibLES 2026 — 10 anys de VisibLES; 11-28 nthng + Lucient; 11-28 tears in the club; 11-28 UNREC Club with Roe Deers; 11-28 Jane's Walk: Ciutat Vella; 11-28 Barcelona colonial: memorias coloniales y antipatriarcales; 11-28 Endimaris closing gala: Hetero (Fran Campos); 11-28 YASS! Party Barcelona; 11-28 Maricas al borde de un ataque de show; 11-28 Papaya WLW Club: Afrolatino White Party; 11-28 DevFest Barcelona 2026; 11-28 Egara Juga! 2026; 11-29 This Wall Will Be White Again — farewell to Clara Nubiola's mural; 11-29 Nitsa: 2manydjs DJ set + Spacer; 11-29 Astin: SOUNDIT Club — DMX Krew live + P.E.A.R.L. + DJ Fra; 11-29 Churros con Chocolate: 80's; 11-29 Antichurros; 11-29 RazzClub (Sat night): Ministry of Sound 35 — Todd Terry · Setaoc Mass · Jhort invites adobeprincess · La Sofy + DJ2D2 · La Cumbiamba; 11-29 Andrés Koi — Siempre Sale el Sol; 11-29 Masterclass "Beyond Obsolescence: A Reconstruction of Colour"; 11-29 Xcèntric 25: The Light; 11-29 BQFF closing screening: La ley del deseo; 11-29 Sunday Sagas – queer-friendly tabletop RPG one-shots
- **Found but trimmed for the cap (Nov 23–29) — can be added later:** 11-23 Jamboree Monday Night: DJ Mastie; 11-23 Tu Peluca Me Suena – Late Show; 11-23 AI Engineers Barcelona weekly meetup; 11-24 Lela Soto – Festival de Jazz de Barcelona; 11-24 Eddie Henderson Quartet – Festival de Jazz de Barcelona; 11-24 EU Superintelligence – Shaping Europe's AI Sovereignty; 11-24 TestLab – idea-validation networking for young women entrepreneurs; 11-24 Tech Talk: Data Product and Data Security; 11-24 Write the Docs Barcelona in-person meetup; 11-24 Barcelona Founders Forge #2: Meet Your Cofounder IRL; 11-25 Book presentation: Joseph Beuys, 'Pedagogia radical, democràcia directa i plàstica social'; 11-25 Luz y materia: el legado arquitectónico de J. A. Coderch; 11-25 Practice Research Symposium Europe; 11-25 V Congrés TECNIO; 11-25 Tech Women Talk & Networking; 11-25 CodeWomen+: Accessible Web, Inclusive Journeys at Skyscanner; 11-26 Cosmos — Emilia Estrada, Samuel Sarmiento & Luis Renteria (opening); 11-26 Intemperies — Juan Uslé (opening); 11-26 El Circuit: Naia, Gusset i Calero; 11-26 40 años de Diseño de Producción en los Premios Goya; 11-26 Seminario VOLTA 2026: Disrupciones, grietas y espacios de oportunidad; 11-26 Welcoming Architectures: Arquitecturas de la relación; 11-26 Afterlust x The Scissor Cult: an exploration of FLINTA desire; 11-26 Trans-parentes — special trans short-film session; 11-26 Barcelona Rubber Weekend 2026; 11-26 Workshop: Build a pipeline that learns, with Clay agents and HubSpot; 11-26 ProductTank Barcelona – November Edition; 11-26 Network data meets AI: Gigamon, MCP and LLM evals in Elastic; 11-27 Lia Kali; 11-27 Bill McHenry – Ethan Iverson – Festival de Jazz de Barcelona; 11-27 Track. | Sesión 8; 11-27 Guided visit: 'Diccions en contra: espirals de sentit sexual'; 11-27 Women in Agile Europe 2026 – Barcelona; 11-28 Portes obertes — Roca Umbert creation spaces; 11-28 Aftershow oficial de Carolina Durante; 11-28 Babyxsosa; 11-28 Cloud 9 Sound System – Winter Party; 11-28 SOUNDIT Plaza: Joy Orbison, Aurora Halal, TRS, EYRA; 11-28 Xmas is gay; 11-28 Gays Can Read Book Club: All Fours; 11-28 Hack the Map: charity hackathon for Arrels Fundació; 11-28 RPG Tavern Gathering; 11-28 L'Enroscada – board games and leisure day
- **Skipped:** cancelled Nani Cortés (postponed), MNEK, Geordie Greep (Upload). Big-room/tribute acts: Los Rebeldes, Cielo Razzo, Kamelot, Polyphia, Sobredosis de Soda, Bi-2, Lover, Catupecu Machu, Salmo, Cazzu, Christian Löffler, Temples, Israel Fernández, Hivernacle/FUSE/Drumcode. Also Arena weekly club nights and Black & White salsa at Safari; webinars; out-of-area items in Mieres and Lleida.
- **Out of window, noted:** Nov 30 Hangar "Geometries del buit", CCCB Chernobyl talk. Dec 2 Apolo Diablada/Guarres!/Bresh; Tech Spirit and HPE Discover. Dec 3 Phonos "Lutieries latents"; Santa Mònica FOMO!. Dec 3–5 Circles Lesbian Film Festival. Dec 4 POPair. Dec 4–6 Escola del Drag. Dec 5–8 Manga Barcelona. Dec 11 Amelie Duchow at DHub; Aina Hack. Dec 11–13 and 18–20 Disseny Market FAD. Dec 12 This Is Drag. Dec 13 Weird Glam at Fluid. Dec 27 onwards: Mil·lenni. Feb 3–4 2027 Biennal symposium; Feb 5–7 Llum BCN; Mar 20 Japan Weekend; May 6–8 OFFF.

### Round 9 — Zürich weekend, December 4–6, 2026-12-04

- **Scope:** user asked to research **Zürich instead of Barcelona** for "now till Sunday evening" (Fri Dec 4 → Sun Dec 6). One-off: the brief's Barcelona favourite venues and sources don't apply; interests and categories were kept. Geography: Zürich + day-trip towns (Winterthur, Baden, Greifensee, Dübendorf, Küssnacht am Rigi). Venues are written `"<venue>, <town>"` so they stand out in the Barcelona calendar. No per-week cap applied (84 < 50/day).
- **Method:** four parallel agents (art/design/indie · music/MUSPROD · queer/games/fashion · tech/festivals/film/NEIGH/CHIC), each confirming events on detail pages. Merged, validated against the event schema, deduped across agents (Mona Hatoum, Sabine Marcelis duplicates dropped; Lassnig/Munch and Marcelis normalised to GAL).
- **Result:** 84 records — MUS 25, GAL 16, QUEER 9, NEIGH 9, CHIC 7, IND 6, GAME 5, FASH 3, TECH 3, BONUS 1. **MUSPROD 0** (nothing found). 7 `approx: true` (monthly-rule queer meetups, Monocle market from snippets, Impulse Hack venue, two exhibition dates).
- **Receipt:** user approved upload. Append/dedupe (name+start, link+start): inserted **84** (ids **686–769**), skipped 0, deleted/updated 0. Account total **642 → 726** (Round 8 logged 644; 2 rows were presumably deleted in the app since). Visible Dec 4–6: **110** (84 Zürich + 26 ongoing Barcelona). Weeks after Nov 8 are synthetic, so no `weeks` metadata change.
- **Sold out / restricted (kept, flagged in desc):** Afrob & Ferris MC (Salzhaus), Trajal Harrell "Late to the Party" (box office only), Intel Physical AI Challenge (registration closed), unconference VI (waitlist), No Exit Pandemonium Fri.
- **Zürich source status:**
  - ✅ zuri.net agenda (main aggregator; `click.php` → Eventfrog; some wrong dates, verify at source) · Eventfrog detail pages · petzi.ch · Plaza, Exil, Moods, Kaufleuten, Hive, Gonzo, Supermarket, Kanzlei, Salzhaus, Komplex 457 · heavenclub.ch (not heaven-zurich.ch) · helsinkiklub.ch · HAZ group pages · dubischdra.ch · Kunsthalle (www.), Migros Museum, Haus Konstruktiv, Museum für Gestaltung, Kunsthaus, Shedhalle, Walcheturm, Cabaret Voltaire, Photobastei portal, Presenhuber, Kilchmann, Fotomuseum/Kunst Museum Winterthur, COALMINE, oxyd · Opernhaus, Tonhalle, Schauspielhaus, Gessnerallee, Neumarkt, Filmpodium · klausjagen.ch, samichlausschwimmen.ch, dynamo.ch · museums.ch, zuercher-museen.ch.
  - ⚠️ Luma (WebFetch shows no dates; page data via curl works) · Meetup (search is JS) · ZHdK calendar (JS) · Helmhaus (site errors; museums.ch) · ronorp (thin).
  - ⛔ RA 403 · Rote Fabrik, Kino Xenix, Kosmos, Kauz, ETH events (JS, empty) · Hauser & Wirth 429 · Kunstbulletin 401 · guidle 410 · gayout/monocle 403 · display-magazin 429 · qlist/haz agenda/Zurich Pride agenda 404 · mascotte.ch 404 (use Eventfrog) · bar3000.ch spam.
  - Closed/gone: Zukunft (Mar 2025), Last Tango, Kunsthalle Winterthur (renovation to Mar 2027), The Gay Agenda, Dock18 inactive.
- **Skipped:** mainstream party nights (Kaufleuten 80s–00s X-mas, Plaza 2000er), rock/punk (Kid Kapichi, Catalyst), Goa/techno (Braingames, Playroom, Hyper Heidi), cancelled MURDA (Komplex 457), cancelled Lollipop (Bolero), Exil Leila (sold out), Queertreff Jugi4 (13–19 only), UTOPIA Dirty Santa (sold out), Zauberpark (touristy), Huis Clos, Tanzhaus workshops.
- **Found but not added (no record built):** Sun Dec 6 Collegium Novum at Cabaret Voltaire 17:00; Museum für Gestaltung "Christmas Prints" drop-in 14:00–16:30; UMS'nJIP "A Christmas Carol" at Walcheturm 20:00 (free). Photobastei Rahel Erny "Bloom and Fade" (Dec 3–13, no detail page).
- **Out of window, noted (Zürich):** Dec 8 Gotts Street Park (Bogen F, sold out); ZHdK Winter Auction Dec 8–17; Dec 10 Kunsthalle talk Ayo Akingbade, Kweeraoke, VirtusLab AI-SDLC, ETH Game Dev Unity workshop; Dec 10–13 & 17–20 Heiliger Bimbam design market; Liedfest from Dec 10; Black Film Festival from Dec 11; Dec 12 Explicit XXL, Strotter Inst. (Walcheturm), Bad Bunny tribute (MAISON25); Dec 12–13 Ralph Lemon & Kevin Beasley performances; Dec 13 Balkan Queer Night (Heaven); Dec 14 GDG Pub Quiz, Kraftwerk AI talk; Dec 17 Lichterschwimmen; Dec 19 UTOPIA Kinky X-Mas, Rainbow Party Cruise; Dec 19–20 VENDITA (Walcheturm); Dec 20 Comic Manga Börse (Volkshaus); Dec 25 Boyahkasha Holy Queermas (Mascotte); May 6–8 2027 MODULA synth expo.

### Round 10 — Barcelona December 7–27, 2026-12-07

- **Scope:** user asked for "this week and the following 2" on Mon Dec 7: weeks **Dec 7–13, 14–20, 21–27**. Append/dedupe. Back to Barcelona after the one-off Zürich Round 9.
- **Method:** five parallel agents (favourite venues · arts/indie incl. GRAF + convoca · queer · tech/musprod/games · music + festival sweep + NEIGH/ARCH/FASH), each reading the brief and this log first. 220 candidates → 0 already in DB (name+start, link+start, fuzzy name prefix) → 6 cross-agent duplicates dropped (Alba G. Corral mapping, Amelie Duchow, Acadèmia de les Arts Digitals awards, both Disseny Market weekends, Festivalet) → 25 trimmed for the cap → **189**.
- **Receipt:** user approved upload. Append/dedupe (name+start, link+start): inserted **189** (ids **770–958**), skipped 0, deleted/updated 0. Account total **726 → 915**.
- **Date convention:** the queer agent used the billed night for after-midnight starts (YASS! 00:30); shifted those three to the actual calendar date, as the rest of the log does.
- **Cap:** non-favourite events per week (ongoing events counted in the first window week): Dec 7–13 **75 → 50**, Dec 14–20 **45**, Dec 21–27 **13**. Favourite venues exempt: 35 / 31 / 15. Christmas week is genuinely thin outside the favourites.
- **Result by category:** MUS 80, QUEER 33, TECH 21, GAL 19, IND 12, NEIGH 7, GAME 6, CHIC 5, FASH 3, ARCH 2, MUSPROD 1 (Difraccions demo, marginal).
- **Big find:** **Biennal d'Arts Digitals, 1st edition** (Nov 24, 2026 → Mar 14, 2027; homepage says Mar 31) — `barcelona.cat/biennalartsdigitals/ca` curls fine. Only "Vectors" and Dibuix++ were in the DB before.
- **Source updates (supersede the table above where they conflict):**
  - Apolo: POST `/en/load-events` with empty `token`, `offset=-1`, no filter; then page with the `fecha`/`offset` each response returns.
  - Razzmatazz: Nuxt `/en/agenda/_payload.json?<build-id>` lists all slugs into 2027 (no Load more needed); detail pages via curl.
  - Santa Mònica: old `agenda.json` path 404 → `santamonica.cat/content/aem-arts/ca/visita/agenda/jcr:content/root/container/container/agenda.agenda.json?month=12&year=2026`.
  - Fluid: homepage flyer carousel (images) + Entradium via curl now works (WebFetch 403). Candy Darling, Ssuave: ⛔ still IG-only, not verified.
  - GRAF: plain curl of `/agenda/` now returns full 30-day + ongoing lists. convoca.la runs Gancio: `/api/events?start=<unix>&end=<unix>`, `/api/event/detail/<slug>`.
  - La Virreina: `ajuntament.barcelona.cat/lavirreina/en` ✅ (no more 418). Hangar: curl `hangar.org/ca/` homepage (agenda path 404; 403 for another agent). DHub activity pages `/ca/activitat/<slug>`. Fundació Miró/Espai 13, Phonos ⛔ 403. Etherea domain now unrelated. Museu Tàpies still closed (Penny Siopis from Feb 18, 2027).
  - Queer: Qlist plain curl returns all events incl. Load-more ones (feed to ~Dec 12). Halo: curl `halolgbt.com/?city=bcn` gives dated links to Dec 31 with JSON-LD. **New ✅:** oazis.app/en/whats-on/barcelona/lgbtq, lambda.cat, guia.barcelona.cat. ⛔ fourvenues, Safari tickets, thecomedyclubhouse.es, Gayout, Time Out; Centre LGTBI agenda URLs 404.
  - Tech: An Open Room city page embeds two weeks of events (API capped at 30); times can be wrong. Meetup search curl works: `meetup.com/find/?location=es--Barcelona&source=EVENTS&categoryId=<546 tech|535 games|395 music>&customStartDate=…&customEndDate=…`, one query per day, drop ONLINE. **New ✅:** itnig.net/events, Museu de la Música activities. Tech Barcelona agenda said Dec 17 for Winter Beforework; event page says Dec 16.
  - Music: **new ✅ technoairlines.com** (RA mirror: `/events/barcelona/2026-12`, `/club/<slug>`; no prices, 23:59 placeholder times), salavol.com, laganzua.net (partial). xceed.me now readable. **DICE now ⛔ 403** on event pages too. La Paloma's own domain dead; salaupload.com doesn't exist. Filmoteca: `/web/ca/article/programacio-desembre-2026`. WCA programme list loads but empty. Meteoro crowdfunding to avoid closure.
- **Latin/hip-hop gap:** only a few non-favourite Latin/hip-hop nights verified (La Paloma salsa Sundays, DJ Gruff, Elio Toffana); La Bellaquera/Latineo live on DICE/RA/IG, all blocked — not proof of absence.
- **Retrieved (dedupe list):** 11-14 De Calor (1993–1996); 11-14 In sleep comes the silent songs and an absent forest — Reetu Sattar; 11-20 Picasso and Architecture; 11-24 Biennal d'Arts Digitals 2026–27 (1st edition); 11-26 Nadal a Sant Jaume: Postals de Nadal — Alba G. Corral; 11-28 63è Pessebre Vivent de Corbera de Llobregat; 12-01 Confabulacions — Joan Fontcuberta & FRAU recerques visuals; 12-03 Ornament — group exhibition; 12-04 1,5 minuts. L'arxiu interrogat — Domestic Data Streamers; 12-04 Sons de Ciutat – Christmas street concerts; 12-05 32 Manga Barcelona; 12-08 Fervo Fluxo (Mon night); 12-08 Milkshake: Cara a Cara — Stile vs Hochi + Serez; 12-08 RazzClub Fuego (Mon night): Fuego x Sudor — ANB Skuad, Joana Dinamita, Yasita, Fresh Cobo, MEYD; 12-08 Serving Jokes; 12-09 BarcelonaJS x Preply Meetup; 12-09 CHIPNATION 2026 — 4th National Semiconductor Industry Congress; 12-09 Click Tarola — laSADCUM; 12-09 Handel's Messiah – Emmanuelle Haïm & Le Concert d'Astrée; 12-09 Plano B cineclub: The Doom Generation; 12-09 Pleas of Resistance — Carlos Motta book launch + Positivo+25 preview; 12-09 Públics tan difícils de satisfer; 12-10 AFERS: Júlia Colom + Gaia Banfi; 12-10 AI Safety Lightning Talks: Projects from Barcelona; 12-10 Acció Terror: horror short films by women; 12-10 Bresh Club; 12-10 Demonstration: Music for a Problem (Difraccions); 12-10 El Dirty (Wed night): Ugly Christmas Sweater · El Sucio · La Lolita · The Rave; 12-10 El Gran Banquete Festivo — Christmas dinner by Suau Studio; 12-10 Guitar BCN 2026: Pastora; 12-10 Jaimitoguitarra; 12-10 Layer 002: BOOM CRUSH — Meritxell de Soto; 12-10 Oval presenta: leather.head + Data Neutra; 12-10 Product in 2026 and Beyond (ProductTank Barcelona); 12-10 Queer Arab cultural encounters Beirut–BCN: Marwan Kaabour, Yasmine Rifaii & Nadim Choufi; 12-10 Reteena 2026 — Young Audiovisual Festival of Barcelona; 12-10 Rikas; 12-10 Rol en el Archivo: RPG one-shots run by the author; 12-11 Aina Hack 2026; 12-11 Amelie Duchow: LOGOS MATER; 12-11 Aniversari 5 anys de Chikazos; 12-11 Bananas Gay Party; 12-11 Canelita; 12-11 Dahlia; 12-11 Disseny Market Barcelona — weekend 1; 12-11 Dj Gruff & Tony Esposito live; 12-11 EASY TARGET — 71BODIES / Daniel Mariblanca; 12-11 El Desliz de la Milkshake; 12-11 El Dúplex; 12-11 La Sra. Tomasa — farewell; 12-11 Malánima; 12-11 Mandanga (Thu night): Mandanga Retro · Perreo Room · Karaoke Room · La Electrónica; 12-11 Sofia Coll — IDK 2026; 12-11 Travaset: Kiara Felippe + Marcolan; 12-11 Troba la teva freqüència — TOPLAP Barcelona; 12-11 Vestidas de hombre – transformist show (Afins: Nasty Women); 12-11 Vida Festival presents: Carlangas; 12-11 You're an NPC in a CEO's Utopia — Elisava Self Data; 12-12 51a Fira de Nadal a la plaça Sarrià; 12-12 Apologia x The Scissor Cult: J.Strambach + Isovel + Jambel; 12-12 AtoMIC Comedy: LGBTQ+ & Friends; 12-12 Azze; 12-12 Barcelona Card Show; 12-12 Carrera Blanca + Menta Poleo; 12-12 Festivalet — 19th independent craft & design fair; 12-12 La Paloma presents: Crazy P DJ set + Nahoomie + nicole.AIFF; 12-12 La Élite; 12-12 Malpaís open studios; 12-12 Midline: ABSIS + Cyklos; 12-12 Nenis · Última fiesta de 2026 · Adame, BuzzB y Myranduchi; 12-12 Nitsa + Astin (Fri night): Somoslas — Jen Cardini, Sedef Adasï, Klara Missyle · Astin FLOATING — Riria, Dr Dubplate, Dokku b2b Ruxi; 12-12 Queer Me Out! LGBTQIA+ Improv Jam; 12-12 RazzClub Fuego (Fri night): Mainline Club · Venezuelan Groove · Salen las Lobas · DJ2D2 + Pethburi + Downites · Nitro Club; 12-12 Tecnosis III — Archives, dust and knowledge politics: Hamedine Kane, Valérie Osouf & Nerea Calvillo; 12-12 This Is Drag Barcelona · Matraka y Gottmik; 12-12 WCA2026 closing: projection mapping on the Museu Diocesà; 12-13 Black Pony; 12-13 EPIQ; 12-13 Nitsa + Astin (Sat night): Ben Sterling + Indra Traferri · SOUNDIT Club — Function, Voiski, DJ Fra; 12-13 Ravalada Drag Tour · Navidrag en Paral·lel; 12-13 RazzClub (Sat night): Objekt + Baldman + Lux Lisbon · Antídoto Club · Strain · La Sofy + Rivers Z · K Wata; 12-13 Salsa & Latin Vibes: Tigres del Raval + Angela Blackburn; 12-13 Samuel SLZR; 12-13 Weird Glam 20 — El burlesque más raro with Gaia Umbra & Tarántula; 12-13 YASS! Party Barcelona; 12-14 AI Engineers Barcelona (weekly build session); 12-14 Hack Your Gift: HackBarna Christmas HackNight (Lovable x Hanse); 12-14 Partida — documentary premiere by Laura Arensburg; 12-14 Taller "Repeteix el meu nom" — Contra-diccions; 12-15 Desig i experimentació al cinema lèsbic — workshop with Paola Buontempo; 12-15 Digues que m'estimes, Montserrat Roig — Festival Clàssics; 12-15 Food and Water Tech DemoDay: Kuwait Innovators Meet Spain; 12-15 Il·lusionisme. Trinomis de la forma — Núria Güell; 12-15 Piñata presents: Hercules & Love Affair (DJ set); 12-15 Power BI & Fabric Barcelona – December 2026; 12-15 Premis Acadèmia de les Arts Digitals (edition zero); 12-15 Roast & Deploy; 12-15 codebar Barcelona: Coding workshop at King; 12-16 Ancient Methods + Rubén Seoane; 12-16 BarcelonaJS x Perk Meetup; 12-16 Desig i experimentació al cinema lèsbic; 12-16 Encura IX opening with Andrea Rodrigo; 12-16 Guarres! Season 3 — Episode 5; 12-16 Jacques Tati retrospective; 12-16 Linalab Band amb Roger Pibernat + Espinoza; 12-16 No depèn de l'ocell… — edu r. pineda; 12-16 Plano B cineclub: Tangerine; 12-16 Winter Beforework at Tech Barcelona; 12-17 Barcelona Free Software: Own Your Phone + Searching for humans with 88x31 pixels; 12-17 Bitcoin Barcelona: the work of bitcoiner artist Yonat Vaks; 12-17 Bresh Club; 12-17 Collage de veus: simfonia 4/4; 12-17 EOT 'Eyes on Technology' — Un viatge a nous entorns; 12-17 El Dirty (Wed night): 17th Anniversary · El Sucio · La Lolita · The Rave; 12-17 INTERVAL #2: Estampa – Dispersar els espectres; 12-17 Immersive Creators Meetup x Meridian Meetups: Christmas Edition; 12-17 Marina Herlop @ El Pumarejo; 12-17 Mercat del Llibre per Nadal; 12-17 NALGAS Club; 12-17 NOW 17/12 — L'Estruch residents' presentations; 12-17 Presentation of 'Habitar i organitzar' — oriol vilapuig; 12-17 Ruta anticolonial "Ofrena a lxs mortxs que ens acompanyen"; 12-17 Sòl i Pedra — Toni Amengual (opening); 12-18 4th Short Film Showcase — Dones Visuals Migrades; 12-18 Abhir — Ultraswan Tour; 12-18 Agdistis — Joaquín Jara; 12-18 Bach Christmas Oratorio – Collegium Vocale Gent & Philippe Herreweghe; 12-18 Barcelona Game Creators: monthly meetup powered by IndieDevDay; 12-18 CEE Excursion: Carrier + Lucient; 12-18 Cariño; 12-18 Defecto 2000: Meteosat + L-Kan + La Monja Enana; 12-18 Disseny Market Barcelona — weekend 2; 12-18 El Dúplex; 12-18 Empremtes 2026: NITA; 12-18 La Linterna; 12-18 La Paloma meets Toy Tonics: COEO + FIMIANI + Gee Lane + ALOT; 12-18 Mandanga (Thu night): Pre-Navideña · Perreo Room · Karaoke Room · La Electrónica; 12-18 Milkshake: Happy Holidays — Stile & DJ guest; 12-18 Pòdcast Lambda de desembre amb Sílvia Morell; 12-19 Anti-Gutter — sound and graphic micro- and self-publishing fair; 12-19 Apologia x GriotZ: Soumeya + Sinap6is + Heavy Waves + Simone Salvi; 12-19 Atomic Debate: The Irradiated Body; 12-19 Claude & Coffee (Women in Tech): Holiday Edition; 12-19 Dansa per a una Verònica deshabitada — Cori Mercadé (M|A|C Nadala); 12-19 Elio Toffana – Gravitas tour; 12-19 Gran Bola de Neu 2026: Grup de Ties + Joan Colomo i la Radiofórmula; 12-19 Jornades de dones LBT racialitzades als mitjans de comunicació; 12-19 La Plaça de Nadal – Barcelona Festival de Nadal; 12-19 RazzClub Fuego (Fri night): Lizz presenta La Chismoteka · Casa Pepa x Gallery Sessions · La Cumbiamba · Setaquehabla + Clara Horrorvacui · Mutual Trust; 12-19 SUW 10 years with Fabrizio Mammarella & Enzio Etchaberri; 12-19 Sho Hai; 12-19 XIII Epic Xmas; 12-20 Churros con Chocolate + Antichurros: Navidad vol.1; 12-20 Common People: Amable + Bilbadino · Pop Bar · Àtic New Wave; 12-20 L'Última Jugada; 12-20 Loud-Contact x Trip – Xmas Edition with Ricardo Villalobos; 12-20 Nitsa + Astin (Sat night): Hotties — ØTTA, SITA, THANILA · Astin Zilzal — Djrum, 00970 & Dakn, TNTC b2b Opo Ku; 12-20 Open Decks — Queers to the Front; 12-20 RazzClub (Sat night): Non Series Quince — Efdemin, Psyk, Imox · BMT · Selectors x Neighbourhood · DJ2D2 + Pethburi · Plasma; 12-20 Salsa & Latin Vibes: Tigres del Raval + La Niña Mai + Sheila; 12-20 YASS! Party Barcelona; 12-21 AI Engineers Barcelona (weekly build session); 12-21 Pessebre Vivent de la Torre del Suro; 12-22 David Lynch retrospective; 12-22 Mishima — Concert de Nadal 2026; 12-23 El Petit de Cal Eril; 12-23 Ubaldo + Llúcia Pla; 12-23 womanTech Barcelona: Women in Tech Meetup; 12-24 Bresh Club; 12-24 El Dirty (Wed night): Fake New Year's Eve · El Sucio · La Lolita · La Shady · The Rave; 12-25 Bananas Gay Party; 12-25 El Dúplex; 12-25 Mandanga Nit Solidària (Thu night): Mandanga · Perreo Room · La Electrónica; 12-25 Milkshake: Happy Holidays — Stile & ADCØ; 12-25 Rita Valldeperas; 12-25 TILECT: 21b + Alex Lauks & Røpe; 12-25 Vàlius: Karaoke de Nadal 2026; 12-26 Apologia x Femnoise: Andrea Zarco + Bonhomia + Luzzatto + Traca; 12-26 Buenritmo's 20th Anniversary: Rambalaya + Dani Nel·lo + Koko-Jean & The Tonics + Los Mambo Jambo; 12-26 Concert de Sant Esteve – Orfeó Català; 12-26 CÓÑO!: ZÖÉ + Charlins + Eloïs + Yai b2b Silviä; 12-26 Glossip; 12-26 RazzClub Fuego (Fri night): Mushka presenta Capital Cultural — Nadal Edition; 12-26 Tresydos: Abdulla A. + Mari.te; 12-27 Churros con Chocolate + Antichurros: Navidad vol.2; 12-27 Manuelas; 12-27 RazzClub (Sat night): Freddy K + Cecilia Tosh + Laia; 12-27 Soroll — winter solstice sound system; 12-27 YASS! Party Barcelona
- **Found but trimmed for the cap (Dec 7–13) — can be added later:** 12-07 n8n Barcelona: AutomateHER Workshop; 12-07 AI Engineers Barcelona (weekly build session); 12-10 AI in Production: Governance, Observability and Cybersecurity; 12-10 Mafer AI x BSC AI Factory: Teaching AI a Sense of Smell; 12-10 Datató: thermal comfort and housing in Barcelona (Open Data Barcelona); 12-13 Jugar per la Marató 2026; 12-03 L'aigua en tu / The Water in You; 12-10 Ocupar les golfes. Imaginaris de l'emergència residencial — Ada Fuentes & Biel Llinàs (opening); 12-10 Todos mis amigos son artistas pero los quiero igual — Agustí Garcia (opening); 12-11 Guided visit to La Escocesa; 12-12 Ágora trans. Radio Libre; 12-12 Venus Sideral, un trànsit per l'Espai — Espai Sideral; 12-03 Reteena 2026 — Barcelona Youth Audiovisual Festival; 12-09 Conferència "Presa de consciència trans, supervivents de vivències ancestrals"; 12-11 Mercat de Música FLINTA Barcelona; 12-09 Concert solidari "Actua amb el Cor 2026" — Barcelona Gay Men's Chorus + Sadacor; 12-11 Dark Christmas Festival Barcelona 2026: Diorama + Dragolin + Carrellee; 12-10 Marco Mezquida: Schubert – Festival Jazz Barcelona; 12-12 15a Mostra de Comerç, Artesans i Artistes del Poble-sec; 12-12 Pessebre de Barcelona 2026–27; 12-10 Rebels AI Seminar: Asteroid Mining and the Space Economy; 12-09 Architecture Kata @ Schwarz Digits (Software Crafters Barcelona); 12-02 Ressonàncies. La ciutat que ressona — Chapter 1: Structures; 12-10 Petjades que vibren: Video-Nou & Servei de Vídeo Comunitari — workshop with Alberto Berzosa; 12-08 Girls, Games & Gossip: girls-only board game night
- **Skipped:** cancelled Claim (Razz, Dec 11) and Banana Shups (Dec 18); tribute Cacho a Cacho; big/mainstream Radio Italia Live, Ruslana, JP Fernandez, Cyril Kamer, Jay Wheeler, Amaral, Amaia, Orozco, Macy Gray, Gipsy Kings (Mil·lenni Dec 27), City Hall/Mirablau/NIX/Bikini/Boris/Macarena/M7 nights; rock/metal (Lost in Kyiv, Toundra, Brighton 64, Barricada…); Arena commercial queer nights; sex/men-only nights; CCCB members-only and family sessions; MØD launch (invitation only); Sagrada Família Christmas concert (date unconfirmed, lottery); electronic big-names cut for cap (SOUNDIT Plaza Jeff Mills/Surgeon Dec 12, Boys Noize Dec 19, Ben Klock Dec 10, Sonja Moonear Dec 12).
- **Flags:** Fluid Christmas dinner (Dec 10) cancelled if <12 bookings by Dec 7. Sold out: Common People (Dec 20), Santa Mònica lesbian-cinema workshop (Dec 15), Manga Barcelona general passes. Waitlist/closed: Claude & Coffee, Aina Hack. WCA closing mapping `approx` (Dec 12 vs 13).
- **Out of window, noted:** Dec 28–29 Love of Lesbian (Apolo, sold out), 31 Fam (Razz Dec 28), Llach Simfònic (Mil·lenni); Dec 30 Guarres! ep. 6, Arena "Bye 26", Carlos Núñez; Dec 31 Nitsa/Astin NYE, YASS! NYE, Hunky Funky (La Paloma), LAUT w/ Nathalie Seres, La Bellaquera (Upload), Heliogàbal DJ Cobo (free); Jan 8 Los Enemigos (Mil·lenni); Jan 9 El Sebas de la Calle (Apolo); Jan 14 & 28 Biennal artist presentations at DHub; Jan 14 Contra-diccions walk; Jan 16 Anna Andreu (Apolo), Atomic Debate; Jan 21 Ferran Palau (La Paloma); Jan 24 Ravalada Drag Tour Eixample; Jan 26–May 2 Anna Carreras "DERIVA" (La Capella); Jan 30–31 Casa Batlló mapping (Lemercier + Maria Arnal); Feb 5 Biennal open studios; Feb 7 Elevator Sound modular workshop; Feb 13 Souvenir (Apolo); Feb 17 TOPLAP live coding; Feb 18 Penny Siopis (Tàpies); Feb 25–Mar 5 Memo Akten + Raven Kwok (IDEAL); Mar 27 Barcelona Card Show 2.
