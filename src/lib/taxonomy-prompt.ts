import { CATEGORY_KEYS, GENRE_KEYS } from "./types";

/**
 * The category/genre vocabulary as explained to Claude, shared by the chat
 * and research system prompts so both agents map the same colloquial terms to
 * the same tags.
 */
export function taxonomyPromptSection(): string {
  return `Categories: ${CATEGORY_KEYS.join(", ")}.
Use TECH for in-person technology events in Barcelona: congresses, conferences, talks, workshops,
developer meetups, community gatherings, hackathons and startup or software events.
Include relevant tech congresses even when large; exclude online-only sessions, webinars,
job listings, grants and application deadlines. TECH maps to its own blue Tech filter, not Culture.
Creative arts, design and especially digital art/design are in scope: audiovisual and generative art,
immersive installations, interaction design, creative coding and art/technology crossovers.
Use GAL for art/design exhibitions, installations and arts-led festivals; IND for independent-space
programming; MUS for primarily musical performances; TECH for technical talks, creative-coding
workshops and meetups. Digital art is not automatically TECH; do not duplicate mixed events.
Music genre tags (MUS category only): ${GENRE_KEYS.join(", ")}.
Map colloquial music terms to those tags: techno / house / EDM / rave / trance -> electronic;
reggaeton / salsa / bachata -> latin; rap / trap -> hiphop; anything spanning several -> mixed.`;
}
