import { describe, expect, it } from "vitest";
import {
  groupLabelsOf,
  groupsOf,
  matchesGroup,
  matchesGroups,
  primaryGroupColor,
} from "../event-meta";
import { GROUP_KEYS } from "../types";
import type { CalendarMeta, GroupKey } from "../types";
import seedMeta from "../../../supabase/seed/meta.json";
import { META, makeEvent } from "./fixtures";

describe("groupsOf / groupLabelsOf", () => {
  it("returns the configured groups for the event's category", () => {
    expect(groupsOf(META, makeEvent({ cat: "QUEER" }))).toEqual(["queer", "dancing"]);
    expect(groupLabelsOf(META, makeEvent({ cat: "QUEER" }))).toBe("Queer · Dancing");
    expect(groupLabelsOf(META, makeEvent({ cat: "GAL" }))).toBe("Culture");
    expect(groupsOf(META, makeEvent({ cat: "TECH" }))).toEqual(["tech"]);
    expect(groupLabelsOf(META, makeEvent({ cat: "TECH" }))).toBe("Tech");
  });
});

describe("primaryGroupColor", () => {
  it("uses the first group's colour", () => {
    expect(primaryGroupColor(META, makeEvent({ cat: "NEIGH" }))).toBe(META.groupColors.culture);
    expect(primaryGroupColor(META, makeEvent({ cat: "MUS" }))).toBe(META.groupColors.dancing);
    expect(primaryGroupColor(META, makeEvent({ cat: "TECH" }))).toBe("#2563EB");
  });

  it("falls back to the muted text colour when the category maps to no group", () => {
    const meta: CalendarMeta = { ...META, catGroups: { ...META.catGroups, MUS: [] } };
    expect(primaryGroupColor(meta, makeEvent({ cat: "MUS" }))).toBe("var(--text-muted)");
  });
});

describe("matchesGroup", () => {
  it("shows everything for 'all' and filters by membership otherwise", () => {
    const queer = makeEvent({ cat: "QUEER" });
    expect(matchesGroup(META, queer, "all")).toBe(true);
    expect(matchesGroup(META, queer, "dancing")).toBe(true);
    expect(matchesGroup(META, queer, "culture")).toBe(false);
    expect(matchesGroup(META, makeEvent({ cat: "TECH" }), "tech")).toBe(true);
    expect(matchesGroup(META, makeEvent({ cat: "TECH" }), "culture")).toBe(false);
  });
});

describe("matchesGroups", () => {
  it("combines independently selected groups with OR", () => {
    const selected = new Set<GroupKey>(["culture", "tech"]);
    expect(matchesGroups(META, makeEvent({ cat: "GAL" }), selected)).toBe(true);
    expect(matchesGroups(META, makeEvent({ cat: "TECH" }), selected)).toBe(true);
    expect(matchesGroups(META, makeEvent({ cat: "MUS" }), selected)).toBe(false);
    expect(matchesGroups(META, makeEvent({ cat: "QUEER" }), selected)).toBe(false);
  });

  it("matches every configured category when all groups are selected", () => {
    for (const cat of Object.keys(META.catGroups) as (keyof CalendarMeta["catGroups"])[]) {
      expect(matchesGroups(META, makeEvent({ cat }), new Set(GROUP_KEYS))).toBe(true);
    }
  });

  it("shows no events for an empty selection", () => {
    expect(matchesGroups(META, makeEvent({ cat: "TECH" }), new Set())).toBe(false);
    expect(matchesGroups(META, makeEvent({ cat: "QUEER" }), new Set())).toBe(false);
  });

  it("does not require every group of an overlapping event to be selected or duplicate it", () => {
    const queer = makeEvent({ cat: "QUEER" });
    expect(matchesGroups(META, queer, new Set(["queer"]))).toBe(true);
    expect(matchesGroups(META, queer, new Set(["dancing"]))).toBe(true);
    expect(
      [queer].filter((event) => matchesGroups(META, event, new Set(["queer", "dancing"])))
    ).toEqual([queer]);
  });

  it("keeps seeded filter metadata consistent with the four-group vocabulary", () => {
    expect(Object.keys(seedMeta.groupLabels)).toEqual([...GROUP_KEYS]);
    expect(seedMeta.catGroups.TECH).toEqual(["tech"]);
    expect(seedMeta.groupColors.tech).toBe("#2563EB");
    expect(seedMeta.cats.TECH.color).toBe(seedMeta.groupColors.tech);
  });
});
