import React, { useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { talks, scheduleHierarchy } from "../../data/Old Files/old talks";
import { trackBTalks, trackBSchedule } from "../../data/Old Files/old trackBTalks";
// Make sure this path matches the JSON file where you added the poster abstracts:
import proposalData from "../../data/conference_presentations.json";

const FSTTCS_2026_URL = "https://www.fsttcs.org.in/2026/";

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

const normalizeLatexText = (text = "") =>
  text
    .replace(/\\emph\{([^}]*)\}/g, "*$1*")
    .replace(/\\textbf\{([^}]*)\}/g, "**$1**")
    .replace(/\\texttt\{([^}]*)\}/g, "`$1`");

const formatDoiUrl = (doi = "") => {
  const clean = String(doi).trim();
  if (!clean || clean.toUpperCase() === "NA") return "";
  if (clean.startsWith("http://") || clean.startsWith("https://")) return clean;
  const stripped = clean.replace(/^doi[:/]\s*/i, "");
  return `https://doi.org/${stripped}`;
};

const findInSchedule = (hierarchies, talkId, targetTitle) => {
  for (const hierarchy of hierarchies) {
    if (!Array.isArray(hierarchy)) continue;
    for (const day of hierarchy) {
      for (const block of day.blocks || []) {
        for (const item of block.items || []) {
          if (
            (item.id && normalize(item.id) === normalize(talkId)) ||
            (item.title && normalize(item.title) === targetTitle)
          ) {
            return {
              dateLabel: day.date,
              time: item.time,
              venue: item.venue,
              theme: item.theme,
            };
          }
          if (item.talks && Array.isArray(item.talks)) {
            for (const st of item.talks) {
              if (
                (st.id && normalize(st.id) === normalize(talkId)) ||
                (st.title && normalize(st.title) === targetTitle)
              ) {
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

  const presentations = Array.isArray(proposalData)
    ? proposalData
    : proposalData.presentations ?? [];

  // 1. Look up proposal record
  const propRecord = presentations.find(
    (p) =>
      (p.id && normalize(p.id) === normalize(talkId)) ||
      (p.title && normalize(p.title) === normalize(talkId))
  );

  // 2. Look up rich talk record in talks.js or trackBTalks.js
  const allDetailedTalks = [...talks, ...trackBTalks];
  const targetTitle = normalize(propRecord?.title || talkId);
  const talkRecord = allDetailedTalks.find(
    (t) =>
      (t.id && normalize(t.id) === normalize(talkId)) ||
      (t.title && normalize(t.title) === targetTitle)
  );

  // 3. Look up scheduled slot in scheduleHierarchy or trackBSchedule
  const scheduleMatch = findInSchedule(
    [scheduleHierarchy, trackBSchedule],
    talkId,
    targetTitle
  );

  // Resolve abstract without letting placeholder text block a real abstract
  const resolvedAbstract = !isPlaceholderAbstract(talkRecord?.abstract)
    ? talkRecord.abstract
    : !isPlaceholderAbstract(propRecord?.abstract)
    ? propRecord.abstract
    : "TBA";

  // 4. Merge all sources into one unified talk object
  const talk =
    propRecord || talkRecord || scheduleMatch
      ? {
          id: talkRecord?.id || propRecord?.id || talkId,
          title: talkRecord?.title || propRecord?.title || "Talk Details",
          speaker:
            talkRecord?.speaker ||
            talkRecord?.presenter ||
            propRecord?.presenterName ||
            "TBA",
          affiliation:
            talkRecord?.affiliation || propRecord?.affiliation || "TBA",
          type: propRecord?.presentationType || talkRecord?.type,
          workStatus: propRecord?.workStatus || talkRecord?.workStatus,
          abstract: resolvedAbstract,
          publishedAt: talkRecord?.publishedAt || propRecord?.publishedAt,
          publicationUrl:
            talkRecord?.publicationUrl ||
            propRecord?.publicationUrl ||
            (isFsttcs26(talkRecord?.publishedAt || propRecord?.publishedAt)
              ? FSTTCS_2026_URL
              : ""),
          publications:
            talkRecord?.publications || propRecord?.publications || [],
          references:
            Array.isArray(talkRecord?.references) &&
            talkRecord.references.length > 0
              ? talkRecord.references
              : Array.isArray(propRecord?.references) &&
                propRecord.references.length > 0
              ? propRecord.references
              : ["TBA"],
          dateLabel: scheduleMatch?.dateLabel || talkRecord?.dateLabel,
          time: scheduleMatch?.time || talkRecord?.time,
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
            <span>{talk.speaker}</span>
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
          <div className="space-y-3 leading-relaxed">
            <ReactMarkdown
              remarkPlugins={[remarkMath]}
              rehypePlugins={[[rehypeKatex, { strict: false }]]}
            >
              {normalizeLatexText(talk.abstract || "TBA")}
            </ReactMarkdown>
          </div>
        </div>

        {/* References */}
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
      </div>
    </main>
  );
};

export default TalkDetails;