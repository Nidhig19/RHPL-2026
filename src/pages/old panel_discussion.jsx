import React, { useEffect } from "react";

// Speaker Portraits
import AshishImage from "../images/Ashish.jpg";
import SiddharthaImage from "../images/Siddhartha_linkedin.jpg";
import RanjitImage from "../images/Ranjit.jpg";
import SureshImage from "../images/Suresh_crop.jpg";
import SanjivaImage from "../images/Sanjiva.jpg"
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
    // Shifts the crop slightly down so his collar is visible alongside his face
    imgClass: "object-[center_25%]",
    image: SureshImage,
  },
  {
    name: "Ranjit Jhala",
    affiliation: "University of California, San Diego",
    link: "https://ranjitjhala.github.io/",
    image: RanjitImage,
  },
  {
      name: "Sanjiva Prasad",
      affiliation: "IIT Delhi",
      link: "https://www.cse.iitd.ac.in/~sanjiva/",
      image: SanjivaImage,
    },
];

// Moderator Data
const moderator = {
  name: "Ashish Mishra",
  affiliation: "IIT Hyderabad, India",
  link: "https://aegis-iisc.github.io/",
  image: AshishImage,
};

const Panel = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="content">
      <div className="contain py-8 sm:py-10 space-y-8">
        {/* Page Title & Divider */}
        <div>
          <h1>Panel Discussion</h1>
          <hr className="border-black pb-4" />
        </div>

        {/* Theme Section */}
        <section className="space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="w-1 h-4 bg-[#0e6ba8] rounded-full inline-block" />
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-600">
              Theme
            </h3>
          </div>

          {/* Full-width centered banner */}
          <div className="w-full bg-gradient-to-r from-slate-50 via-sky-50/50 to-slate-50 border border-slate-200/90 rounded-xl px-6 py-5 sm:py-6 text-center shadow-2xs">
            <p className="text-xl sm:text-2xl font-bold text-[#06152c] tracking-tight leading-snug">
              Formal Verification in the Age of AI
            </p>
          </div>
        </section>

        {/* Panelists Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-1 h-4 bg-[#0e1b38] rounded-full inline-block" />
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-600">
              Panelists
            </h3>
          </div>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(max(280px,calc((100%_-_1.25rem)/2)),1fr))] gap-4 sm:gap-5">
            {panelists.map((person, index) => (
              <div
                key={index}
                className="group bg-white border border-slate-200 rounded-xl p-4 sm:p-4.5 flex items-center gap-4 hover:border-slate-300 hover:shadow-md transition-all duration-200"
              >
                <img
                  src={person.image}
                  alt={person.name}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0 bg-slate-100 border border-slate-100 shadow-xs group-hover:scale-102 transition-transform duration-200 ${person.imgClass || "object-top"
                    }`}
                  loading="lazy"
                />
                <div className="min-w-0 flex-1">
                  <a
                    href={person.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold text-[#06152c] text-base sm:text-lg leading-snug hover:text-[#0e6ba8] underline decoration-slate-300 underline-offset-3 transition-colors"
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
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-1 h-4 bg-[#ea580c] rounded-full inline-block" />
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-600">
              Panel Moderator
            </h3>
          </div>

          <div className="grid grid-cols-[repeat(auto-fill,minmax(max(280px,calc((100%_-_1.25rem)/2)),1fr))] gap-4">
            <div className="group bg-orange-50/25 border border-orange-200/80 rounded-xl p-4 sm:p-4.5 flex items-center gap-4 hover:border-orange-300 hover:shadow-md transition-all duration-200">
              <img
                src={moderator.image}
                alt={moderator.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover object-top shrink-0 bg-orange-100/50 border border-orange-200/60 shadow-xs group-hover:scale-102 transition-transform duration-200"
                loading="lazy"
              />
              <div className="min-w-0 flex-1">
                <span className="inline-block text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-orange-100 text-[#ea580c] border border-orange-200/60 mb-1">
                  Moderator
                </span>
                <div>
                  <a
                    href={moderator.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold text-[#06152c] text-base sm:text-lg leading-snug hover:text-[#ea580c] underline decoration-orange-200 underline-offset-3 transition-colors"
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