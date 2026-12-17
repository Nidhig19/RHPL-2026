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
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
);
const SleekMicIcon = ({ className = "w-5 h-5 text-[#0e6ba8] shrink-0" }) => (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="1.8"
        strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <rect x="9" y="2" width="6" height="12" rx="3" />
        <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
        <path d="M12 18v4" />
        <path d="M8 22h8" />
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

const allTalks = [...talks, ...trackBTalks];
const talksById = new Map(allTalks.map((t) => [t.id, t]));

const getPublicationDetails = (subTalk) => {
    const detailed = talksById.get(subTalk.id) || {};
    const talk = { ...detailed, ...subTalk };

    if (Array.isArray(talk.publications) && talk.publications.length > 0) {
        return talk.publications.map((p) => ({
            name: typeof p === "string" ? p : p.name || p.venue,
            url: typeof p === "object" ? p.url || p.link || "" : "",
        }));
    }

    if (Array.isArray(talk.publicationVenues) && talk.publicationVenues.length > 0) {
        const urls = Array.isArray(talk.publicationUrls)
            ? talk.publicationUrls
            : [talk.publicationUrl].filter(Boolean);

        return talk.publicationVenues.map((venue, idx) => ({
            name: venue,
            url:
                urls[idx] ||
                (urls.length === 1 && talk.publicationVenues.length === 1 ? urls[0] : ""),
        }));
    }

    const raw = talk.publishedAt || talk.publicationDetails;
    if (!raw || !raw.trim()) return [];
    if (raw.toLowerCase().includes("unpublished")) {
        return [{ name: "New Ideas", url: "" }];
    }

    const venues = raw
        .split(/[,;]\s*(?=[A-Za-z])/)
        .map((s) => s.trim())
        .filter(Boolean);

    const fallbackUrl =
        typeof talk.publicationUrl === "string" ? talk.publicationUrl : "";

    return venues.map((venue, idx) => {
        let url = "";
        if (Array.isArray(talk.publicationUrls)) {
            url = talk.publicationUrls[idx] || "";
        } else if (Array.isArray(talk.publicationUrl)) {
            url = talk.publicationUrl[idx]?.url || "";
        } else {
            url = fallbackUrl;
        }
        return { name: venue, url };
    });
};
const getValidWebsiteUrl = (url = "") => {
    const trimmed = String(url).trim();
    if (!trimmed || trimmed.toUpperCase() === "TBA") return "";
    return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
};
// Replace normalizeTime + trackBByDayAndTime (lines 171-181) with:
const parseTimeRange = (t = "") => {
    const match = t.match(/(\d{1,2}):(\d{2})\s*[\u2013\u2014-]\s*(\d{1,2}):(\d{2})/);
    if (!match) return null;
    return {
        start: Number(match[1]) * 60 + Number(match[2]),
        end: Number(match[3]) * 60 + Number(match[4]),
    };
};

const trackBByDay = trackBSchedule.reduce((acc, day) => {
    acc[day.id] = day.blocks.flatMap((block) =>
        block.items.map((item) => ({
            ...item,
            _isTrackB: true,
            _range: parseTimeRange(item.time),
        }))
    );
    return acc;
}, {});

let scheduleMemory = {
    dayId: null,
    trackBActiveSlots: {},
    scrollY: 0,
};

const Schedule = () => {
    const [activeDayId, setActiveDayId] = useState(
        scheduleMemory.dayId || scheduleHierarchy[0]?.id || "day-1"
    );
    const [trackBSlots, setTrackBSlots] = useState(
        scheduleMemory.trackBActiveSlots || {}
    );

    const activeDayData =
        scheduleHierarchy.find((d) => d.id === activeDayId) || scheduleHierarchy[0];

    const handleDayChange = (id) => {
        setActiveDayId(id);
        scheduleMemory.dayId = id;
        scheduleMemory.scrollY = 0;
    };

    const setSlotTrack = (slotId, showTrackB) => {
        setTrackBSlots((prev) => {
            const next = { ...prev, [slotId]: showTrackB };
            scheduleMemory.trackBActiveSlots = next;
            return next;
        });
    };

    useEffect(() => {
        if (scheduleMemory.scrollY > 0) {
            window.scrollTo(0, scheduleMemory.scrollY);
        }

        return () => {
            scheduleMemory.scrollY = window.scrollY;
            scheduleMemory.dayId = activeDayId;
            scheduleMemory.trackBActiveSlots = trackBSlots;
        };
    }, [activeDayId, trackBSlots]);

    const renderItem = (rhplItem) => {
        // --- 1. Coffee Breaks ---
        if (rhplItem.category === "break") {
            return (
                <div
                    key={rhplItem.id}
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-3.5 px-4 border rounded-lg text-slate-800 text-sm sm:text-base gap-2 bg-slate-50 border-slate-200 hover:bg-slate-100/80 hover:shadow-md transition-all duration-200"
                >
                    <div className="font-mono font-bold text-sm sm:text-base text-[#06152c] whitespace-nowrap">
                        {rhplItem.time}
                    </div>
                    <div className="flex-1 flex flex-wrap items-center gap-2 font-medium text-sm sm:text-base">
                        <CoffeeIcon />
                        <span className="font-medium text-[#06152c]">{rhplItem.title}</span>
                    </div>
                    {rhplItem.venue && (
                        <div className="text-xs sm:text-sm text-slate-500 font-normal flex items-center gap-1.5 sm:ml-auto">
                            <SleekPinIcon />
                            <span>{rhplItem.venue}</span>
                        </div>
                    )}
                </div>
            );
        }

        // --- 2. Meals ---
        if (rhplItem.category === "meal") {
            return (
                <div
                    key={rhplItem.id}
                    className="relative overflow-hidden bg-gradient-to-r from-amber-50/80 via-orange-50/60 to-amber-50/80 border-y-2 border-orange-200/80 py-4 px-5 my-2 shadow-[0_2px_10px_rgba(234,88,12,0.04)]"
                >
                    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <span className="font-mono font-bold text-xs sm:text-sm text-[#ea580c] bg-white border border-orange-200 px-3 py-1 rounded-md shadow-xs">
                                {rhplItem.time}
                            </span>
                        </div>

                        <div className="flex-1 min-w-0 flex items-center gap-2.5 lg:ml-4">
                            <div className="w-8 h-8 rounded-full bg-white border border-orange-200/90 flex items-center justify-center text-[#ea580c] shadow-xs shrink-0">
                                <MealIcon />
                            </div>
                            <h4 className="font-serif font-bold text-[#06152c] text-base sm:text-lg [text-wrap:pretty]">
                                {rhplItem.title}
                            </h4>
                        </div>

                        {rhplItem.venue && (
                            rhplItem.link ? (
                                <a
                                    href={rhplItem.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs sm:text-sm text-slate-600 hover:text-[#ea580c] hover:border-orange-300 underline decoration-orange-300/70 underline-offset-2 font-medium flex items-center gap-1.5 shrink-0 bg-white/70 hover:bg-white border border-orange-100 px-2.5 py-1 rounded-md transition-colors"
                                >
                                    <SleekPinIcon />
                                    <span>{rhplItem.venue}</span>
                                </a>
                            ) : (
                                <div className="text-xs sm:text-sm text-slate-600 font-medium flex items-center gap-1.5 shrink-0 bg-white/70 border border-orange-100 px-2.5 py-1 rounded-md">
                                    <SleekPinIcon />
                                    <span>{rhplItem.venue}</span>
                                </div>
                            )
                        )}
                    </div>
                </div>
            );
        }


        // --- 3. Ceremonies ---
        if (rhplItem.category === "ceremony") {
            return (
                <div
                    key={rhplItem.id}
                    className={`flex flex-col sm:flex-row items-start sm:items-center justify-between py-3.5 px-4 bg-white border border-slate-200 border-l-[4px] ${rhplItem.borderTheme === "blue" ? "border-l-[#0e6ba8]" : "border-l-[#ea580c]"
                        } rounded-xl text-slate-800 text-sm sm:text-base gap-2 hover:shadow-md transition-all duration-200`}
                >
                    <div className="font-mono font-bold text-sm sm:text-base text-[#06152c] whitespace-nowrap">
                        {rhplItem.time}
                    </div>
                    <div className="flex-1 flex flex-wrap items-center gap-2 font-medium text-sm sm:text-base">
                        <CeremonyIcon />
                        <span className="font-bold text-[#06152c]">{rhplItem.title}</span>
                    </div>
                    {rhplItem.venue && (
                        <div className="text-xs sm:text-sm text-slate-500 font-normal flex items-center gap-1.5 sm:ml-auto">
                            <SleekPinIcon />
                            <span>{rhplItem.venue}</span>
                        </div>
                    )}
                </div>
            );
        }

        // // --- 4. Keynotes ---
        // if (rhplItem.category === "keynote") {
        //     return (
        //         <div
        //             key={rhplItem.id}
        //             className="bg-white rounded-xl border border-slate-200/90 border-l-[4px] border-l-[#0e6ba8] p-4 sm:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-md transition-all duration-200"
        //         >
        //             <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-2">
        //                 <div className="flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-4 flex-1 min-w-0">
        //                     <span className="font-mono sm:font-sans font-bold text-[#06152c] text-sm sm:text-base whitespace-nowrap pt-0.5">
        //                         {rhplItem.time}
        //                     </span>
        //                     <span className="hidden sm:inline-block w-[1px] h-5 bg-slate-300 mt-1"></span>
        //                     <div className="flex-1 min-w-0">
        //                         <h3
        //                             className="font-serif text-lg sm:text-xl font-semibold text-[#06152c] leading-snug"
        //                             style={{ fontFamily: "'Libre Caslon Text', Georgia, serif" }}
        //                         >
        //                             {rhplItem.title}
        //                         </h3>
        //                         {rhplItem.speaker && (
        //                             <p className="text-base text-slate-700 mt-2 font-normal leading-relaxed">
        //                                 {rhplItem.speaker}
        //                             </p>
        //                         )}
        //                     </div>
        //                 </div>
        //                 <div className="flex flex-wrap sm:flex-col sm:items-end items-center gap-2 shrink-0">
        //                     {rhplItem.track && (
        //                         <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-amber-100 text-amber-900 border border-amber-300 shadow-xs">
        //                             <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0"></span>
        //                             {rhplItem.track}
        //                         </span>
        //                     )}
        //                     {rhplItem.venue && (
        //                         <div className="text-xs sm:text-sm text-slate-500 flex items-center gap-1.5 pt-0.5">
        //                             <SleekPinIcon />
        //                             <span>{rhplItem.venue}</span>
        //                         </div>
        //                     )}
        //                 </div>
        //             </div>
        //         </div>
        //     );
        // }

        // --- 5. Main Session & Panel Card ---
        const rhplRange = parseTimeRange(rhplItem.time);
        const parallelTrackB =
            (rhplItem.category !== "keynote" &&
                rhplRange &&
                trackBByDay[activeDayId]?.find(
                    (tb) =>
                        tb._range &&
                        rhplRange.start < tb._range.end &&
                        tb._range.start < rhplRange.end
                )) ||
            null;
        const hasParallel = Boolean(parallelTrackB);
        const isShowingTrackB = hasParallel && Boolean(trackBSlots[rhplItem.id]);

        const activeItem = isShowingTrackB ? parallelTrackB : rhplItem;
        const isPanel = activeItem.category === "panel";
        const isKeynote = activeItem.category === "keynote";


        // Detect blended sessions ("Track B in RHPL" or "RHPL in Track B")
        const trackText = (activeItem.track || "").toLowerCase();
        const isTrackBInRhpl = !hasParallel && trackText.includes("track b in rhpl");
        const isRhplInTrackB = !hasParallel && trackText.includes("rhpl in track b");
        const isBlended =
            !hasParallel &&
            (isTrackBInRhpl || isRhplInTrackB || trackText.includes("blended"));

        // Blue theme for Track B content: toggled to Track B, or a "Track B in RHPL" blended card
        const useBlueTheme = isShowingTrackB || isTrackBInRhpl || isKeynote;

        // Left pill label in the top strip
        const leftStripLabel = hasParallel
            ? "Parallel Sessions"
            : isBlended || isKeynote
                ? "Unified Session"
                : isPanel
                    ? "Panel Session"
                    : "Workshop Session";

        // Right pill label for non-parallel cards (defaults to "RHPL")
        const singleTrackLabel = isKeynote
            ? activeItem.track?.trim() || "FSTTCS"
            : isTrackBInRhpl
                ? "Track B"
                : isRhplInTrackB
                    ? "RHPL"
                    : activeItem.track?.trim() || "RHPL";

        const cardSurfaceClass = useBlueTheme
            ? "bg-white border-slate-200/90 border-l-[#0e6ba8]"
            : "bg-white border-slate-200/90 border-l-[#ea580c]";

        return (
            <div
                key={rhplItem.id}
                className={`rounded-xl border border-l-[4px] ${cardSurfaceClass} overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-md transition-all duration-200`}
            >
                {/* INSIDE CARD TOP STRIP: Shown on all session & panel cards, color-matched to left border */}
                <div
                    className={`flex flex-wrap items-center justify-between gap-2.5 px-4 sm:px-6 py-2.5 border-b transition-colors duration-200 ${useBlueTheme
                        ? "bg-sky-50/90 border-sky-200/80"
                        : "bg-orange-50/85 border-orange-200/80"
                        }`}
                >
                    {/* Left Pill */}
                    <span
                        className={`font-mono text-xs sm:text-sm font-semibold px-2.5 py-1 rounded-md border transition-colors duration-200 ${useBlueTheme
                            ? "bg-white/90 text-[#0e6ba8] border-sky-200"
                            : "bg-white/90 text-[#9a3412] border-orange-200"
                            }`}
                    >
                        {leftStripLabel}
                    </span>


                    {/* Right Control: Track Switcher (if parallel) OR Track Pill (RHPL / Blended) */}
                    {hasParallel ? (
                        <div
                            role="group"
                            aria-label={`Select session track for ${rhplItem.time}`}
                            className={`grid grid-cols-2 items-center p-0.5 rounded-lg border shadow-2xs shrink-0 transition-colors duration-200 ${useBlueTheme
                                ? "bg-sky-100/70 border-sky-200/90"
                                : "bg-orange-100/70 border-orange-200/90"
                                }`}
                        >
                            <button
                                type="button"
                                onClick={() => setSlotTrack(rhplItem.id, false)}
                                aria-pressed={!isShowingTrackB}
                                className={`inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${!isShowingTrackB
                                    ? "bg-[#ea580c] text-white shadow-2xs"
                                    : "text-slate-600 hover:text-[#06152c]"
                                    }`}
                            >
                                <span
                                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${!isShowingTrackB ? "bg-white" : "bg-[#ea580c]"
                                        }`}
                                />
                                <span>RHPL</span>
                            </button>

                            <button
                                type="button"
                                onClick={() => setSlotTrack(rhplItem.id, true)}
                                aria-pressed={isShowingTrackB}
                                className={`inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${isShowingTrackB
                                    ? "bg-[#0e6ba8] text-white shadow-2xs"
                                    : "text-slate-600 hover:text-[#06152c]"
                                    }`}
                            >
                                <span
                                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${isShowingTrackB ? "bg-white" : "bg-[#0e6ba8]"
                                        }`}
                                />
                                <span>Track B</span>
                            </button>
                        </div>
                    ) : (
                        /* Standalone RHPL / Blended Right Pill */
                        <span
                            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md shadow-2xs border ${useBlueTheme
                                ? "bg-[#0e6ba8] text-white border-[#0e6ba8]"
                                : "bg-white/90 text-[#9a3412] border-orange-200"
                                }`}
                        >
                            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${useBlueTheme ? "bg-white" : "bg-[#ea580c]"}`} />
                            <span>{singleTrackLabel}</span>
                        </span>

                    )}
                </div>

                {/* CARD BODY */}
                <div className="p-4 sm:p-6">
                    <div
                        className={`flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-4 pb-3 border-b ${useBlueTheme ? "border-sky-100" : "border-slate-100"
                            }`}
                    >
                        {/* Time Column */}
                        <span className="font-mono sm:font-sans font-bold text-[#06152c] text-sm sm:text-base whitespace-nowrap pt-0.5">
                            {activeItem.time}
                        </span>
                        <span className="hidden sm:inline-block w-[1px] h-5 bg-slate-300 mt-1"></span>

                        <div className="flex-1 min-w-0 space-y-1.5">
                            {/* Row 1: Title (left) & Venue Pin (right) */}
                            <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-2 sm:gap-3">
                                <h3
                                    className="font-serif text-lg sm:text-xl font-semibold text-[#06152c] leading-snug flex-1 min-w-0 [text-wrap:pretty]"
                                    style={{ fontFamily: "'Libre Caslon Text', Georgia, serif" }}
                                >
                                    {activeItem.title}
                                </h3>

                                {activeItem.venue && (
                                    <div className="text-xs sm:text-sm text-slate-500 flex items-center gap-1.5 whitespace-nowrap shrink-0 sm:pt-1">
                                        <SleekPinIcon />
                                        <span>{activeItem.venue}</span>
                                    </div>
                                )}
                            </div>

                            {/* Row 2: Session Chair / Moderator */}
                            {(activeItem.chair || activeItem.moderator) && (
                                <div className="text-xs sm:text-sm text-slate-600 flex flex-wrap items-center gap-1.5">
                                    <span className="font-semibold text-slate-500">
                                        {isPanel ? "Moderator:" : "Session Chair:"}
                                    </span>

                                    {(() => {
                                        const personName = isPanel ? activeItem.moderator : activeItem.chair;
                                        const personSite = isPanel
                                            ? activeItem.moderatorWebsite
                                            : activeItem.chairWebsite;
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
                                                {activeItem.affiliation && (
                                                    <span className="text-slate-500">
                                                        · {activeItem.affiliation}
                                                    </span>
                                                )}
                                            </>
                                        );
                                    })()}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sub-Talks / Panel Topic */}
                    {activeItem.talks && activeItem.talks.length > 0 ? (
                        <div className="mt-4 space-y-4 sm:ml-2 divide-y divide-slate-100 sm:divide-y-0">
                            {activeItem.talks.map((subTalk, idx) => {
                                const pubItems = getPublicationDetails(subTalk);

                                const renderPubTag = (pub, pubIdx, isMobile) => {
                                    const hasLink = Boolean(pub.url && pub.url.trim());
                                    return hasLink ? (
                                        <a
                                            key={pubIdx}
                                            href={pub.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={(e) => e.stopPropagation()}
                                            title={`View publication at ${pub.name}`}
                                            className={`inline-flex items-center gap-1 text-xs ${isMobile ? "px-2" : "px-2.5"} py-0.5 rounded-md font-sans font-medium bg-blue-50 text-[#0e6ba8] border border-blue-200 hover:bg-[#6ABBF1] hover:text-white hover:border-[#0e6ba8] transition-all duration-150 shrink-0 whitespace-nowrap group/tag`}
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
                                            className={`text-xs ${isMobile ? "px-2" : "px-2.5"} py-0.5 rounded-md font-sans font-medium bg-slate-100 text-slate-600 border border-slate-200 shrink-0 whitespace-nowrap`}
                                        >
                                            {pub.name}
                                        </span>
                                    );
                                };

                                // const showSubVenue =
                                //     subTalk.venue && subTalk.venue !== activeItem.venue;
                                const subVenue = (subTalk.venue || "").trim();
                                const showSubVenue =
                                    Boolean(subVenue) &&
                                    subVenue.toUpperCase() !== "TBA" &&
                                    subVenue !== (activeItem.venue || "").trim();

                                return (
                                    <div
                                        key={subTalk.id}
                                        className={`flex flex-col sm:flex-row ${isKeynote ? "sm:items-center" : "sm:items-start"} gap-2 sm:gap-4 min-w-0 group ${idx > 0 ? "pt-4 sm:pt-1" : "pt-0.5"}`}

                                    >
                                        {/* Left Column: Panel Icon OR Timestamp (stacks on top on mobile) */}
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
                                        ) : isKeynote ? (
                                            <div className="flex items-center sm:justify-center sm:w-[6.5rem] shrink-0" title="Invited Talk">
                                                <div className="inline-flex items-center gap-2 px-2.5 py-1 sm:p-1.5 rounded-lg bg-sky-50/90 border border-sky-200/80">
                                                    <SleekMicIcon />
                                                    <span className="sm:hidden text-xs font-semibold text-[#0e6ba8]">Invited Talk</span>
                                                </div>
                                            </div>
                                        ) : (

                                            subTalk.time && (
                                                <div className="flex items-center sm:block sm:w-[6.5rem] shrink-0">
                                                    <span className="font-mono text-xs sm:text-sm font-semibold text-[#0e6ba8] whitespace-nowrap px-2 py-0.5 bg-blue-50/80 border border-blue-100 sm:border-0 sm:px-0 sm:py-0 sm:bg-transparent rounded">
                                                        {subTalk.time}
                                                    </span>
                                                </div>
                                            )
                                        )}

                                        {/* Content */}
                                        <div className="flex-1 min-w-0 pl-3 sm:pl-5 border-l-2 border-slate-200">
                                            {/* Title (full width on mobile) + desktop-only tags */}
                                            <div className="flex items-start justify-between gap-3 lg:gap-8 mb-1">
                                                <Link
                                                    to={
                                                        isPanel
                                                            ? activeItem.link || "/panel_discussion"
                                                            : `/schedule/${subTalk.id}`
                                                    }
                                                    state={isPanel ? undefined : { from: "schedule" }}
                                                    className="font-serif text-[0.95rem] sm:text-base xl:text-lg font-medium text-[#06152c] hover:text-[#0e6ba8] hover:underline leading-snug flex-1 min-w-0 break-words [text-wrap:pretty]"

                                                    style={{
                                                        fontFamily: "'Libre Caslon Text', Georgia, serif",
                                                    }}
                                                >
                                                    {subTalk.title}
                                                </Link>

                                                {!isPanel && pubItems.length > 0 && (
                                                    <div className="hidden lg:flex flex-wrap items-center justify-end gap-1.5 shrink-0 max-w-[35%] mt-0.5">
                                                        {pubItems.map((pub, pubIdx) =>
                                                            renderPubTag(pub, pubIdx, false)
                                                        )}
                                                    </div>
                                                )}
                                            </div>

                                            {(subTalk.moderator ||
                                                subTalk.speaker) && (() => {
                                                    const talkMeta = talksById.get(subTalk.id) || {};
                                                    const mergedTalk = { ...talkMeta, ...subTalk };
                                                    const personName =
                                                        subTalk.moderator || subTalk.speaker;
                                                    const rawSite = subTalk.moderator
                                                        ? mergedTalk.moderatorWebsite
                                                        : mergedTalk.speakerWebsite;
                                                    const siteUrl = getValidWebsiteUrl(rawSite);

                                                    return (
                                                        <p className="text-sm sm:text-base text-slate-700 font-normal mt-1 leading-relaxed">
                                                            {subTalk.moderator && (
                                                                <span className="font-normal text-slate-600">
                                                                    Moderator:{" "}
                                                                </span>
                                                            )}
                                                            {siteUrl ? (
                                                                <a
                                                                    href={siteUrl}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    onClick={(e) => e.stopPropagation()}
                                                                    className="font-medium text-[#0e6ba8] hover:underline"
                                                                >
                                                                    {personName}
                                                                </a>
                                                            ) : (
                                                                <span>{personName}</span>
                                                            )}
                                                            {subTalk.affiliation && (
                                                                <span className="text-slate-500">
                                                                    {" "}
                                                                    · {subTalk.affiliation}
                                                                </span>
                                                            )}
                                                        </p>
                                                    );
                                                })()}

                                            {/* Mobile-only: publication tags + differing venue, below the speaker */}
                                            {((!isPanel && pubItems.length > 0) || showSubVenue) && (
                                                <div className="flex lg:hidden flex-wrap items-center gap-2 mt-2">
                                                    {!isPanel &&
                                                        pubItems.map((pub, pubIdx) =>
                                                            renderPubTag(pub, pubIdx, true)
                                                        )}
                                                    {showSubVenue && (
                                                        <span className="text-xs text-slate-500 inline-flex items-center gap-1">
                                                            <SleekPinIcon />
                                                            <span>{subTalk.venue}</span>
                                                        </span>
                                                    )}
                                                </div>
                                            )}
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
            </div>
        );
    };

    return (
        <main className="content">
            <div className="contain py-8 sm:py-10 space-y-2">
                <h1>Workshop Schedule</h1>
                <hr className="border-black pb-4" />

                <p className="text-[17px] mb-6 sm:mb-8 text-gray-700 leading-relaxed text-justify">
                    RHPL 2026 will run concurrently with {" "}
                    <a
                        className="underline font-semibold"
                        href="https://fsttcs.org.in/2026"
                        target="_blank"
                        rel="noreferrer"
                    >
                        FSTTCS 2026.
                    </a>{" "}
                    Some of its sessions will run in parallel with Track B of the conference, while others will run in unified Track B + RHPL sessions. The former type of sessions are labelled "Parallel Sessions" in (the top left of) the session cards below. The latter are labelled "Unified Sessions" with the additional label in (the top right of) the session cards, of the event (Track B/RHPL) in which the talks of the session have been accepted.
                    {/* Click on any talk title to view its details, including the talk abstract and the publication details. Since the workshop features talks on both published works as well as unpublished works, each talk below is annotated accordingly with the publication venue (to the right of the talk title) if the talk is based on a published work, and "New Ideas" if the talk is based on unpublished work. */}
                </p>

                {/* Responsive Segmented Day Tabs */}
                <div
                    className="flex justify-center"
                    style={{ marginTop: "2.0rem", marginBottom: "2.0rem" }}
                >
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
                                    <span className="block text-sm sm:text-base font-bold">
                                        {tab.label}
                                    </span>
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
                        {activeDayData.label}: {activeDayData.date} (
                        {activeDayData.weekday})
                    </h2>
                    <span className="text-xs sm:text-sm uppercase tracking-wider font-semibold text-gray-700 bg-gray-100 border border-gray-200 px-3 py-1 rounded w-fit">
                        All times in IST (UTC+5:30)
                    </span>
                </div>

                {/* Single-Column Schedule Blocks */}
                <div className="space-y-8 sm:space-y-10">
                    {activeDayData.blocks.map((block, blockIdx) => {
                        const filteredItems = block.items.filter(
                            (it) => !it.title.toLowerCase().includes("lunch")
                        );
                        return (
                            <React.Fragment key={blockIdx}>
                                <section className="space-y-4">
                                    <div className="flex items-center gap-2.5 border-b-2 border-slate-200 pb-2">
                                        {block.blockName.toLowerCase().includes("morning") ? (
                                            <SunIcon />
                                        ) : (
                                            <SunsetIcon />
                                        )}
                                        <h3 className="text-lg sm:text-xl font-bold text-[#06152c] tracking-wide uppercase">
                                            {block.blockName}
                                        </h3>
                                        <span className="text-xs sm:text-sm font-mono font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded ml-1 whitespace-nowrap shrink-0">
                                            {block.timeRange}
                                        </span>
                                    </div>

                                    <div className="space-y-5 pt-1">
                                        {filteredItems.map((item) => renderItem(item))}
                                    </div>
                                </section>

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

