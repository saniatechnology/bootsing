/**
 * Helpers that read an event against the calendar's category metadata: which
 * filter groups it belongs to, the colour it should be drawn in, and whether
 * it passes the active group filter. Kept out of the components so the three
 * views (week grid, hourly grid, list) agree on the rules.
 */

import { daysBetween, parseIsoDate } from "./dates";
import type { CalendarEvent, CalendarMeta, GroupKey } from "./types";

/** Colour used when an event's category maps to no group (should not happen with seeded meta). */
const UNGROUPED_COLOR = "var(--text-muted)";

/** Inclusive length of an event in whole days (a single-day event is 1). */
export function eventDurationDays(event: CalendarEvent): number {
  return daysBetween(parseIsoDate(event.start), parseIsoDate(event.end)) + 1;
}

/**
 * An "ongoing" event runs longer than four days total — a multi-week exhibition
 * or festival rather than a one-off night. These are hidden from the week and
 * list views by default and revealed with the "Show ongoing" toggle.
 */
export function isOngoingEvent(event: CalendarEvent): boolean {
  return eventDurationDays(event) > 4;
}

/** The filter groups an event belongs to, in the order configured for its category. */
export function groupsOf(meta: CalendarMeta, event: CalendarEvent): GroupKey[] {
  return meta.catGroups[event.cat] ?? [];
}

/** The colour of the event's first (primary) group, used for bars, dots and borders. */
export function primaryGroupColor(meta: CalendarMeta, event: CalendarEvent): string {
  const primary = groupsOf(meta, event)[0];
  return primary ? meta.groupColors[primary] : UNGROUPED_COLOR;
}

/** Whether the event should be shown under the given group filter ("all" shows everything). */
export function matchesGroup(
  meta: CalendarMeta,
  event: CalendarEvent,
  group: GroupKey | "all"
): boolean {
  return group === "all" || groupsOf(meta, event).includes(group);
}

/** Selected groups combine with OR; an empty selection matches no events. */
export function matchesGroups(
  meta: CalendarMeta,
  event: CalendarEvent,
  groups: ReadonlySet<GroupKey>
): boolean {
  return groupsOf(meta, event).some((group) => groups.has(group));
}

/** Human-readable list of the event's groups, e.g. "Culture · Queer". */
export function groupLabelsOf(meta: CalendarMeta, event: CalendarEvent): string {
  return groupsOf(meta, event)
    .map((g) => meta.groupLabels[g])
    .join(" · ");
}
