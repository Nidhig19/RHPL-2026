import React, { useState, useRef, useEffect } from "react";
import { google, outlook, office365, yahoo, ics } from "calendar-link";

const AddToCalendar = ({ talk }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Build event payload (requires ISO strings with timezone, e.g. "2026-12-10T10:30:00+05:30")
  const event = {
    title: talk.title,
    description: [
      `Presenter: ${talk.speaker} (${talk.affiliation})`,
      talk.theme ? `Theme: ${talk.theme}` : null,
      "",
      talk.abstract || "",
      "",
      `Talk Page: ${window.location.href}`,
    ]
      .filter((line) => line !== null)
      .join("\n"),
    start: talk.startISO,
    end: talk.endISO,
    location: talk.venue || "IIT Delhi",
  };

  // Reliable cross-device .ics download (works on iOS Safari, Android, Windows, macOS)
  const handleDownloadICS = () => {
    const rawIcsDataUri = ics(event);
    const rawIcsText = decodeURIComponent(rawIcsDataUri.split(",")[1]);
    const blob = new Blob([rawIcsText], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${talk.id || "workshop-talk"}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setIsOpen(false);
  };

  const webProviders = [
    { name: "Google Calendar", url: google(event) },
    { name: "Outlook.com", url: outlook(event) },
    { name: "Microsoft 365", url: office365(event) },
    { name: "Yahoo Calendar", url: yahoo(event) },
  ];

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0e6ba8] hover:bg-[#06152c] rounded transition-colors cursor-pointer"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        Add to Calendar
        <span className="text-xs ml-0.5">{isOpen ? "▲" : "▼"}</span>
      </button>

      {isOpen && (
        <div
          role="menu"
          className="absolute left-0 sm:right-0 sm:left-auto mt-2 w-56 bg-white border border-gray-200 rounded-md shadow-lg z-30 py-1 text-sm"
        >
          {webProviders.map((provider) => (
            <a
              key={provider.name}
              href={provider.url}
              target="_blank"
              rel="noreferrer"
              role="menuitem"
              onClick={() => setIsOpen(false)}
              className="block px-4 py-2.5 text-[#06152c] hover:bg-gray-100 no-underline transition-colors"
            >
              {provider.name}
            </a>
          ))}

          <div className="border-t border-gray-100 my-1" />

          <button
            type="button"
            role="menuitem"
            onClick={handleDownloadICS}
            className="w-full text-left px-4 py-2.5 text-[#06152c] hover:bg-gray-100 cursor-pointer bg-transparent border-0"
          >
            Apple / Outlook (.ics file)
          </button>
        </div>
      )}
    </div>
  );
};

export default AddToCalendar;