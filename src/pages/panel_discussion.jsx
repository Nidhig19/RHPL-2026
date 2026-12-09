

import React, { useEffect, useState } from "react";
import AddToCalendar from "./add_to_calendar";
// Speaker Portraits
import AshishImage from "../images/Ashish.jpg";
import SiddharthaImage from "../images/Siddhartha_linkedin.jpg";
import RanjitImage from "../images/Ranjit.jpg";
import SureshImage from "../images/Suresh_crop.jpg";
import SanjivaImage from "../images/Sanjiva.jpg"
import { scheduleHierarchy } from "../data/talks";

const PANEL_ID = "day-2-slot-9";

const panelDay = scheduleHierarchy.find(day =>
  day.blocks?.some(block => block.items?.some(item => item.id === PANEL_ID))
);

const panelSlot = panelDay?.blocks
  .flatMap(block => block.items ?? [])
  .find(item => item.id === PANEL_ID);



// Panelist Data
const panelists = [
  {
    name: "Siddhartha Gadgil",
    affiliation: "IISc Bengaluru, India",
    link: "https://math.iisc.ac.in/~gadgil/#",
    image: SiddharthaImage,
  },
  {
    name: "Suresh Jagannathan",
    affiliation: "Purdue University, USA",
    link: "https://www.cs.purdue.edu/homes/suresh/",
    // Nudges the crop down slightly so his collar is visible alongside his face
    objectPosition: "center 25%",
    image: SureshImage,
  },
  {
    name: "Ranjit Jhala",
    affiliation: "University of California, San Diego, USA",
    link: "https://ranjitjhala.github.io/",
    image: RanjitImage,
  },
  {
    name: "Sanjiva Prasad",
    affiliation: "IIT Delhi, India",
    link: "https://www.cse.iitd.ac.in/~sanjiva/",
    image: SanjivaImage,
  },
];


// Small inline icons (no extra dependencies)
const Icon = ({ path }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
    {path}
  </svg>
);

const icons = {
  calendar: <Icon path={<><rect x="3" y="4.5" width="18" height="16" rx="2" /><path d="M3 9.5h18M8 2.5v4M16 2.5v4" /></>} />,
  clock: <Icon path={<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>} />,
  pin: <Icon path={<><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>} />,
  layers: <Icon path={<><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /></>} />,
};

// Moderator Data
const moderator = {
  name: "Ashish Mishra",
  affiliation: "IIT Hyderabad, India",
  link: "https://aegis-iisc.github.io/",
  image: AshishImage,
};

// Section heading with a coloured accent bar
const SectionHeading = ({ color, children }) => (
  <div className="flex items-center gap-2.5">
    <span className="w-1 h-4 rounded-full inline-block" style={{ background: color }} />
    <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-600">
      {children}
    </h3>
  </div>
);

// One person card: uniform card with a fixed 4:5 rounded-rectangle portrait,
// so photos of different sizes and crops all line up neatly
// Card width: below md the cards sit in a strict 2-column grid (never 3 + 1);
// from md up it's one row of four, spread evenly so gaps shrink as the window narrows.
const cardWidth = "w-full max-w-[210px] md:w-[22%] md:max-w-[190px] xl:max-w-[230px]";

// Shared row layout for panelists and moderator, so the moderator card lines up with the first panelist
const peopleRow = "grid grid-cols-2 gap-x-4 gap-y-4 justify-items-center md:flex md:flex-wrap md:justify-between";

const toIstIso = (dateLabel = "", timeStr = "", part = "start") => {
  const rangeMatch = String(timeStr).match(
    /(\d{1,2}):(\d{2})\s*[\u2013\u2014-]\s*(\d{1,2}):(\d{2})/
  );
  const parsedDate = Date.parse(dateLabel);
  if (!rangeMatch || Number.isNaN(parsedDate)) return "";

  const d = new Date(parsedDate);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");

  const hh = String(
    part === "end" ? Number(rangeMatch[3]) : Number(rangeMatch[1])
  ).padStart(2, "0");
  const min = String(
    part === "end" ? Number(rangeMatch[4]) : Number(rangeMatch[2])
  ).padStart(2, "0");

  return `${yyyy}-${mm}-${dd}T${hh}:${min}:00+05:30`;
};
const PersonCard = ({ person, accent = "slate", badge }) => {
  const isModerator = accent === "orange";
  // Split into first name + surname so everyone's name breaks at the same place
  const [firstName, ...rest] = person.name.split(" ");
  const surname = rest.join(" ");
  return (
    <a
      href={person.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cardWidth} group flex flex-col items-center text-center bg-white rounded-2xl border p-2 pb-3 sm:p-3 sm:pb-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ${isModerator ? "border-orange-200 hover:border-orange-300" : "border-slate-200 hover:border-slate-300"
        }`}
    >
      {/* Portrait: fixed 4:5 frame, rounded corners, soft inner border */}
      <div className="relative w-full">
        <div
          className={`w-full aspect-[4/5] rounded-xl overflow-hidden ${isModerator ? "bg-orange-50" : "bg-slate-100"
            }`}
        >
          <img
            src={person.image}
            alt={person.name}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: person.objectPosition || "center 20%" }}
            className="group-hover:scale-[1.03] transition-transform duration-300"
            loading="lazy"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-black/5" />

        {/* Badge sits centred on the bottom edge of the photo */}
        {badge && (
          <span className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 whitespace-nowrap text-[10px] font-bold uppercase tracking-wider text-white bg-[#ea580c] rounded-full px-3 py-1 shadow-sm ring-2 ring-white">
            {badge}
          </span>
        )}
      </div>

      <p
        className={`${badge ? "mt-5" : "mt-3"} font-bold text-[#06152c] text-sm sm:text-base lg:text-lg leading-snug underline underline-offset-3 transition-colors ${isModerator
          ? "decoration-orange-200 group-hover:text-[#ea580c]"
          : "decoration-slate-300 group-hover:text-[#0e6ba8]"
          }`}
      >
        {/* Below 1384px every surname drops to its own line, so names are always 2 lines and
            affiliations line up; on wider screens there's room for one line each */}
        <span className="block min-[1384px]:inline whitespace-nowrap">{firstName}</span>
        <span className="hidden min-[1384px]:inline"> </span>
        <span className="block min-[1384px]:inline whitespace-nowrap">{surname}</span>
      </p>
      <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-snug">{person.affiliation}</p>
    </a>
  );
};

const Panel = () => {
  const [showTrackDetail, setShowTrackDetail] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 100);
  }, []);

  const details = [
    { label: "Date", value: "Dec 17, 2026", icon: icons.calendar },
    { label: "Time", value: panelSlot?.time || "TBA", icon: icons.clock },
    { label: "Venue", value: panelSlot?.venue || "TBA", icon: icons.pin },
    { label: "Track", value: "Unified Session", hoverValue: "Track B + RHPL", icon: icons.layers },
  ];
  const panelEventTalk = {
    id: PANEL_ID,
    title: "Panel Discussion: Formal Verification in the Age of AI",
    speaker: `${moderator.name} (Moderator)`,
    affiliation: moderator.affiliation,
    theme: "Formal Verification in the Age of AI",
    abstract:
      "Panelists: Siddhartha Gadgil, Suresh Jagannathan, Ranjit Jhala, Sanjiva Prasad. Moderator: Ashish Mishra.",
    venue: panelSlot?.venue || "TBA",
    startISO: toIstIso(panelDay?.date || "December 17, 2026", panelSlot?.time, "start"),
    endISO: toIstIso(panelDay?.date || "December 17, 2026", panelSlot?.time, "end"),
  };
  return (
    <main className="content">
      <div className="contain py-8 sm:py-10 space-y-8">
        {/* Page Title & Divider */}
        <div>
          <div className="relative">
            {/* Full-width title, like before; right padding leaves room for the button */}
            <h1 className="sm:pr-56">Panel Discussion</h1>
            <div className="mt-3 sm:mt-0 sm:absolute sm:top-2 sm:right-0">
              <AddToCalendar talk={panelEventTalk} />
            </div>
          </div>
          <hr className="border-black pb-4" />
        </div>

        <div className="grid grid-cols-2 xl:grid-cols-4 gap-2 sm:gap-3">
          {details.map(({ label, value, hoverValue, icon }) => {
            const isInteractive = Boolean(hoverValue);
            const isFlipped = isInteractive && showTrackDetail;

            return (
              <div
                key={label}
                role={isInteractive ? "button" : undefined}
                tabIndex={isInteractive ? 0 : undefined}
                aria-pressed={isInteractive ? showTrackDetail : undefined}
                onClick={
                  isInteractive ? () => setShowTrackDetail((prev) => !prev) : undefined
                }
                onKeyDown={
                  isInteractive
                    ? (e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setShowTrackDetail((prev) => !prev);
                      }
                    }
                    : undefined
                }
                title={isInteractive ? `${value} (${hoverValue})` : undefined}
                className={`group relative flex items-start sm:items-center gap-1.5 sm:gap-3 rounded-lg sm:rounded-xl border px-3 py-2 sm:px-3.5 sm:py-3 transition-all duration-200 select-none ${isInteractive ? "cursor-pointer" : ""
                  } ${isFlipped
                    ? "border-[#0e6ba8]/40 bg-sky-50/70"
                    : "border-slate-200 bg-slate-50/70"
                  } ${isInteractive
                    ? "[@media(hover:hover)]:hover:border-[#0e6ba8]/40 [@media(hover:hover)]:hover:bg-sky-50/70"
                    : ""
                  }`}
              >
                {/* Phones: small icon, top-aligned with the label */}
                <span
                  className={`sm:hidden flex-none mt-px text-[#0e6ba8] transition-transform duration-200 [&>svg]:w-3.5 [&>svg]:h-3.5 ${isFlipped ? "scale-110" : ""
                    } ${isInteractive ? "[@media(hover:hover)]:group-hover:scale-110" : ""
                    }`}
                >
                  {icon}
                </span>

                {/* Tablets and up: icon in a box */}
                <span
                  className={`hidden sm:flex flex-none w-9 h-9 rounded-lg border items-center justify-center transition-colors duration-200 ${isFlipped
                      ? "border-[#0e6ba8]/40 bg-[#0e6ba8] text-white"
                      : "bg-white border-slate-200 text-[#0e6ba8]"
                    } ${isInteractive
                      ? "[@media(hover:hover)]:group-hover:border-[#0e6ba8]/40 [@media(hover:hover)]:group-hover:bg-[#0e6ba8] [@media(hover:hover)]:group-hover:text-white"
                      : ""
                    }`}
                >
                  {icon}
                </span>

                {/* Label and value */}
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 leading-[14px] sm:leading-tight">
                    {label}
                  </p>

                  {isInteractive ? (
                    <div className="relative mt-0.5">
                      {/* Default state */}
                      <p
                        className={`text-[13px] sm:text-base font-semibold text-[#06152c] leading-snug sm:whitespace-nowrap transition-all duration-200 ${isFlipped
                            ? "opacity-0 -translate-y-1"
                            : "[@media(hover:hover)]:group-hover:opacity-0 [@media(hover:hover)]:group-hover:-translate-y-1"
                          }`}
                      >
                        {value}
                      </p>

                      {/* Toggled / Hovered state */}
                      <p
                        aria-hidden={!isFlipped}
                        className={`pointer-events-none absolute inset-0 text-[13px] sm:text-base font-semibold text-[#0e6ba8] leading-snug sm:whitespace-nowrap transition-all duration-200 ${isFlipped
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 translate-y-1 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0"
                          }`}
                      >
                        {hoverValue}
                      </p>
                    </div>
                  ) : (
                    <p className="mt-0.5 text-[13px] sm:text-base font-semibold text-[#06152c] leading-snug sm:whitespace-nowrap">
                      {value}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>


        {/* Theme Section */}
        <section className="space-y-3">
          <SectionHeading color="#0e6ba8">Theme</SectionHeading>
          <div className="w-full bg-gradient-to-r from-slate-50 via-sky-50/50 to-slate-50 border border-slate-200/90 rounded-xl px-6 py-5 sm:py-6 text-center shadow-2xs">
            <p className="text-xl sm:text-2xl font-bold text-[#06152c] tracking-tight leading-snug">
              Formal Verification in the Age of AI
            </p>
          </div>
        </section>

        {/* Panelists Section */}
        <section className="space-y-4">
          <SectionHeading color="#0e1b38">Panelists</SectionHeading>
          <div className={peopleRow}>
            {panelists.map((person) => (
              <PersonCard key={person.name} person={person} />
            ))}
          </div>
        </section>

        {/* Panel Moderator Section */}
        <section className="space-y-4">
          <SectionHeading color="#ea580c">Panel Moderator</SectionHeading>
          <div className={peopleRow}>
            <PersonCard person={moderator} accent="orange" badge="Moderator" />
          </div>
        </section>

        {/* Description Section
        <section className="space-y-3">
          <SectionHeading color="#475569">Description</SectionHeading>
          <div className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-4 sm:px-6 sm:py-5 shadow-2xs">
            <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              <p className="text-justify">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla odit minus nesciunt quibusdam earum illo non temporibus, numquam molestias, adipisci suscipit laudantium! Ab, praesentium. Perferendis nam corrupti nemo dolorum quia. Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt hic accusantium odio veritatis adipisci in deleniti mollitia eum. Aspernatur fuga eos quisquam rerum sequi hic? Facilis perferendis commodi fugit optio. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Natus ab aperiam quae inventore porro cumque incidunt asperiores, architecto unde distinctio maxime veniam. Mollitia ipsa aliquid tenetur, sunt laborum quidem excepturi. Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur aspernatur error accusamus quod, distinctio quis tenetur recusandae explicabo facere facilis necessitatibus odio veniam sed eaque incidunt nam fuga quisquam. Laudantium?
              </p>
            </div>
          </div>
        </section> */}


      </div>
    </main>
  );
};

export default Panel;

