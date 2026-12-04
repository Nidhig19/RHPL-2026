import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Tabs from "../components/tabs.jsx";
import proposalData from "../data/conference_presentations.json";
import { talks } from "../data/talks";

const TYPE_BY_TAB = {
  talks: "Talk",
  posters: "Poster",
};

const tabs = [
  { id: "talks", label: "Accepted Talks" },
  { id: "posters", label: "Accepted Posters" },
];

const TAB_STORAGE_KEY = "acceptedProposalsActiveTab";
const SCROLL_STORAGE_KEY = "acceptedProposalsScrollY";

// Safely extracts a string URL from strings, objects, or returns empty string
const cleanUrl = (raw) => {
  if (!raw) return "";
  if (typeof raw === "string") return raw.trim();
  if (typeof raw === "object" && raw !== null) {
    return cleanUrl(raw.url || raw.href || raw.link);
  }
  return "";
};

// Helper to extract venues + URLs from proposal and matched talk
const getPublicationDetails = (proposal, matched) => {
  const source = matched || proposal;
  if (!source) return [];

  // 0. Unpublished check
  const statusStr = String(
    source.workStatus || proposal?.workStatus || source.publishedAt || ""
  ).toLowerCase();
  if (statusStr.includes("unpublished")) {
    return [{ name: "Unpublished", url: "" }];
  }

  // 1. If publicationUrl is an array of { name, url } objects (e.g. multiple links like Anvil)
  const pubUrls = source.publicationUrl || proposal?.publicationUrl;
  if (Array.isArray(pubUrls) && pubUrls.length > 0) {
    return pubUrls.map((item) => ({
      name: item.name || "",
      url: cleanUrl(item.url || item.href),
    }));
  }

  // 2. If publishedAt is an array of objects [{ name, href / url }]
  const publishedAt = source.publishedAt || proposal?.publishedAt;
  if (Array.isArray(publishedAt) && publishedAt.length > 0) {
    return publishedAt.map((item) => ({
      name: typeof item === "string" ? item : item.name || "",
      url: typeof item === "object" ? cleanUrl(item.href || item.url) : "",
    }));
  }

  // Single string fallback URL (from matched talk or proposal)
  const fallbackUrl = typeof pubUrls === "string" ? cleanUrl(pubUrls) : "";

  // 3. If publicationVenues is an array (strings or objects)
  const venues = source.publicationVenues || proposal?.publicationVenues;
  if (Array.isArray(venues) && venues.length > 0) {
    return venues.map((v) => {
      if (typeof v === "string") {
        return { name: v, url: fallbackUrl };
      }
      return {
        name: v.name || "",
        url: cleanUrl(v.url || v.href) || fallbackUrl,
      };
    });
  }

  // 4. If publishedAt is a string (e.g. "OOPSLA '26")
  if (typeof publishedAt === "string" && publishedAt.trim()) {
    return publishedAt
      .split(/[,;]\s*/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map((name) => ({ name, url: fallbackUrl }));
  }

  return [];
};

// 0 for Published, 1 for Unpublished
const getStatusOrder = (proposal) => {
  const status = String(
    proposal.workStatus || proposal.publishedAt || proposal.publicationDetails || ""
  )
    .trim()
    .toLowerCase();
  return status.includes("unpublished") ? 1 : 0;
};

// Extracts the primary presenter's last name safely
const getLastName = (presenterName = "") => {
  if (!presenterName) return "";
  const primaryPerson = presenterName.split(/,| and /i)[0].trim();
  const nameParts = primaryPerson.split(/\s+/);
  return nameParts[nameParts.length - 1] || "";
};

const sortPublishedFirst = (a, b) => {
  const statusDifference = getStatusOrder(a) - getStatusOrder(b);
  if (statusDifference !== 0) {
    return statusDifference;
  }
  const nameA = a.presenterName || a.presenter || "";
  const nameB = b.presenterName || b.presenter || "";
  const lastNameDifference = getLastName(nameA).localeCompare(
    getLastName(nameB),
    undefined,
    { sensitivity: "base" }
  );
  if (lastNameDifference !== 0) {
    return lastNameDifference;
  }
  return nameA.localeCompare(nameB, undefined, { sensitivity: "base" });
};

const saveProposalsState = (currentTab) => {
  sessionStorage.setItem(TAB_STORAGE_KEY, currentTab);
  sessionStorage.setItem(SCROLL_STORAGE_KEY, String(window.scrollY));
};

const ProposalList = ({ proposals, activeTab }) => {
  if (proposals.length === 0) {
    return (
      <p className="rounded-lg border border-gray-200 bg-gray-50 px-5 py-4 text-base sm:text-[17px] text-gray-600">
        No accepted proposals are available in this category yet.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-gray-200" aria-live="polite">
      {proposals.map((proposal) => {
        const presenter = proposal.presenterName || proposal.presenter || "";
        const publicationTags =
          proposal.publicationVenues && proposal.publicationVenues.length > 0
            ? proposal.publicationVenues
            : [{ name: "Unpublished", url: "" }];

        return (
          <li key={proposal.id} className="py-5 first:pt-0 last:pb-0">
            <article className="flex flex-col">
              {/* Two-column row: Title on left, Tag pinned to right */}
              <div className="flex items-start justify-between gap-3 sm:gap-4 mb-1.5">
                <Link
                  to={`/schedule/${proposal.id}`}
                  onClick={() => saveProposalsState(activeTab)}
                  state={{ from: "proposals", activeTab }}
                  className="flex-1 min-w-0 font-serif text-lg sm:text-xl font-medium text-[#06152c] hover:text-[#0e6ba8] hover:underline leading-snug"
                  style={{ fontFamily: "'Libre Caslon Text', Georgia, serif" }}
                >
                  {proposal.title}
                </Link>

                {/* Schedule-style Interactive Publication Badges */}
                {publicationTags.length > 0 && (
                  <div className="flex flex-wrap items-center justify-end gap-1.5 shrink-0 mt-0.5">
                    {publicationTags.map((pub, pubIdx) => {
                      const pubName =
                        typeof pub === "string" ? pub : pub?.name || "";
                      const pubUrl =
                        typeof pub === "object" && pub !== null
                          ? cleanUrl(pub.url || pub.href)
                          : "";
                      const hasLink = Boolean(pubUrl);

                      if (hasLink) {
                        return (
                          <a
                            key={pubIdx}
                            href={pubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            title={`View publication at ${pubName}`}
                            className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-md font-sans font-medium bg-blue-50 text-[#0e6ba8] border border-blue-200 hover:bg-[#6ABBF1] hover:text-white hover:border-[#0e6ba8] transition-all duration-150 shrink-0 whitespace-nowrap group/tag"
                          >
                            <span>{pubName}</span>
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
                          {pubName}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Presenter Name & Affiliation */}
              <p className="text-base sm:text-[17px] font-normal text-gray-700 mt-0.5">
                {presenter}
                {proposal.affiliation && (
                  <span className="text-slate-500"> · {proposal.affiliation}</span>
                )}
              </p>
            </article>
          </li>
        );
      })}
    </ul>
  );
};

const Accepted_Proposals = () => {
  const location = useLocation();

  const [activeTab, setActiveTab] = useState(() => {
    const stateTab = location.state?.activeTab;
    if (stateTab && TYPE_BY_TAB[stateTab]) return stateTab;

    const savedTab = sessionStorage.getItem(TAB_STORAGE_KEY);
    if (savedTab && TYPE_BY_TAB[savedTab]) return savedTab;

    return "talks";
  });

  const handleTabChange = (nextTab) => {
    setActiveTab(nextTab);
    sessionStorage.setItem(TAB_STORAGE_KEY, nextTab);
  };

  useEffect(() => {
    const stateTab = location.state?.activeTab;
    if (stateTab && TYPE_BY_TAB[stateTab]) {
      setActiveTab(stateTab);
      sessionStorage.setItem(TAB_STORAGE_KEY, stateTab);
    }
  }, [location.state]);

  useEffect(() => {
    const savedY = sessionStorage.getItem(SCROLL_STORAGE_KEY);
    if (savedY === null) return;

    const frame = requestAnimationFrame(() => {
      window.scrollTo({ top: Number(savedY), behavior: "instant" });
      sessionStorage.removeItem(SCROLL_STORAGE_KEY);
    });

    return () => cancelAnimationFrame(frame);
  }, [activeTab, location.key]);

  // Lookups indexed by id (first priority) and lowercase trimmed title (fallback)
  const talkById = useMemo(() => {
    return new Map((talks || []).filter((t) => t.id).map((t) => [t.id, t]));
  }, []);

  const talkByTitle = useMemo(() => {
    return new Map((talks || []).map((t) => [t.title?.trim().toLowerCase(), t]));
  }, []);

  const proposals = useMemo(() => {
    const selectedType = TYPE_BY_TAB[activeTab];
    const entries = Array.isArray(proposalData)
      ? proposalData
      : proposalData.presentations ?? [];

    return entries
      .filter((proposal) => proposal.presentationType === selectedType)
      .map((proposal) => {
        const matched =
          (proposal.id && talkById.get(proposal.id)) ||
          talkByTitle.get(proposal.title?.trim().toLowerCase());

        const resolvedVenues = getPublicationDetails(proposal, matched);

        return {
          ...proposal,
          affiliation: proposal.affiliation || matched?.affiliation || "",
          publicationVenues: resolvedVenues,
        };
      })
      .sort(sortPublishedFirst);
  }, [activeTab, talkById, talkByTitle]);

  const activeTabLabel = tabs.find((tab) => tab.id === activeTab)?.label;

  return (
    <main className="content">
      <div className="contain py-8 sm:py-10 space-y-2">
        <h1>Accepted Proposals</h1>
        <hr className="border-black pb-4" />
        <div className="mb-6">
          <Tabs
            tabs={tabs}
            activeTab={activeTab}
            setActiveTab={handleTabChange}
          />
        </div>
        <section className="pt-2 sm:pt-4" aria-labelledby={`${activeTab}-heading`}>
          <h2
            id={`${activeTab}-heading`}
            className="mb-6 text-xl sm:text-2xl font-bold text-[#06152c]"
          >
            {activeTabLabel}
          </h2>
          <ProposalList proposals={proposals} activeTab={activeTab} />
        </section>
      </div>
    </main>
  );
};

export default Accepted_Proposals;