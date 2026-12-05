import React from "react";

const organizers = [
  {
    name: "Pankaj Kumar Kalita",
    affiliation: "IBM Software Innovation Lab",
    href: "https://pkalita595.github.io/",
    role: "Co-Chair",
  },
  {
    name: "Abhisekh Sankaran",
    affiliation: "TCS Research",
    href: "https://abhisekhs.github.io/",
    role: "Co-Chair",
  },
  {
    name: "Deepak D'Souza",
    affiliation: "IISc Bangalore",
    href: "https://www.csa.iisc.ac.in/~deepakd/",
  },
  {
    name: "Uday Khedker",
    affiliation: "IIT Bombay",
    href: "https://www.cse.iitb.ac.in/~uday/",
  },
  {
    name: "Kumar Madhukar",
    affiliation: "IIT Delhi",
    href: "https://kumarmadhukar.github.io/",
  },
  {
    name: "Kartik Nagar",
    affiliation: "IIT Madras",
    href: "https://kartiknagar.github.io/",
  },
  {
    name: "Ganesan Ramalingam",
    affiliation: "Microsoft",
    href: "https://www.microsoft.com/en-us/research/people/grama/",
  },
  {
    name: "Abhik Roychoudhury",
    affiliation: "National University of Singapore",
    href: "https://abhikrc.com/",
  },
  {
    name: "Divyesh Unadkat",
    affiliation: "Synopsys",
    href: "https://divyeshunadkat.github.io/",
  },
];

// Helper to compute initials for avatar badges
const getInitials = (name = "") => {
  if (!name) return "";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const Organizers = () => {
  return (
    <main className="content">
      <div className="contain py-8 sm:py-10 space-y-4">
        {/* Page Title & Divider */}
        <h1 className="text-[27px] font-bold">Organizers</h1>
        <hr className="border-black pb-4" />

        {/* Unified Organizers Grid (Co-Chairs first, identical card sizing for all) */}
        <section>
          {/* Grid: 1 column until 1280px (xl), 2 columns above 1280px */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-5">
            {organizers.map((person) => {
              const isCoChair = person.role === "Co-Chair";

              return (
                <div
                  key={person.name}
                  className={`group rounded-xl p-3.5 sm:p-4.5 flex items-center gap-3.5 sm:gap-4 transition-all duration-200 hover:shadow-md border ${isCoChair
                      ? "bg-orange-50/25 border-orange-200/80 hover:border-orange-300"
                      : "bg-white border-slate-200 hover:border-slate-300"
                    }`}
                >
                  {/* Avatar */}
                  {person.image ? (
                    <img
                      src={person.image}
                      alt={person.name}
                      className={`w-14 h-14 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0 shadow-xs group-hover:scale-102 transition-transform duration-200 border ${isCoChair
                          ? "bg-orange-100/50 border-orange-200/60"
                          : "bg-slate-100 border-slate-100"
                        }`}
                      loading="lazy"
                    />
                  ) : (
                    <div
                      className={`w-14 h-14 sm:w-20 sm:h-20 rounded-xl shrink-0 font-medium flex items-center justify-center text-sm sm:text-base shadow-xs group-hover:scale-102 transition-transform duration-200 border ${isCoChair
                          ? "bg-orange-100 text-[#ea580c] border-orange-200/60"
                          : "bg-slate-100 text-slate-700 border-slate-200"
                        }`}
                    >
                      {getInitials(person.name)}
                    </div>
                  )}

                  {/* Name, Responsive Co-Chair Tag, & Affiliation */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-2.5">
                      {isCoChair && (
                        <span className="self-start sm:order-last shrink-0 sm:mt-0.5 text-[10px] sm:text-[11px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-orange-100 text-[#ea580c] border border-orange-200/60 shadow-2xs">
                          Co-Chair
                        </span>
                      )}

                      <a
                        href={person.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`font-serif text-base sm:text-lg lg:text-xl font-medium text-[#06152c] underline underline-offset-3 transition-colors leading-snug ${isCoChair
                            ? "hover:text-[#ea580c] decoration-orange-200"
                            : "hover:text-[#0e6ba8] decoration-slate-300"
                          }`}
                        style={{
                          fontFamily: "'Libre Caslon Text', Georgia, serif",
                        }}
                      >
                        {person.name}
                      </a>
                    </div>

                    <div className="text-xs sm:text-sm text-slate-600 mt-1 leading-snug">
                      {person.affiliation}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
};

export default Organizers;
