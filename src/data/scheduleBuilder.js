// src/data/scheduleBuilder.js
// Joins a schedule layout (sessions holding talkIds + times) with a talk
// catalog (talk details keyed by ID) and returns the same shapes the pages
// already use:
//   schedule -> days > blocks > items, each session item with a full talks[] array
//   talks    -> flat list of scheduled talks, each with time and dateLabel
//
// An entry in talkIds can also be an inline object (e.g. a panel) for one-off
// items that shouldn't appear in the talks list.

export function buildSchedule(layout, catalog, sourceName = "schedule") {
  const warn = (msg) => console.warn(`[${sourceName}] ${msg}`);
  const talks = [];
  const used = new Set();

  const schedule = layout.map((day) => ({
    ...day,
    blocks: (day.blocks || []).map((block) => ({
      ...block,
      items: (block.items || []).map((item) => {
        if (!Array.isArray(item.talkIds)) return item;

        const { talkIds, times = [], ...session } = item;
        if (times.length !== talkIds.length) {
          warn(
            `"${session.title}" (${session.id}) has ${talkIds.length} talks but ${times.length} times`
          );
        }

        const sessionTalks = talkIds
          .map((entry, i) => {
            const time = times[i] ?? "TBA";

            // Inline one-off item (panel etc.): shown in the session only
            if (entry && typeof entry === "object") {
              return { ...entry, time };
            }

            const details = catalog[entry];
            if (!details) {
              warn(`talk ID "${entry}" in "${session.title}" is not in the catalog`);
              return null;
            }
            if (used.has(entry)) warn(`talk ID "${entry}" is scheduled more than once`);
            used.add(entry);

            const talk = { id: entry, ...details, time };
            talks.push({ ...talk, dateLabel: day.date });
            return talk;
          })
          .filter(Boolean);

        return { ...session, talks: sessionTalks };
      }),
    })),
  }));

  const unscheduled = Object.keys(catalog).filter((id) => !used.has(id));
  const hidden = [];
 unscheduled.forEach((id) => {
    const details = catalog[id];
    if (details.showOnAcceptedPage !== false) {
      talks.push({
        id,
        ...details,
        time: "TBA",
        dateLabel: "TBA",
      });
    } else {
      hidden.push(id);
    }
  });

  if (hidden.length) {
    warn(`in the catalog but not scheduled (hidden from the site): ${hidden.join(", ")}`);
  }

  return { schedule, talks };
}
