

import React, { useEffect } from "react";

// Speaker Portraits
import AshishImage from "../images/Ashish.jpg";
import SiddharthaImage from "../images/Siddhartha_linkedin.jpg";
import RanjitImage from "../images/Ranjit.jpg";
import SureshImage from "../images/Suresh_crop.jpg";

// Panelist Data
const panelists = [
  {
    name: "Suresh Jagannathan",
    affiliation: "Purdue University, USA",
    link: "https://www.cs.purdue.edu/homes/suresh/",
    // Shifts the crop slightly down so his collar is visible alongside his face
    imgPosition: "center 25%",
    image: SureshImage,
  },
  {
    name: "Siddhartha Gadgil",
    affiliation: "IISc Bengaluru, India",
    link: "https://math.iisc.ac.in/~gadgil/#",
    image: SiddharthaImage,
  },
  {
    name: "Ranjit Jhala",
    affiliation: "University of California, San Diego",
    link: "https://ranjitjhala.github.io/",
    image: RanjitImage,
  },
  // TODO: 4th panelist – import their photo at the top, then fill this in
  // {
  //   name: "",
  //   affiliation: "",
  //   link: "",
  //   image: FourthImage,
  // },
];

// Fixed photo frame: every photo gets the same size and shape, whatever its original dimensions
const photoFrame = {
  width: "100%",
  aspectRatio: "4 / 5",
  overflow: "hidden",
};

// Compact grid: fixed-width cards packed left-to-right, wrapping only when the row is full
const cardGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, 200px)",
  gap: "20px 24px",
  justifyContent: "start",
};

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

          <div style={cardGrid}>
            {panelists.map((person, index) => (
              <a
                key={index}
                href={person.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center text-center"
              >
                <div style={photoFrame} className="rounded-xl bg-slate-100 border border-slate-200 shadow-sm group-hover:shadow-md group-hover:border-slate-300 transition-all duration-200">
                  <img
                    src={person.image}
                    alt={person.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: person.imgPosition || "center top" }}
                    className="group-hover:scale-[1.03] transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <p className="mt-2 font-bold text-[#06152c] text-base sm:text-lg leading-snug underline decoration-slate-300 underline-offset-3 group-hover:text-[#0e6ba8] transition-colors">
                  {person.name}
                </p>
                <p className="text-sm text-slate-600 mt-0.5 leading-snug">
                  {person.affiliation}
                </p>
              </a>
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

          <div style={cardGrid}>
            <a
              href={moderator.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center text-center"
            >
              <div style={photoFrame} className="rounded-xl bg-orange-100/50 border border-orange-200/80 shadow-sm group-hover:shadow-md group-hover:border-orange-300 transition-all duration-200">
                <img
                  src={moderator.image}
                  alt={moderator.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
                  className="group-hover:scale-[1.03] transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <p className="mt-2 font-bold text-[#06152c] text-base sm:text-lg leading-snug underline decoration-orange-200 underline-offset-3 group-hover:text-[#ea580c] transition-colors">
                {moderator.name}
              </p>
              <p className="text-sm text-slate-600 mt-0.5 leading-snug">
                {moderator.affiliation}
              </p>
            </a>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Panel;

