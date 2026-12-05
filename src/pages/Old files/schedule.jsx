import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { scheduleHierarchy, talks } from "../data/talks";
import { trackBSchedule, trackBTalks } from "../data/trackBTalks";
// --- Sleek Single-Color Icons ---
const SunIcon = () => (
  <svg
    className="w-5 h-5 text-[#0e1b38] shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <circle cx="12" cy="12" r="5" />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l-1.42-1.42"
    />
  </svg>
);
const RoundtableSymposiumIcon = ({ className = "w-5 h-5 text-[#ea580c] shrink-0" }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    {/* Shared Roundtable / Dais Arc */}
    <path d="M4 17c1.5-3 5-5 8-5s6.5 2 8 5" />
    
    {/* 3 Interacting Heads */}
    <circle cx="6" cy="9" r="2.2" />
    <circle cx="12" cy="6.5" r="2.2" />
    <circle cx="18" cy="9" r="2.2" />

    {/* Conversational exchange lines connecting the speakers */}
    <path d="M8.2 8.5c1.1-.8 2.5-1.2 3.8-1.2s2.7.4 3.8 1.2" strokeDasharray="1 2" />
    <path d="M10 17.5h4" />
  </svg>
);

const CleanDiscussionIcon = ({ className = "w-5 h-5 text-[#ea580c] shrink-0" }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    {/* Left speech bubble */}
    <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z" />
    {/* Intersecting right speech bubble */}
    <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />
  </svg>
);

const PanelUsersIcon = ({ className = "w-5 h-5 text-[#ea580c] shrink-0" }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    {/* Primary foreground speaker */}
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />

    {/* Secondary group speaker behind */}
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const PanelGroupDiscussionIcon = ({ className = "w-5 h-5 text-[#ea580c] shrink-0" }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    viewBox="0 0 24 24"
  >
    {/* Dialogue bubble above center */}
    <path d="M8.5 3h7a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2l-2 2v-2h-3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
    <path d="M11 6h2" />

    {/* Center Speaker */}
    <circle cx="12" cy="13.5" r="2" />
    <path d="M9 21v-1.5a3 3 0 0 1 6 0V21" />

    {/* Left Speaker */}
    <circle cx="5.5" cy="14.5" r="1.8" />
    <path d="M2.5 21v-1a2.8 2.8 0 0 1 4.5-2.2" />

    {/* Right Speaker */}
    <circle cx="18.5" cy="14.5" r="1.8" />
    <path d="M17 17.8a2.8 2.8 0 0 1 4.5 2.2v1" />
  </svg>
);
const PanelDialogueIcon = () => (
  <svg
    className="w-5 h-5 text-[#ea580c] shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
    />
  </svg>
);

const PanelNodesIcon = () => (
  <svg
    className="w-5 h-5 text-[#0e6ba8] shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <circle cx="12" cy="6" r="2.2" />
    <circle cx="6.5" cy="17" r="2.2" />
    <circle cx="17.5" cy="17" r="2.2" />
    <path
      strokeLinecap="round"
      d="M10.8 7.9L7.7 15.1m5.5-7.2l3.1 7.2M8.7 17h6.6"
    />
  </svg>
);

const PodiumIcon = () => (
  <svg
    className="w-5 h-5 text-[#06152c] shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M5 8h14l-1.2 5H6.2L5 8zm3 5v6m8-6v6M6 19h12M9 5h6"
    />
  </svg>
);

const SleekMicIcon = () => (
  <svg
    className="w-7 h-5 text-[#ea580c] shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <rect x="9" y="2" width="6" height="11" rx="3" />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M5 10a7 7 0 0014 0M12 17v4m-4 0h8"
    />
  </svg>
);

const SunsetIcon = () => (
  <svg
    className="w-5 h-5 text-[#0e1b38] shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17 18a5 5 0 0 0-10 0m5-17v4M4.22 10.22l2.83 2.83m12.72-2.83-2.83 2.83M2 18h20M7 22h10"
    />
  </svg>
);

const CoffeeIcon = () => (
  <svg
    className="w-4 h-4 sm:w-5 sm:h-5 text-slate-500 shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8zM6 1v3M10 1v3M14 1v3"
    />
  </svg>
);

const MealIcon = () => (
  <svg
    className="w-4 h-4 sm:w-5 sm:h-5 text-slate-500 shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"
    />
  </svg>
);

const CeremonyIcon = () => (
  <svg
    className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600 shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 0 1 .665 6.479A11.952 11.952 0 0 0 12 20.055a11.952 11.952 0 0 0-6.824-2.998 12.078 12.078 0 0 1 .665-6.479L12 14zm-4 6v-7.5"
    />
  </svg>
);

const SleekPinIcon = () => (
  <svg
    className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-500 shrink-0"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const talksById = new Map([...talks, ...trackBTalks].map((t) => [t.id, t]));
const FSTTCS_2026_URL = "https://www.fsttcs.org.in/2026/";
const isFsttcs26 = (label = "") => /fsttcs\s*'?26/i.test(label);
const resolveVenueUrl = (venue, url) =>
  url || (isFsttcs26(venue) ? FSTTCS_2026_URL : "");

const getPublicationDetails = (subTalk) => {
  // Merge data from scheduleHierarchy/trackBSchedule and detailed talks list
  const detailed = talksById.get(subTalk.id) || {};
  const talk = { ...detailed, ...subTalk };

  // 1. Array of structured publication objects: [{ name, url }]
  if (Array.isArray(talk.publications) && talk.publications.length > 0) {
    return talk.publications.map((p) => {
      const name = typeof p === "string" ? p : p.name || p.venue;
      const rawUrl = typeof p === "object" ? p.url || p.link || "" : "";
      return { name, url: resolveVenueUrl(name, rawUrl) };
    });
  }

  // 2. Separate publicationVenues and publicationUrls arrays
  if (Array.isArray(talk.publicationVenues) && talk.publicationVenues.length > 0) {
    const urls = Array.isArray(talk.publicationUrls)
      ? talk.publicationUrls
      : [talk.publicationUrl].filter(Boolean);

    return talk.publicationVenues.map((venue, idx) => {
      const rawUrl =
        urls[idx] ||
        (urls.length === 1 && talk.publicationVenues.length === 1
          ? urls[0]
          : "");
      return { name: venue, url: resolveVenueUrl(venue, rawUrl) };
    });
  }

  // 3. Comma/semicolon-separated string in publishedAt
  const raw = talk.publishedAt || talk.publicationDetails;
  if (!raw || !raw.trim()) return [];
  if (raw.toLowerCase().includes("unpublished")) {
    return [{ name: "Unpublished", url: "" }];
  }

  const venues = raw
    .split(/[,;]\s*(?=[A-Za-z])/)
    .map((s) => s.trim())
    .filter(Boolean);

  const fallbackUrl = talk.publicationUrl || "";

  return venues.map((venue, idx) => {
    let url = "";
    if (Array.isArray(talk.publicationUrls)) {
      url = talk.publicationUrls[idx] || "";
    } else if (venues.length === 1) {
      url = fallbackUrl;
    } else {
      url = fallbackUrl;
    }
    return { name: venue, url: resolveVenueUrl(venue, url) };
  });
};

// --- Place this just above `const Schedule = () => {` ---
let scheduleMemory = {
  dayId: null,
  scrollY: 0,
};

const Schedule = () => {
  // 1. Initialize with the remembered day (or default to day-1)
  const [activeDayId, setActiveDayId] = useState(
    scheduleMemory.dayId || scheduleHierarchy[0]?.id || "day-1"
  );

  const baseDay =
  scheduleHierarchy.find((d) => d.id === activeDayId) || scheduleHierarchy[0];
const trackBDay = trackBSchedule.find((d) => d.id === baseDay.id);

const activeDayData = {
  ...baseDay,
  blocks: baseDay.blocks.map((block, bIdx) => {
    const tbItems = trackBDay?.blocks?.[bIdx]?.items || [];
    return {
      ...block,
      items: [...block.items, ...tbItems],
    };
  }),
};

  // 2. Remember day changes
  const handleDayChange = (id) => {
    setActiveDayId(id);
    scheduleMemory.dayId = id;
    scheduleMemory.scrollY = 0; // Reset scroll when manually switching tabs
  };

  // 3. Restore scroll on mount, and save scroll on unmount
  useEffect(() => {
    if (scheduleMemory.scrollY > 0) {
      window.scrollTo(0, scheduleMemory.scrollY);
    }

    return () => {
      // Saves exact scroll position right as you leave for a talk or panel page
      scheduleMemory.scrollY = window.scrollY;
      scheduleMemory.dayId = activeDayId;
    };
  }, [activeDayId]);
  // Helper to render individual item cards
  const renderItem = (item) => {
    // --- 1. Coffee Breaks & Meals ---
    if (item.category === "break") {
      return (
        <div
          key={item.id}
          className={`flex flex-col sm:flex-row items-start sm:items-center justify-between py-3.5 px-4 border rounded-lg text-slate-800 text-sm sm:text-base transition-colors gap-2 bg-slate-50 border-slate-200 hover:bg-slate-100/80 hover:shadow-md transition-all duration-200"
      `}
        >
          <div className="font-mono font-bold text-sm sm:text-base text-[#06152c] whitespace-nowrap">
            {item.time}
          </div>
          <div className="flex-1 flex flex-wrap items-center gap-2 font-medium text-sm sm:text-base">
            {item.category === "break" ? <CoffeeIcon /> : <MealIcon />}
            <span className="font-medium text-[#06152c]">{item.title}</span>
          </div>
          {item.venue && (
            <div className="text-xs sm:text-sm text-slate-500 font-normal flex items-center gap-1.5 sm:ml-auto">
              <SleekPinIcon />
              <span>{item.venue}</span>
            </div>
          )}
        </div>
      );
    }
    if (item.category === "meal") {
      return (
        <div
          key={item.id}
          className="relative overflow-hidden bg-gradient-to-r from-amber-50/80 via-orange-50/60 to-amber-50/80 border-y-2 border-orange-200/80 py-4 px-5 my-2 shadow-[0_2px_10px_rgba(234,88,12,0.04)]"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            {/* Time & Midday Tag */}
            <div className="flex items-center gap-3">
              <span className="font-mono font-bold text-xs sm:text-sm text-[#ea580c] bg-white border border-orange-200 px-3 py-1 rounded-md shadow-xs">
                {item.time}
              </span>
            </div>

            {/* Icon + Title */}
            <div className="flex-1 flex items-center gap-2.5 sm:ml-4">
              <div className="w-8 h-8 rounded-full bg-white border border-orange-200/90 flex items-center justify-center text-[#ea580c] shadow-xs shrink-0">
                <MealIcon />
              </div>
              <h4 className="font-serif font-bold text-[#06152c] text-base sm:text-lg">
                {item.title}
              </h4>
            </div>

            {/* Venue */}
            {item.venue && (
              <div className="text-xs sm:text-sm text-slate-600 font-medium flex items-center gap-1.5 shrink-0 bg-white/70 border border-orange-100 px-2.5 py-1 rounded-md">
                <SleekPinIcon />
                <span>{item.venue}</span>
              </div>
            )}
          </div>
        </div>
      );
    }
    // --- 2. Ceremonies ---
    if (item.category === "ceremony") {
      return (
        <div
          key={item.id}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-3.5 px-4 bg-white border border-slate-200 border-l-[4px] border-l-[#ea580c] rounded-r-lg text-slate-800 text-sm sm:text-base gap-2 hover:shadow-md transition-all duration-200 rounded-xl"
        >
          <div className="font-mono font-bold text-sm sm:text-base text-[#06152c] whitespace-nowrap">
            {item.time}
          </div>
          <div className="flex-1 flex flex-wrap items-center gap-2 font-medium text-sm sm:text-base">
            <CeremonyIcon />
            <span className="font-bold text-[#06152c]">{item.title}</span>
          </div>
          {item.venue && (
            <div className="text-xs sm:text-sm text-slate-500 font-normal flex items-center gap-1.5 sm:ml-auto">
              <SleekPinIcon />
              <span>{item.venue}</span>
            </div>
          )}
        </div>
      );
    }

    // --- 3. Keynotes Only (Single Event Card) ---
    if (item.category === "keynote") {
      return (
        <div
          key={item.id}
          style={{ borderLeftColor: "#0e6ba8" }}
          className="bg-white rounded-xl border border-slate-200/90 border-l-[4px] border-l-[#0e6ba8] p-4 sm:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-md transition-all duration-200"
        >
          {/* Main Time | Title Row */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 sm:gap-4">
            <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4 flex-1 min-w-0">
              {/* Mobile Top Bar: Time + Track Tag */}
              <div className="flex flex-wrap items-center justify-between gap-2 sm:block">
                <span className="font-mono sm:font-sans font-bold text-[#06152c] text-sm sm:text-base whitespace-nowrap pt-0.5">
                  {item.time}
                </span>
                {item.track && (
                  <span className="sm:hidden inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0"></span>
                    {item.track}
                  </span>
                )}
              </div>

              <span className="hidden sm:inline-block w-[1px] h-5 bg-slate-300 mt-1"></span>

              <div className="flex-1 min-w-0">
                <h3
                  className="font-serif text-lg sm:text-xl font-semibold text-[#06152c] leading-snug"
                  style={{ fontFamily: "'Libre Caslon Text', Georgia, serif" }}
                >
                  {item.title}
                </h3>
                {item.speaker && (
                  <p className="text-sm sm:text-base text-slate-700 mt-1.5 font-normal leading-relaxed">
                    {item.speaker}
                  </p>
                )}
              </div>
            </div>

            {/* Right Side in Keynote card (Desktop Track + Venue) */}
            <div className="flex flex-wrap sm:flex-col sm:items-end items-center gap-2 shrink-0 pt-1 sm:pt-0">
              {item.track && (
                <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 border border-amber-300 shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0"></span>
                  {item.track}
                </span>
              )}
              {item.venue && (
                <div className="text-xs sm:text-sm text-slate-500 flex items-center gap-1.5 pt-0.5">
                  <SleekPinIcon />
                  <span>{item.venue}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    // --- 4. Main Session & Panel Card with Indented Sub-Talks Inside ---
    const isPanel = item.category === "panel";

    return (
      <div
        key={item.id}
        className="bg-white rounded-xl border border-slate-200/90 border-l-[4px] border-l-[#ea580c] p-4 sm:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-md transition-all duration-200"
      >
        {/* Session / Panel Main Row: Time | Details */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4 pb-3.5 border-b border-slate-100">
          {/* Top Row on Mobile: Time (left) + Track Tag (right) | Desktop: Time Column only */}
          <div className="flex flex-wrap items-center justify-between gap-2 sm:block shrink-0">
            <span className="font-mono sm:font-sans font-bold text-[#06152c] text-sm sm:text-base whitespace-nowrap pt-0.5">
              {item.time}
            </span>

            {item.track && (
              <span className="sm:hidden inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-300">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0"></span>
                {item.track}
              </span>
            )}
          </div>

          <span className="hidden sm:inline-block w-[1px] h-5 bg-slate-300 mt-1"></span>

          {/* Main Content Area */}
          <div className="flex-1 min-w-0 space-y-2">
            {/* Row 1: Full-width Title on Mobile | Title (left) & Track Tag (right) on Desktop */}
            <div className="flex items-start justify-between gap-3">
              <h3
                className="font-serif text-[1.125rem] sm:text-xl font-semibold text-[#06152c] leading-snug flex-1 min-w-0"
                style={{ fontFamily: "'Libre Caslon Text', Georgia, serif" }}
              >
                {isPanel ? (
                  <Link
                    to={item.link || "/panel_discussion"}
                    className="hover:text-[#0e6ba8] hover:underline transition-colors"
                  >
                    {item.title}
                  </Link>
                ) : (
                  item.title
                )}
              </h3>

              {item.track && (
                <span className="hidden sm:inline-flex shrink-0 items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-2 py-[2.5px] rounded-md bg-amber-100 text-amber-900 border border-amber-300 shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0"></span>
                  {item.track}
                </span>
              )}
            </div>

            {/* Row 2: Session Chair / Moderator (left) & Venue (right) */}
            {(item.chair || item.moderator || item.venue) && (
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-xs sm:text-sm">
                {/* Left: Session Chair or Moderator */}
                {item.chair || item.moderator ? (
                  <div className="text-slate-600 flex flex-wrap items-center gap-1">
                    <span className="font-semibold text-slate-500">
                      {isPanel ? "Moderator:" : "Session Chair:"}
                    </span>

                    {(() => {
                      const personName = isPanel ? item.moderator : item.chair;
                      const personSite = isPanel ? item.moderatorWebsite : item.chairWebsite;
                      const hasSite =
                        personSite && personSite !== "TBA" && personSite.trim() !== "";

                      return (
                        <>
                          {hasSite ? (
                            <a
                              href={
                                personSite.startsWith("http")
                                  ? personSite
                                  : `https://${personSite}`
                              }
                              target="_blank"
                              rel="noreferrer"
                              className="font-medium text-[#0e6ba8] hover:underline"
                            >
                              {personName}
                            </a>
                          ) : (
                            <span>{personName}</span>
                          )}
                          {isPanel && item.affiliation && (
                            <span className="text-slate-500">· {item.affiliation}</span>
                          )}
                        </>
                      );
                    })()}
                  </div>
                ) : (
                  <div />
                )}

                {item.venue && (
                  <div className="text-slate-500 flex items-center gap-1.5 shrink-0 sm:ml-auto">
                    <SleekPinIcon />
                    <span>{item.venue}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sub-Talks / Panel Topic Nested Inside This Card */}
        {item.talks && item.talks.length > 0 ? (
          <div className="mt-4 space-y-4 sm:ml-2 divide-y divide-slate-100 sm:divide-y-0">
            {item.talks.map((subTalk, idx) => {
              const pubItems = getPublicationDetails(subTalk);

              return (
                <div
                  key={subTalk.id}
                  className={`flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4 flex-1 min-w-0 ${
                    idx > 0 ? "pt-4 sm:pt-1" : "pt-0.5"
                  }`}
                >
                  {/* Left Column: Panel Icon OR Timestamp */}
                  {isPanel ? (
                    <div
                      className="flex items-center sm:justify-center sm:w-[6.5rem] shrink-0 sm:-mt-1"
                      title="Panel Discussion"
                    >
                      <div className="inline-flex items-center gap-2 px-2.5 py-1 sm:p-1.5 rounded-lg bg-orange-50/90 border border-orange-200/80">
                        <PanelUsersIcon />
                        <span className="sm:hidden text-xs font-semibold text-[#ea580c]">
                          Panel Topic
                        </span>
                      </div>
                    </div>
                  ) : (
                    subTalk.time && (
                      <div className="flex items-center justify-between gap-2 sm:block sm:w-[6.5rem] shrink-0">
                        <span className="font-mono text-xs sm:text-sm font-semibold text-[#0e6ba8] whitespace-nowrap px-2 py-0.5 bg-blue-50/80 border border-blue-100 sm:border-0 sm:px-0 sm:py-0 sm:bg-transparent rounded">
                          {subTalk.time}
                        </span>
                      </div>
                    )
                  )}

                  {/* Vertical Divider (Desktop) + Content */}
                  <div className="flex-1 min-w-0 pl-3 sm:pl-5 border-l-2 border-slate-200">
                    {/* Title (Full width on mobile) & Desktop Publication Tags */}
                    <div className="flex items-start justify-between gap-3 sm:gap-4 mb-1">
                      <Link
                        to={isPanel ? item.link || "/panel_discussion" : `/schedule/${subTalk.id}`}
                        state={isPanel ? undefined : { from: "schedule" }}
                        className="font-serif text-sm sm:text-[0.95rem]font-medium text-[#06152c] hover:text-[#0e6ba8] hover:underline leading-snug flex-1 min-w-0"
                        style={{
                          fontFamily: "'Libre Caslon Text', Georgia, serif",
                        }}
                      >
                        {subTalk.title}
                      </Link>

                      {/* Desktop-only Publication Tags (pinned top-right) */}
                      {!isPanel && pubItems.length > 0 && (
                        <div className="hidden sm:flex flex-wrap items-center justify-end gap-1.5 shrink-0 mt-0.5">
                          {pubItems.map((pub, pubIdx) => {
                            const hasLink = Boolean(pub.url && pub.url.trim());
                            return hasLink ? (
                              <a
                                key={pubIdx}
                                href={pub.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                title={`View publication at ${pub.name}`}
                                className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-md font-sans font-medium bg-blue-50 text-[#0e6ba8] border border-blue-200 hover:bg-[#6ABBF1] hover:text-white hover:border-[#0e6ba8] transition-all duration-150 shrink-0 whitespace-nowrap group/tag"
                              >
                                <span>{pub.name}</span>
                                <svg
                                  className="w-2.5 h-2.5 opacity-70 group-hover/tag:opacity-100 transition-opacity"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                                  />
                                </svg>
                              </a>
                            ) : (
                              <span
                                key={pubIdx}
                                className="text-xs px-2.5 py-0.5 rounded-md font-sans font-medium bg-slate-100 text-slate-600 border border-slate-200 shrink-0 whitespace-nowrap"
                              >
                                {pub.name}
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Moderator (for Panel) OR Presenter (for Talks) & Affiliation */}
                    {(subTalk.moderator || subTalk.speaker || subTalk.presenter) && (
                      <p className="text-sm sm:text-base text-slate-700 font-normal mt-1 leading-relaxed">
                        {subTalk.moderator && (
                          <span className="font-normal text-slate-600">
                            Moderator:{" "}
                          </span>
                        )}
                        {subTalk.moderator || subTalk.speaker || subTalk.presenter}
                        {subTalk.affiliation && (
                          <span className="text-slate-500">
                            {" "}
                            · {subTalk.affiliation}
                          </span>
                        )}
                      </p>
                    )}

                    {/* Mobile-only Publication Tags & Venue Row (below speaker so title gets 100% width) */}
                    {(!isPanel && pubItems.length > 0) || (subTalk.venue && subTalk.venue !== item.venue) ? (
                      <div className="flex sm:hidden flex-wrap items-center gap-2 mt-2">
                        {!isPanel &&
                          pubItems.map((pub, pubIdx) => {
                            const hasLink = Boolean(pub.url && pub.url.trim());
                            return hasLink ? (
                              <a
                                key={pubIdx}
                                href={pub.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-md font-sans font-medium bg-blue-50 text-[#0e6ba8] border border-blue-200"
                              >
                                <span>{pub.name}</span>
                                <svg
                                  className="w-2.5 h-2.5 opacity-75"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                                  />
                                </svg>
                              </a>
                            ) : (
                              <span
                                key={pubIdx}
                                className="text-xs px-2 py-0.5 rounded-md font-sans font-medium bg-slate-100 text-slate-600 border border-slate-200"
                              >
                                {pub.name}
                              </span>
                            );
                          })}

                        {subTalk.venue && subTalk.venue !== item.venue && (
                          <span className="text-xs text-slate-500 inline-flex items-center gap-1">
                            <SleekPinIcon />
                            <span>{subTalk.venue}</span>
                          </span>
                        )}
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-base text-slate-400 italic mt-3 pl-2 sm:pl-5">
            Talks to be announced.
          </p>
        )}
      </div>
    );
  }
  return (
    <main className="content">
      {/* Matching Local Information's container padding */}
      <div className="contain py-8 sm:py-10 space-y-2">
        {/* Page Title & Divider */}
        <h1>Workshop Schedule</h1>
        <hr className="border-black pb-4" />

        {/* Intro text */}
        <p className="mb-6 sm:mb-8 text-gray-700 leading-relaxed">
          RHPL 2026 will be held at{" "}
          <a
            className="underline font-semibold"
            href="https://home.iitd.ac.in/"
            target="_blank"
            rel="noreferrer"
          >
            IIT Delhi, New Delhi Campus
          </a>{" "}
          as a co-located workshop of FSTTCS 2026. Click on any talk title to view
          its details, abstract, and publication references.
        </p>

        {/* Responsive Segmented Day Tabs */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className="grid grid-cols-1 sm:flex border border-gray-400 w-full sm:w-auto shadow-xs rounded-lg sm:rounded-none overflow-hidden">
            {scheduleHierarchy.map((tab, index) => {
              const isActive = activeDayId === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleDayChange(tab.id)}
                  className={`ease-in-out px-4 sm:px-8 py-2.5 sm:py-3 font-semibold text-sm sm:text-base transition-all cursor-pointer border-b sm:border-b-0 sm:border-r border-gray-300 sm:border-gray-400 text-center ${isActive
                    ? "bg-[#0e1b38] text-white"
                    : "bg-gray-200 text-[#0e1b38] hover:bg-gray-300"
                    } ${index === scheduleHierarchy.length - 1
                      ? "border-b-0 sm:border-r-0"
                      : ""
                    }`}
                >
                  <span className="block text-sm sm:text-base font-bold">{tab.label}</span>
                  <span
                    className={`block text-xs sm:text-sm font-normal mt-0.5 ${isActive ? "text-slate-200" : "text-gray-600"
                      }`}
                  >
                    {tab.date}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Day Subheading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-6 sm:mb-8 pb-3 border-b border-slate-200">
          <h2>
            {activeDayData.label} — {activeDayData.date} ({activeDayData.weekday})
          </h2>
          <span className="text-xs sm:text-sm uppercase tracking-wider font-semibold text-gray-700 bg-gray-100 border border-gray-200 px-3 py-1 rounded w-fit">
            All times in IST (UTC+5:30)
          </span>
        </div>

        {/* Morning / Afternoon / Evening Blocks with Lunch placed in between */}
        <div className="space-y-8 sm:space-y-10">
          {activeDayData.blocks.map((block, blockIdx) => {
            const filteredItems = block.items.filter(
              (it) => !it.title.toLowerCase().includes("lunch")
            );
            return (
              <React.Fragment key={blockIdx}>
                <section className="space-y-4">
                  {/* Block Header */}
                  <div className="flex items-center gap-2.5 border-b-2 border-slate-200 pb-2">
                    {block.blockName.toLowerCase().includes("morning") ? (
                      <SunIcon />
                    ) : (
                      <SunsetIcon />
                    )}
                    <h3 className="text-lg sm:text-xl font-bold text-[#06152c] tracking-wide uppercase">
                      {block.blockName}
                    </h3>
                    <span className="text-xs sm:text-sm font-mono font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded ml-1">
                      {block.timeRange}
                    </span>
                  </div>

                  {/* Items within the block */}
                  <div className="space-y-4 pt-1">
                    {filteredItems.map((item) => renderItem(item))}
                  </div>
                </section>

                {/* Lunch card placed directly in between morning and afternoon */}
                {blockIdx === 0 && activeDayData.lunch && (
                  <section aria-label="Lunch Break">
                    <div className="border-t-2 border-slate-200 mb-4"></div>
                    {renderItem(activeDayData.lunch)}
                    <div className="border-t-2 border-slate-200 mt-4"></div>
                  </section>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </main>
  );
};

export default Schedule;
