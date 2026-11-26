import React, {useEffect} from "react";
import { RiExternalLinkLine } from "react-icons/ri";

// Speaker Portraits
import UdayImage from "../images/Uday.png";
import PavithraImage from "../images/Pavithra.png";
import SubhajitImage from "../images/Subhajit.png";
import UmangImage from "../images/Umang.png";
import VenkateshImage from "../images/Venkatesh.jpeg";


// Sleek Pin Icon matching Schedule page
const SleekPinIcon = () => (
  <svg
    className="w-3.5 h-3.5 text-slate-500 shrink-0"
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

// Panelist Data
const panelists = [
  {
    name: "Uday Khedker",
    affiliation: "IIT Bombay, India",
    link: "https://www.cse.iitb.ac.in/~uday/",
    image: UdayImage,
  },
  {
    name: "Pavithra Prabhakar",
    affiliation: "Kansas State University, USA",
    link: "https://people.cs.ksu.edu/~pprabhakar/",
    image: PavithraImage,
  },
  {
    name: "Subhajit Roy",
    affiliation: "IIT Kanpur, India",
    link: "https://www.iitk.ac.in/dr-subhajit-roy",
    image: SubhajitImage,
  },
  {
    name: "R Venkatesh",
    affiliation: "TCS Research, India",
    link: "https://www.researchgate.net/profile/R-Venkatesh",
    image: VenkateshImage,
  },
];

// Moderator Data
const moderator = {
  name: "Umang Mathur",
  affiliation: "National University of Singapore (NUS), Singapore",
  link: "https://www.comp.nus.edu.sg/~umathur/",
  image: UmangImage,
};

const Panel = () => {
      useEffect(() => {
      window.scrollTo(0, 0);
    }, []);

  return (


  <main className="content">
    <div className="contain py-8 sm:py-10 space-y-2">
      {/* Page Title & Divider consistent with Local Info & Schedule */}
      <h1>
        Panel Discussion
      </h1>
      <hr className="border-black pb-6" />
      {/* Theme Section */}
      <section className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Theme
        </h3>
        <div className="bg-slate-100/90 border border-slate-200/80 rounded-xl px-4 py-3 sm:px-5 sm:py-3.5">
          <p className="text-base sm:text-lg font-semibold text-[#06152c]">
            Bridging PL Theory and Practice in the Age of AI
          </p>
        </div>
      </section>

      {/* Panelists Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <span className="w-1 h-5 bg-[#0e1b38] rounded-full inline-block" />
          <h3 className="text-base sm:text-lg font-bold text-[#06152c] tracking-tight">
            Panelists
          </h3>
        </div>

        {/* 2-Column Responsive Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {panelists.map((person, index) => (
            <div
              key={index}
              className="group bg-white border border-slate-200 rounded-xl p-4 sm:p-4.5 flex items-center gap-4 hover:border-slate-300 hover:shadow-md transition-all duration-200"
            >
              <img
                src={person.image}
                alt={person.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0 bg-slate-100 border border-slate-100 shadow-xs group-hover:scale-102 transition-transform duration-200"
                loading="lazy"
              />
              <div className="min-w-0 flex-1">
                <a
                  href={person.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-[#06152c] text-base hover:text-[#0e6ba8] underline decoration-slate-300 underline-offset-3 transition-colors"
                >
                  <span className="truncate">{person.name}</span>

                </a>
                <p className="text-sm text-slate-600 mt-1 leading-snug">
                  {person.affiliation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Panel Moderator Section */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center gap-2.5">
          <span className="w-1 h-5 bg-[#ea580c] rounded-full inline-block" />
          <h3 className="text-base sm:text-lg font-bold text-[#06152c] tracking-tight">
            Panel Moderator
          </h3>
        </div>

        {/* Moderator Highlight Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="group bg-orange-50/25 border border-orange-200/80 rounded-xl p-4 sm:p-4.5 flex items-center gap-4 hover:border-orange-300 hover:shadow-md transition-all duration-200">
            <img
              src={moderator.image}
              alt={moderator.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0 bg-orange-100/50 border border-orange-200/60 shadow-xs group-hover:scale-102 transition-transform duration-200"
              loading="lazy"
            />
            <div className="min-w-0 flex-1">
              <span className="inline-block text-[11px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-orange-100 text-[#ea580c] border border-orange-200/60 mb-1">
                Moderator
              </span>
              <div>
                <a
                  href={moderator.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-[#06152c] text-base hover:text-[#ea580c] underline decoration-orange-200 underline-offset-3 transition-colors"
                >
                  <span className="truncate">{moderator.name}</span>
                </a>
              </div>
              <p className="text-sm text-slate-600 mt-0.5 leading-snug">
                {moderator.affiliation}
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  </main>
  );
};

export default Panel;
