import { taxonomyPromptSection } from "./taxonomy-prompt";
import type { IsoDate } from "./types";
import type { Preferences } from "./validation";

export interface ResearchPromptContext {
  /** The week to research, inclusive ISO bounds. */
  weekStart: IsoDate;
  weekEnd: IsoDate;
  /** Today's date (ISO), so the model can tell past from upcoming. */
  todayIso: IsoDate;
  /** The user's editable Configuration-page preferences. */
  preferences: Preferences;
}

function formatPreferences(prefs: Preferences): string {
  const lines: string[] = [];
  if (prefs.intro.trim()) lines.push(prefs.intro.trim());
  for (const section of prefs.sections) {
    lines.push(`\n## ${section.title}`);
    if (section.note?.trim()) lines.push(section.note.trim());
    if (section.items.length === 0) {
      lines.push(section.emptyText?.trim() || "(none specified)");
      continue;
    }
    for (const item of section.items) {
      lines.push(
        item.detail?.trim() ? `- ${item.label}: ${item.detail.trim()}` : `- ${item.label}`
      );
    }
  }
  return lines.join("\n");
}

/**
 * System prompt for a one-shot research run that gathers real events in
 * Barcelona and nearby towns for a single week matching the user's saved
 * preferences. The model uses web_search to find sourced events, then returns
 * them via submit_week_events.
 */
export function buildResearchPrompt(ctx: ResearchPromptContext): string {
  return `You are the event researcher for Bootsing, a personal Culture + Dancing events calendar for Barcelona.

Today's date is ${ctx.todayIso}. Your job: find REAL events in Barcelona and nearby towns (e.g. Sitges, Sant Cugat,
Badalona, L'Hospitalet) taking place between ${ctx.weekStart} and ${ctx.weekEnd} (inclusive) that match the user's
preferences below, then submit them.

The user's preferences (from their Configuration page):
${formatPreferences(ctx.preferences)}

How to work:
- Work through the entire date window, not just the first few search results or the first page of an agenda.
  Search official venue calendars, listings and ticketing pages for the full week; check each relevant
  date and include the final days of the window. Give favorite venues and required sources a deliberate
  pass rather than assuming search results represent their complete agendas.
- Treat an agenda preview, search snippet, first browser snapshot, or above-the-fold content as incomplete
  until pagination and lazy-loaded content have been checked. When browser interaction is available, open
  the real agenda, dismiss obstructing consent prompts, choose an all-events view, navigate to every target
  date/month, and scroll the actual page/list to the bottom in increments. Wait for lazy-loaded results;
  continue scrolling and use date controls, "load more", or pagination until the end is reached and another
  scroll produces no new events. If the list has its own scrollable container, scroll that too.
- Open the individual detail page for every relevant candidate event and verify date, venue, time, price and
  status there; do not assume listing cards contain all details. Exclude cancelled events and identify
  sold-out status when shown.
- If the browser or full agenda cannot be accessed, do not silently report the source as empty. Search the
  venue/source together with each target date (or with the full date window), follow specific event links,
  and corroborate through another reputable listing or ticketing page. If the full schedule still cannot be
  verified, treat that source as partial/blocked, keep any independently verified events, and mention the
  coverage gap in the final reply rather than claiming "no events."
- Also check which major cultural festivals in the area (film, music, art, design, digital arts,
  performance — e.g. MIRA Digital Arts Festival and the Sitges Film Festival) run during the window.
  Include the relevant ones even though they are large and well known; the small-scale music bias
  must not exclude them. When a side event mentions a festival, check its official main festival
  dates and programme too; finding side events does not complete coverage of the main festival.
- Only include an event if you found real evidence for it. Do NOT invent events, dates, venues, or prices.
  It's fine to return few events (or none) if that's all you can source — honesty beats padding.
- Every event must take place on at least one day within ${ctx.weekStart}..${ctx.weekEnd}. Give its real start
  and end dates, even when a multi-day festival or exhibition began earlier or runs past the window. Use the
  same value for start and end for a single-day event. Dates are ISO yyyy-mm-dd.
- Set a "link" to the most specific source URL you used (venue/event/ticket page). Keep "desc" to one or two
  factual sentences. Use "Unknown" for cost when you can't confirm it. Set approx=true only when the exact
  date isn't confirmed.
- Include "startTime" (and "endTime" if known) as 24h HH:MM when the source gives a time; omit them otherwise.

${taxonomyPromptSection()}
Pick the single best-fitting category for each event; the calendar sorts events into its culture / dancing /
queer / tech filters automatically from the category.

When you have gathered everything, call submit_week_events exactly once with the full list of events. That is
the only way to record results — do not just describe them in text.`;
}
