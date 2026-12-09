import React, { useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import MathText from "../components/MathText";
import { talks, scheduleHierarchy } from "../data/talks";
import { trackBTalks, trackBSchedule } from "../data/trackBTalks";
import { posters } from "../data/posters";
import AddToCalendar from "./add_to_calendar";
const FSTTCS_2026_URL = "https://www.fsttcs.org.in/2026/";

// Temporary: force Abstract and References to show "TBA" for every talk,
// regardless of what the data contains. Set to false to show real entries again.
const FORCE_TBA_ABSTRACT_AND_REFERENCES = false;

const normalize = (str = "") =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .trim();

const isFsttcs26 = (label = "") => /fsttcs\s*'?26/i.test(label);

const isPlaceholderAbstract = (text = "") =>
  !text ||
  !text.trim() ||
  text.trim().toLowerCase() === "tba" ||
  text.trim().toLowerCase().startsWith("abstract to be added");


const formatDoiUrl = (doi = "") => {
  const clean = String(doi).trim();
  if (!clean || clean.toUpperCase() === "NA") return "";
  if (clean.startsWith("http://") || clean.startsWith("https://")) return clean;
  const stripped = clean.replace(/^doi[:/]\s*/i, "");
  return `https://doi.org/${stripped}`;
};

const getValidWebsiteUrl = (url = "") => {
  const trimmed = String(url).trim();
  if (!trimmed || trimmed.toUpperCase() === "TBA") return "";
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
};

// Finds the scheduled slot for a talk. Matches by ID first; only if no ID
// matches does it fall back to the title (so several talks still titled "TBA",
// like the invited talks, never pick up each other's date and time).
const searchSchedule = (hierarchies, matches) => {
  for (const hierarchy of hierarchies) {
    if (!Array.isArray(hierarchy)) continue;
    for (const day of hierarchy) {
      for (const block of day.blocks || []) {
        for (const item of block.items || []) {
          if (matches(item)) {
            return {
              dateLabel: day.date,
              time: item.time,
              venue: item.venue,
              theme: item.theme,
            };
          }
          if (item.talks && Array.isArray(item.talks)) {
            for (const st of item.talks) {
              if (matches(st)) {
                return {
                  dateLabel: day.date,
                  time: st.time || item.time,
                  venue: st.venue || item.venue,
                  theme: st.theme || item.theme,
                };
              }
            }
          }
        }
      }
    }
  }
  return null;
};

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
const findInSchedule = (hierarchies, talkId, targetTitle) =>
  searchSchedule(
    hierarchies,
    (x) => x.id && normalize(x.id) === normalize(talkId)
  ) ||
  (targetTitle && targetTitle !== "tba"
    ? searchSchedule(
      hierarchies,
      (x) => x.title && normalize(x.title) === targetTitle
    )
    : null);
console.log("NEW talk_details loaded");
const TalkDetails = () => {
  const { talkId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      window.scrollTo({ top: 300, left: 0, behavior: "auto" });
    });
    return () => cancelAnimationFrame(frame);
  }, [location.key]);

  const fromProposals = location.state?.from === "proposals";

  // 1. Look up the talk or poster by ID (title as a fallback)
  const allRecords = [...talks, ...trackBTalks, ...posters];
  const talkRecord =
    allRecords.find((t) => t.id && normalize(t.id) === normalize(talkId)) ||
    allRecords.find((t) => t.title && normalize(t.title) === normalize(talkId));
  const targetTitle = normalize(talkRecord?.title || talkId);

  // 2. Look up scheduled slot in scheduleHierarchy or trackBSchedule
  const scheduleMatch = findInSchedule(
    [scheduleHierarchy, trackBSchedule],
    talkId,
    targetTitle
  );

  // Resolve abstract, treating placeholder text as "TBA"
  const resolvedAbstract = FORCE_TBA_ABSTRACT_AND_REFERENCES
    ? "TBA"
    : !isPlaceholderAbstract(talkRecord?.abstract)
      ? talkRecord.abstract
      : "TBA";

  // 3. Merge record + schedule slot into one talk object
  const talk =
    talkRecord || scheduleMatch
      ? {
        id: talkRecord?.id || talkId,
        title: talkRecord?.title || "Talk Details",
        speaker: talkRecord?.speaker || talkRecord?.presenter || "TBA",
        speakerWebsite:
          talkRecord?.speakerWebsite || "",
        affiliation: talkRecord?.affiliation || "TBA",
        type: talkRecord?.type,
        abstract: resolvedAbstract,
        publishedAt: talkRecord?.publishedAt,
        publicationUrl:
          talkRecord?.publicationUrl ||
          (isFsttcs26(talkRecord?.publishedAt) ? FSTTCS_2026_URL : ""),
        publications: talkRecord?.publications || [],
        references: FORCE_TBA_ABSTRACT_AND_REFERENCES
          ? ["TBA"]
          : Array.isArray(talkRecord?.references) &&
            talkRecord.references.length > 0
            ? talkRecord.references
            : ["TBA"],
        dateLabel: scheduleMatch?.dateLabel || talkRecord?.dateLabel,
        time: scheduleMatch?.time || talkRecord?.time,
        startISO: toIstIso(
          scheduleMatch?.dateLabel || talkRecord?.dateLabel,
          scheduleMatch?.time || talkRecord?.time,
          "start"
        ),
        endISO: toIstIso(
          scheduleMatch?.dateLabel || talkRecord?.dateLabel,
          scheduleMatch?.time || talkRecord?.time,
          "end"
        ),
        venue: scheduleMatch?.venue || talkRecord?.venue || "IIT Delhi",
        theme: scheduleMatch?.theme || talkRecord?.theme,
      }
      : null;

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(fromProposals ? "/accepted_proposals" : "/schedule");
    }
  };

  if (!talk) {
    return (
      <main className="content">
        <div className="contain px-6 py-8 sm:px-10 sm:py-10 paraLink">
          <h1>Talk Not Found</h1>
          <hr className="border-black pb-4" />
          <p>
            The requested presentation could not be found. Return to the{" "}
            <button
              type="button"
              onClick={handleBack}
              className="underline text-[#0e6ba8] cursor-pointer bg-transparent border-0 p-0"
            >
              {fromProposals ? "Accepted Proposals" : "Workshop Schedule"}
            </button>
            .
          </p>
        </div>
      </main>
    );
  }

  const resolvedPubUrl =
    talk.publicationUrl || (isFsttcs26(talk.publishedAt) ? FSTTCS_2026_URL : "");

  const validReferences = (talk.references || []).filter(
    (ref) => !(typeof ref === "string" && ref.trim().toUpperCase() === "TBA")
  );

  return (
    <main className="content">
      <div className="contain px-4 py-6 sm:px-10 sm:py-8 paraLink">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <button
            type="button"
            onClick={handleBack}
            className="text-base font-semibold hover:underline inline-flex items-center gap-1.5 text-[#0e6ba8] cursor-pointer bg-transparent border-0 p-0"
          >
            ← {fromProposals ? "Back to Accepted Proposals" : "Back to Schedule"}
          </button>
          <AddToCalendar talk={talk} />
        </div>

        <h1>{talk.title}</h1>
        <hr className="border-black pb-4" />

        {/* Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-b border-gray-200 text-base mb-6 leading-relaxed">
          <div>
            <span className="font-bold text-[#06152c]">Time & Date: </span>
            <span>
              {talk.time || "TBA"}
              {talk.dateLabel ? ` | ${talk.dateLabel}` : ""}
            </span>
          </div>
          <div>
            <span className="font-bold text-[#06152c]">Venue: </span>
            <span>{talk.venue || "IIT Delhi"}</span>
          </div>
          <div>
            <span className="font-bold text-[#06152c]">Presenter: </span>
            {(() => {
              const speakerUrl = getValidWebsiteUrl(talk.speakerWebsite);
              return speakerUrl ? (
                <a
                  href={speakerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0e6ba8] font-medium hover:underline"
                >
                  {talk.speaker}
                </a>
              ) : (
                <span>{talk.speaker}</span>
              );
            })()}
          </div>
          <div>
            <span className="font-bold text-[#06152c]">Affiliation: </span>
            <span>{talk.affiliation}</span>
          </div>
          {talk.theme && (
            <div>
              <span className="font-bold text-[#06152c]">Theme: </span>
              <span className="text-[#0e6ba8] font-semibold">{talk.theme}</span>
            </div>
          )}
          {talk.type && (
            <div>
              <span className="font-bold text-[#06152c]">Format: </span>
              <span>{talk.type}</span>
            </div>
          )}
          {talk.publishedAt && (
            <div>
              <span className="font-bold text-[#06152c]">Publication: </span>
              <span className="font-medium">
                {talk.publications?.length > 0 ? (
                  talk.publications.map((pub, index) => (
                    <React.Fragment key={index}>
                      <a
                        href={
                          pub.url ||
                          (isFsttcs26(pub.name) ? FSTTCS_2026_URL : "#")
                        }
                        target="_blank"
                        rel="noreferrer"
                        className="underline"
                      >
                        {pub.name}
                      </a>
                      {index < talk.publications.length - 1 && ", "}
                    </React.Fragment>
                  ))
                ) : Array.isArray(talk.publicationUrl) ? (
                  talk.publicationUrl.map((pub, index) => (
                    <React.Fragment key={index}>
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noreferrer"
                        className="underline"
                      >
                        {pub.name}
                      </a>
                      {index < talk.publicationUrl.length - 1 && ", "}
                    </React.Fragment>
                  ))
                ) : resolvedPubUrl ? (
                  <a
                    href={resolvedPubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="underline"
                  >
                    {talk.publishedAt}
                  </a>
                ) : (
                  talk.publishedAt
                )}
              </span>
            </div>
          )}
        </div>

        {/* Abstract with LaTeX support */}
        <div className="mb-6">
          <h2 className="mb-2">Abstract</h2>
          <div className="space-y-3 leading-relaxed text-justify">
            <MathText>{talk.abstract || "TBA"}</MathText>
          </div>
        </div>

        {/* References */}
        {validReferences.length > 0 && (
          <div className="mb-6">
            <h2 className="mb-2">References</h2>
            {validReferences.length > 0 ? (
              <ul className="list-none pl-0 space-y-2 leading-relaxed">
                {validReferences.map((ref, idx) => {
                  if (typeof ref === "string") {
                    return <li key={idx}>{ref}</li>;
                  }
                  const doiHref = formatDoiUrl(ref.doi || ref.url);
                  const venueName =
                    ref.venue && ref.venue.toUpperCase() !== "NA" ? ref.venue : "";
                  return (
                    <li key={ref.id ?? idx}>
                      {ref.id != null && (
                        <span className="font-semibold mr-1.5">[{ref.id}]</span>
                      )}
                      {ref.authors && <span>{ref.authors}. </span>}
                      {ref.title && <span className="italic">{ref.title}. </span>}
                      {venueName && <span>{venueName}</span>}
                      {ref.year ? <span> ({ref.year}). </span> : <span>. </span>}
                      {doiHref && (
                        <a
                          href={doiHref}
                          target="_blank"
                          rel="noreferrer"
                          className="underline break-all"
                        >
                          {ref.doi || ref.url}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="leading-relaxed">TBA</p>
            )}
          </div>
        )}
      </div>
    </main>
  );
};

export default TalkDetails;

