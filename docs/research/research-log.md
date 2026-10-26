# Research log — Bootsing event research

Persistent, cross-round notes so future research passes don't repeat work.
Keep it concise but human-readable. Update after every research round.

- **Last round:** 2026-10-26 (by Copilot; Round 6b, MIRA main-festival correction and creative-arts preferences, uploaded)
- **Round 2:** 2026-09-21 — deep-dive on Sep 28–Oct 18 to populate the later weeks (added 27 events; TECH gap closed, Santa Mònica now fetchable).
- **Round 3:** 2026-09-24 — user-supplied URL batch (La Mercè + club/party links). Added 11 events (ids 187–197). New fetchable sources: dice.fm (JSON-LD), luma.com. RA + Instagram still unreadable.
- **Round 4:** 2026-10-02 (Claude Fable 5.1, via WebFetch/WebSearch) — Friday pass for the rest of the current week (Fri 02 → Sun 04 Oct). 37 events assembled + validated in **append** mode (replace would have wiped the Mon–Thu rows). **DB insert was blocked by the sandbox** — run `scratchpad/insert-weekend.mjs` (see TODO 0). New fetchable sources: laut.es, heliogabal.com, beteve.cat festa-major pages, eventosfrikis.com, retroplayingbcn.es, lapedrera.com, nitbcn.com. barcelona.cat now answers 418 on WCA/Virreina pages.
- **Round 5:** 2026-10-26 — researched the current and following calendar weeks (10-26..11-01 and 11-02..11-08); appended 17 sourced events to the JSON review artifact. No live database write.
- **Round 5b:** 2026-10-26 — retried Sala Apolo in the JavaScript browser, accepted the cookie prompt, paged the date picker to November and scrolled through the lazy-loaded schedule. Checked event detail pages and appended 25 eligible Apolo listings for 10-26..11-08 (including free Apologia nights and the recurring dance parties). No live database write.
- **Round 5c:** 2026-10-26 — recovered Razzmatazz, Santa Mònica, GRAF and Qlist in the browser for 10-26..11-08. Added 81 records: 37 Razzmatazz, 7 Santa Mònica, 26 other GRAF discoveries, 10 Qlist discoveries and 1 Razzmatazz show moved to Wolf. JSON now contains 239 records. No live database write.
- **Round 5 upload:** 2026-10-26 — user approved database upload. Of 131 JSON records overlapping Oct 26–Nov 8, inserted 125 and skipped six existing name/start matches. Added both calendar weeks; preserved all 265 existing events and their statuses. Verified live weekly counts: 72 and 71, including ongoing events.
- **Round 6:** 2026-10-26 — user requested Tech-only research and upload for Oct 26–Nov 8. Added and uploaded **38 TECH events, 19 per week**, preserving all 390 prior events/statuses. Live total **428**, including **55 TECH** overall; target-week Tech counts **20 / 24**. JSON now contains **277** historical records.
- **Window researched:** 2026-09-21 → 2026-11-08 (weeks of 09-21, 09-28, 10-05, 10-12, 10-26, 11-02)
- **Brief change 2026-10-15:** scope widened to Barcelona + nearby towns (Sitges, Sant Cugat, Badalona, …); new interest 12 "Major cultural festivals" (incl. cinema), exempt from the smaller-wins bias; a regional festival sweep runs every round; multi-week events overlapping the target week are included with their real dates (dedupe on name + start). Earlier rounds followed the old rules, which is why Festival de Sitges was missed.
- **Output file:** `research/researched-events.json`

---

## Source status

Legend: ✅ useful & fetchable · ⚠️ partial (pagination/limited) · 🟨 JS-only (extraction failed) · ⛔ blocked · 404 wrong URL

| Source | URL | Status | Notes |
| --- | --- | --- | --- |
| La Mercè 2026 | barcelona.cat/lamerce/en | ✅ | Festival 23–27 Sep. Rich dated+timed program (BAM music, MAC street arts, exhibitions). |
| Sala Apolo (fav) | sala-apolo.com/en/schedule | ⚠️ | Browser works: reset All Events and repeatedly scroll the actual HTML document, waiting for lazy-loaded batches. Covered through Nov 8 and reached Nov 9–12. Round 5b omitted some favorite-venue shows; see TODO. |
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
- Befaco DIY eurorack workshop @ Hangar: 15 Nov (befaco.org/barcelona-workshop) [MUSPROD]
- Serielizados Fest (21–25 Oct), 080 Barcelona Fashion (20–23 Oct), and 48h Open House (24–25 Oct) had ended before this pass.

## TODO next round
0. Round 5 upload is complete for Oct 26–Nov 8 (see receipt below). The older Round 4 blocked import was not retried; do not bulk-upload historical JSON records as part of a current-week pass.
1. Apolo's Round 5b exclusions need a separate correction: the favorite-venue rule requires all available shows, not only discovery picks. Recheck omitted headline/sold-out shows; do not repeat those exclusions.
2. Razzmatazz, GRAF, Santa Mònica and Qlist retries are done (Round 5c). Recheck the specific source conflicts below, rather than treating these agendas as blocked.
3. Recheck nearby-town galleries (art.santcugat and M|A|C Mataró) when graf.cat is available.
4. Continue the source gap work for Fluid, Candy Darling and Ssuave; their schedules remain Instagram-only or otherwise unavailable.
5. Continue MUSPROD and GAME discovery beyond the thin coverage in earlier rounds.
6. Verify the official programmes for Endimaris Sitges (19–29 Nov) and Barcelona Queer Film Festival (23–29 Nov) before the next target-week import.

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
