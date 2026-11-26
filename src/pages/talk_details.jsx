import React from "react";
import { useParams, useNavigate, Link, useLocation } from "react-router-dom";
import { useEffect } from 'react';
import { talks, scheduleHierarchy } from "../data/talks";
import proposalData from "../data/conference_presentations.json";

// Normalizes titles/IDs to match across whitespace, casing, and punctuation
const normalize = (str = "") =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .trim();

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

  // 2. Look up rich talk record in talks.js (by ID or normalized title)
  const targetTitle = normalize(propRecord?.title || talkId);
  const talkRecord = talks.find(
    (t) =>
      (t.id && normalize(t.id) === normalize(talkId)) ||
      (t.title && normalize(t.title) === targetTitle)
  );

  // 3. Look up scheduled slot in scheduleHierarchy
  let scheduleMatch = null;
  if (scheduleHierarchy && Array.isArray(scheduleHierarchy)) {
    for (const day of scheduleHierarchy) {
      for (const block of day.blocks || []) {
        for (const item of block.items || []) {
          if (
            (item.id && normalize(item.id) === normalize(talkId)) ||
            (item.title && normalize(item.title) === targetTitle)
          ) {
            scheduleMatch = {
              dateLabel: day.date,
              time: item.time,
              venue: item.venue,
              theme: item.theme,
            };
            break;
          }
          if (item.talks && Array.isArray(item.talks)) {
            for (const st of item.talks) {
              if (
                (st.id && normalize(st.id) === normalize(talkId)) ||
                (st.title && normalize(st.title) === targetTitle)
              ) {
                scheduleMatch = {
                  dateLabel: day.date,
                  time: st.time || item.time,
                  venue: st.venue || item.venue,
                  theme: st.theme || item.theme,
                };
                break;
              }
            }
          }
          if (scheduleMatch) break;
        }
        if (scheduleMatch) break;
      }
      if (scheduleMatch) break;
    }
  }

  // 4. Merge all sources into one unified talk object
  const talk = (propRecord || talkRecord || scheduleMatch)
    ? {
      id: talkRecord?.id || propRecord?.id || talkId,
      title: talkRecord?.title || propRecord?.title || "Talk Details",
      speaker:
        talkRecord?.speaker ||
        talkRecord?.presenter ||
        propRecord?.presenterName ||
        "To be announced",
      affiliation:
        talkRecord?.affiliation || propRecord?.affiliation || "To be announced",
      type: propRecord?.presentationType || talkRecord?.type,
      workStatus: propRecord?.workStatus || talkRecord?.workStatus,
      abstract: talkRecord?.abstract || propRecord?.abstract,
      publishedAt: talkRecord?.publishedAt || propRecord?.publishedAt,
      publicationUrl:
        talkRecord?.publicationUrl || propRecord?.publicationUrl,
      publications:
        talkRecord?.publications || propRecord?.publications || [],
      references: talkRecord?.references || propRecord?.references,
      dateLabel: scheduleMatch?.dateLabel || talkRecord?.dateLabel,
      time: scheduleMatch?.time || talkRecord?.time,
      venue: scheduleMatch?.venue || talkRecord?.venue || "IIT Delhi",
      theme: scheduleMatch?.theme || talkRecord?.theme,
    }
    : null;
  const handleBack = () => {
    // If there is history in the current session, go back in history
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      // Fallback if the user directly bookmarked or opened the URL in a new tab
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

  return (
    <main className="content">
      <div className="contain px-4 py-6 sm:px-10 sm:py-8 paraLink">
        {/* Dynamic Back Link */}
        <div className="mb-4">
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

        {/* Metadata Grid (17px text-base) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-b border-gray-200 text-base mb-6 leading-relaxed">
          <div>
            <span className="font-bold text-[#06152c]">Time & Date: </span>
            <span>
              {talk.time || "To be announced"}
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
          {/* {talk.publishedAt && (<div>
            <span className="font-bold text-[#06152c]">Publication: </span>
            <span className="font-medium"> {talk.publicationUrl ? (
                <a
                  href={talk.publicationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  {talk.publishedAt}
                </a>
              ) : (
                talk.publishedAt
              )}</span>
            </div>)
          } */}
          {/* {talk.publishedAt && (
            <div>
              <span className="font-bold text-[#06152c]">Publication: </span>
              <span className="font-medium">
                {Array.isArray(talk.publicationUrl) ? (
                  talk.publicationUrl.map((pub, index) => (
                    <React.Fragment key={pub.url}>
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
                ) : (
                  talk.publishedAt
                )}
              </span>
            </div>
          )} */}
          {talk.publishedAt && (
            <div>
              <span className="font-bold text-[#06152c]">
                Publication:
              </span>{" "}

              <span className="font-medium">
                {talk.publications?.length > 0 ? (
                  talk.publications.map((pub, index) => (
                    <React.Fragment key={index}>
                      <a
                        href={pub.url}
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
                ) : talk.publicationUrl ? (
                  <a
                    href={talk.publicationUrl}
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
            {talk.abstract ||
              "Abstract and full presentation details will be updated as the workshop program is confirmed."}
          </p>
        </div>

        {/* References */}
        {talk.references && talk.references.length > 0 && (
          <div className="mb-6">
            <h2 className="mb-2">References</h2>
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
          </div>
        )}
      </div>
    </main>
  );
};

export default TalkDetails;
