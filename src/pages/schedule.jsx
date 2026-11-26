import React, { useState,useEffect } from "react";
import { Link } from "react-router-dom";
import { scheduleHierarchy, talks } from "../data/talks";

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


const talksById = new Map(talks.map((t) => [t.id, t]));
// Helper to extract clean publication venue tag(s)
const getPublicationDetails = (subTalk) => {
  // Merge data from scheduleHierarchy and detailed talks list
  const detailed = talksById.get(subTalk.id) || {};
  const talk = { ...detailed, ...subTalk };

  // 1. Array of structured publication objects: [{ name, url }]
  if (Array.isArray(talk.publications) && talk.publications.length > 0) {
    return talk.publications.map((p) => ({
      name: typeof p === "string" ? p : p.name || p.venue,
      url: typeof p === "object" ? p.url || p.link || "" : "",
    }));
  }

  // 2. Separate publicationVenues and publicationUrls arrays
  if (Array.isArray(talk.publicationVenues) && talk.publicationVenues.length > 0) {
    const urls = Array.isArray(talk.publicationUrls)
      ? talk.publicationUrls
      : [talk.publicationUrl].filter(Boolean);

    return talk.publicationVenues.map((venue, idx) => ({
      name: venue,
      url: urls[idx] || (urls.length === 1 && talk.publicationVenues.length === 1 ? urls[0] : ""),
    }));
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
    // If multiple URLs exist in an array or comma-separated
    let url = "";
    if (Array.isArray(talk.publicationUrls)) {
      url = talk.publicationUrls[idx] || "";
    } else if (venues.length === 1) {
      url = fallbackUrl;
    } else {
      url = fallbackUrl;
    }
    return { name: venue, url };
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
  
  const activeDayData =
    scheduleHierarchy.find((d) => d.id === activeDayId) || scheduleHierarchy[0];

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

    // --- 3. Keynotes & Panels (Single Event Card) ---
    if (item.category === "keynote" || item.category === "panel") {
      return (
        <div
          key={item.id}
          className="bg-white rounded-xl border border-slate-200/90 border-l-[4px] border-l-[#ea580c] p-4 sm:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-md transition-all duration-200"
        >
          {/* Main Time | Title Row */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-2">
            <div className="flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-4 flex-1 min-w-0">
              <span className="font-mono sm:font-sans font-bold text-[#06152c] text-sm sm:text-base whitespace-nowrap pt-0.5">
                {item.time}
              </span>
              <span className="hidden sm:inline-block w-[1px] h-5 bg-slate-300 mt-1"></span>
              <div className="flex-1 min-w-0">
                <h3
                  className="font-serif text-lg sm:text-xl font-semibold text-[#06152c] leading-snug"
                  style={{ fontFamily: "'Libre Caslon Text', Georgia, serif" }}
                >
                  {item.category === "panel" ? (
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
                {/* Presenter / Panelists */}
                {item.speaker && (
                  <p className="text-base text-slate-700 mt-2 font-normal leading-relaxed">
                    {item.speaker}
                  </p>
                )}
              </div>
            </div>
            {/* Right Side in Keynote/Panel card */}
            <div className="flex flex-wrap sm:flex-col sm:items-end items-center gap-2 shrink-0">
              {item.track && (
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 border border-amber-300 shadow-xs">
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



          {/* Link to Panel Discussion Page in the Panel Discussion Card */}
          {item.category === "panel" && (
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
              <Link
                to={item.link || "/panel_discussion"}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0e6ba8] hover:text-[#0a4b75] hover:underline group"
              >
                <span>View Panel Discussion details</span>
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </Link>
            </div>
          )}
        </div>
      );
    }

    // --- 4. Main Session Card with Indented Sub-Talks Inside ---
    return (
      <div
        key={item.id}
        className="bg-white rounded-xl border border-slate-200/90 border-l-[4px] border-l-[#ea580c] p-4 sm:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-md transition-all duration-200"
      >
        {/* Session Track Tag */}
        {/* Prominent Track Eyebrow Badge */}
        {/* Session Main Row: Time | Session Details */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-4 pb-3 border-b border-slate-100">
          {/* Time Column */}
          <span className="font-mono sm:font-sans font-bold text-[#06152c] text-sm sm:text-base whitespace-nowrap pt-0.5">
            {item.time}
          </span>
          <span className="hidden sm:inline-block w-[1px] h-5 bg-slate-300 mt-1"></span>

          {/* Main Content Area */}
          <div className="flex-1 min-w-0 space-y-2">
            {/* Row 1: Session Title (left) & Track Tag (right) */}
            <div className="flex items-start justify-between gap-3">
              <h3
                className="font-serif text-lg sm:text-xl font-semibold text-[#06152c] leading-snug flex-1 min-w-0"
                style={{ fontFamily: "'Libre Caslon Text', Georgia, serif" }}
              >
                {item.title}
              </h3>

              {item.track && (
                <span className="shrink-0 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-2 py-[2.5px] rounded-md bg-amber-100 text-amber-900 border border-amber-300 shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0"></span>
                  {item.track}
                </span>
              )}
            </div>

            {/* Row 2: Session Chair (left) & Venue (right) - Perfectly Inline */}
            {(item.chair || item.venue) && (
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                {/* Left: Session Chair */}
                {item.chair ? (
                  <div className="text-slate-600 flex flex-wrap items-center gap-1.5">
                    <span className="font-semibold text-slate-500">Session Chair:</span>
                    {item.chairWebsite &&
                      item.chairWebsite !== "TBA" &&
                      item.chairWebsite.trim() !== "" ? (
                      <a
                        href={
                          item.chairWebsite.startsWith("http")
                            ? item.chairWebsite
                            : `https://${item.chairWebsite}`
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium text-[#0e6ba8] hover:underline"
                      >
                        {item.chair}
                      </a>
                    ) : (
                      <span>{item.chair}</span>
                    )}
                  </div>
                ) : (
                  <div />
                )}

                {/* Right: Venue */}
                {item.venue && (
                  <div className="text-slate-500 flex items-center gap-1.5 shrink-0 ml-auto">
                    <SleekPinIcon />
                    <span>{item.venue}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sub-Talks Nested Inside This Card */}
        {item.talks && item.talks.length > 0 ? (
          <div className="mt-4 space-y-4 pl-2 sm:pl-5 border-l-2 border-slate-200 sm:ml-2">
            {item.talks.map((subTalk) => {
              const pubItems = getPublicationDetails(subTalk);

              return (
                <div
                  key={subTalk.id}
                  className="flex items-start justify-between gap-3 group pt-1"
                >
                  <div className="flex flex-col sm:flex-row items-start gap-1.5 sm:gap-4 flex-1 min-w-0">
                    {/* Sub-timing tag */}
                    <span className="font-mono text-xs sm:text-sm font-semibold text-[#0e6ba8] whitespace-nowrap px-1.5 py-0.5 bg-blue-50 sm:bg-transparent rounded sm:rounded-none">
                      {subTalk.time}
                    </span>

                    <div className="flex-1 min-w-0">
                      {/* Sub-talk Two-Column Header: Title (left) & Tag(s) (pinned top-right) */}
                      <div className="flex items-start justify-between gap-3 sm:gap-4 mb-1">
                        <Link
                          to={`/schedule/${subTalk.id}`}
                          state={{ from: "schedule" }}
                          className="font-serif text-base sm:text-lg font-medium text-[#06152c] hover:text-[#0e6ba8] hover:underline leading-snug flex-1 min-w-0"
                          style={{
                            fontFamily: "'Libre Caslon Text', Georgia, serif",
                          }}
                        >
                          {subTalk.title}
                        </Link>

                        {/* Pinned publication tags */}
                        {pubItems.length > 0 && (
                          <div className="flex flex-wrap items-center justify-end gap-1.5 shrink-0 mt-0.5">
                            {pubItems.map((pub, pubIdx) => {
                              const hasLink = Boolean(pub.url && pub.url.trim());

                              if (hasLink) {
                                return (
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
                                );
                              }

                              return (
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

                      {/* Presenter & Affiliation */}
                      {(subTalk.speaker || subTalk.presenter) && (
                        <p className="text-base text-slate-700 font-normal mt-0.5 leading-relaxed">
                          {subTalk.speaker || subTalk.presenter}
                          {subTalk.affiliation && (
                            <span className="text-slate-500">
                              {" "}
                              · {subTalk.affiliation}
                            </span>
                          )}
                        </p>
                      )}

                      {/* Mobile Venue */}
                      {(subTalk.venue || item.venue) && (
                        <p className="text-xs sm:text-sm text-slate-500 mt-1 flex sm:hidden items-center gap-1">
                          <SleekPinIcon />
                          <span>{subTalk.venue || item.venue}</span>
                        </p>
                      )}
                    </div>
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
      </div >
    );
  };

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
