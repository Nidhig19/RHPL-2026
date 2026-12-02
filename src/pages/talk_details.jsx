import React, { useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { talks, scheduleHierarchy } from "../data/talks";
import { trackBTalks, trackBSchedule } from "../data/trackBTalks";
import proposalData from "../data/conference_presentations.json";

const FSTTCS_2026_URL = "https://www.fsttcs.org.in/2026/";

const normalize = (str = "") =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .trim();

const isFsttcs26 = (label = "") => /fsttcs\s*'?26/i.test(label);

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
        abstract: talkRecord?.abstract || propRecord?.abstract || "TBA",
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

        {/* Abstract */}
        <div className="mb-6">
          <h2 className="mb-2">Abstract</h2>
          <p className="whitespace-pre-line leading-relaxed">
            {talk.abstract || "TBA"}
          </p>
        </div>

        {/* References
        <div className="mb-6">
          <h2 className="mb-2">References</h2>
          {talk.references &&
          talk.references.length > 0 &&
          !(talk.references.length === 1 && talk.references[0] === "TBA") ? (
            <ul className="list-disc pl-6 space-y-1.5 leading-relaxed">
              {talk.references.map((ref, idx) => (
                <li key={idx}>
                  {typeof ref === "string" ? (
                    ref
                  ) : (
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noreferrer"
                      className="underline"
                    >
                      {ref.title || ref.url}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="leading-relaxed">TBA</p>
          )}
        </div> */}

        {/* References */}
        <div className="mb-6">
          <h2 className="mb-2">References</h2>
          <p className="leading-relaxed">TBA</p>
        </div>

      </div>
    </main>
  );
};

export default TalkDetails;