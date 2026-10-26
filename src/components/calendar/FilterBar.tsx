"use client";

import { GROUP_KEYS } from "@/lib/types";
import type { CalendarMeta, GroupKey } from "@/lib/types";

interface FilterBarProps {
  meta: CalendarMeta;
  activeGroups: ReadonlySet<GroupKey>;
  onToggleGroup: (group: GroupKey) => void;
  onToggleAll: () => void;
}

/** Independently toggle groups, or select/deselect them all together. */
export function FilterBar({ meta, activeGroups, onToggleGroup, onToggleAll }: FilterBarProps) {
  const allSelected = GROUP_KEYS.every((group) => activeGroups.has(group));
  return (
    <div className="group-filter" role="group" aria-label="Filter events by group">
      <button
        type="button"
        className={`group-chip${allSelected ? " on" : ""}`}
        aria-pressed={allSelected}
        onClick={onToggleAll}
      >
        All
      </button>
      {GROUP_KEYS.map((key) => (
        <button
          key={key}
          type="button"
          className={`group-chip${activeGroups.has(key) ? " on" : ""}`}
          aria-pressed={activeGroups.has(key)}
          onClick={() => onToggleGroup(key)}
        >
          <span
            className="catdot"
            aria-hidden="true"
            style={{ background: meta.groupColors[key] }}
          />
          {meta.groupLabels[key]}
        </button>
      ))}
    </div>
  );
}
