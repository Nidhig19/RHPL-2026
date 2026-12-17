// // Theme badge styling helper (preserved for backwards compatibility)
// export function getTalkThemeClass(theme) {
//   switch (theme) {
//     case "Verification":
//       return "bg-[#cbf3f0] text-[#0e5c5c] font-medium";
//     case "Concurrency and Type Theory":
//       return "bg-[#fdeece] text-[#8e530f] font-medium";
//     case "Compilers":
//       return "bg-[#e0edfb] text-[#145388] font-medium";
//     case "Program Analysis":
//       return "bg-[#fce8df] text-[#934320] font-medium";
//     default:
//       return "bg-slate-100 text-slate-700 font-medium";
//   }
// }

import { talkCatalog } from "./talkCatalog";
import { buildSchedule } from "./scheduleBuilder";

// HOW TO EDIT THE SCHEDULE
// - Swap two talks:   swap their IDs in the talkIds lists. Leave "times" alone;
//                     each talk takes the time of the position it lands in.
// - Remove a talk:    delete its ID from talkIds AND delete the matching entry
//                     in "times" (the console warns if the counts differ).
// - Add a talk:       add its details to the catalog, then put its ID in talkIds
//                     with a matching entry in "times".
// - Edit talk details (title, speaker, links): change the catalog only.

// ==========================================
// 1. SCHEDULE LAYOUT (edit this)
// ==========================================
const scheduleLayout = [
  {
    id: "day-1",
    label: "Day 1",
    date: "December 16, 2026",
    weekday: "Wednesday",
    blocks: [
      {
        blockName: "Morning Session",
        timeRange: "09:00 – 12:35",
        items: [
          {
            id: "day-1-slot-1",
            category: "keynote",
            time: "09:00 – 10:00",
            title: "FSTTCS Invited talk",
            chair: "Ramprasad Saptharishi",
            chairWebsite: "https://www.tcs.tifr.res.in/~ramprasad",
           // chairWebsite: "",
            affiliation:"TIFR Mumbai",
            venue: "LH 114",
            track: "FSTTCS",
            talkIds: ["d1-invited-1"],
            times: ["09:00 – 10:00"],
          },
          {
            id: "day-1-slot-2",
            category: "break",
            time: "10:00 – 10:30",
            title: "Coffee Break",
            venue: "LH 121 Foyer",
          },
          {
            id: "day-1-slot-3",
            category: "ceremony",
            time: "10:30 – 10:35",
            title: "RHPL Opening Ceremony",
            venue: "LH 114",
          },
          {
            id: "day-1-slot-4",
            category: "session",
            time: "10:35 – 11:30",
            title: "Compilers - I",
            venue: "LH 114",
            chair: "Ashutosh Pandey",
            affiliation: "AMD",
            chairWebsite: "https://github.com/ashpande",
            talkIds: ["d2-c2-talk-2", "d1-c1-talk-3", "d3-c3-talk-2"],
            times: ["10:35 – 10:55", "10:55 – 11:15", "11:15 – 11:30"],
          },
          {
            id: "day-1-slot-5",
            category: "session",
            time: "11:35 – 12:35",
            title: "Program Analysis - I",
            venue: "LH 114",
            chair: "Raveendra Kumar Medicherla",
            affiliation: "TCS Research",
            chairWebsite: "https://www.linkedin.com/in/raveendrakumar/",
            talkIds: ["d1-pa1-talk-2","d1-pa2-talk-1", "d2-v-talk-2"],
            times: ["11:35 – 11:55", "11:55 – 12:15", "12:15 – 12:35"],
          },
        ],
      },
      {
        blockName: "Afternoon & Evening Session",
        timeRange: "14:00 – 17:30",
        items: [
          {
            id: "day-1-slot-7",
            category: "keynote",
            time: "14:00 – 15:00",
            title: "FSTTCS Invited talk",
            chair: "Raveendra Kumar Medicherla",
            affiliation:"TCS Research",
            chairWebsite: "https://www.linkedin.com/in/raveendrakumar/",
            venue: "LH 114",
            track: "FSTTCS",
            talkIds: ["d1-invited-2"],
            times: ["14:00 – 15:00"],
          },
          {
            id: "day-1-slot-8",
            category: "break",
            time: "15:00 – 15:30",
            title: "Coffee Break",
            venue: "LH 121 Foyer",
          },
          {
            id: "day-1-slot-9",
            category: "session",
            time: "15:30 – 17:00",
            title: "Formal Verification",
            venue: "LH 111",
            track: "Track B in RHPL",
            chair: "Ranjit Jhala",
            affiliation:"UCSD, USA",
            chairWebsite: "https://ranjitjhala.github.io/",
            // chairWebsite: "",
            talkIds: ["d1-fv-talk-1", "d1-fv-talk-2", "d1-fv-talk-3"],
            times: ["15:30 – 16:00", "16:00 – 16:30", "16:30 – 17:00"],
          },
          {
            id: "day-1-slot-10",
            category: "session",
            time: "17:00 – 17:30",
            title: "Formal Verification",
            track: "RHPL in Track B",
            venue: "LH 111",
            chair: "Ranjit Jhala",
            affiliation: "UCSD, USA",
            chairWebsite: "https://ranjitjhala.github.io/",
            // chairWebsite: "",
            talkIds: ["d2-v-talk-3", "d2-v-talk-4"],
            times: ["17:00 – 17:15", "17:15 – 17:30"],
          },
        ],
      },
    ],
    lunch: {
      id: "day-1-slot-6",
      category: "meal",
      time: "12:40 – 14:00",
      title: "Lunch (includes poster session from 13:00 - 13:45)",
      venue: "LH 121 Foyer",
    },
  },
  {
    id: "day-2",
    label: "Day 2",
    date: "December 17, 2026",
    weekday: "Thursday",
    blocks: [
      {
        blockName: "Morning Session",
        timeRange: "09:00 – 12:25",
        items: [
          {
            id: "day-2-slot-1",
            category: "keynote",
            time: "09:00 – 10:00",
            title: "FSTTCS Invited talk",
            chair: "Raghavan Komondoor",
            affiliation:"IISc Bengaluru",
            chairWebsite: "https://www.csa.iisc.ac.in/~raghavan/",
            venue: "LH 114",
            track: "FSTTCS",
            talkIds: ["d2-invited-1"],
            times: ["09:00 – 10:00"],
          },
          {
            id: "day-2-slot-2",
            category: "break",
            time: "10:00 – 10:30",
            title: "Coffee Break",
            venue: "LH 121 Foyer",
          },
          {
            id: "day-2-slot-3",
            category: "session",
            time: "10:30 – 11:30",
            title: "Verification and Testing",
            venue: "LH 114",
            chair: "Raghavan Komondoor",
            affiliation:"IISc Bengaluru",
            chairWebsite: "https://www.csa.iisc.ac.in/~raghavan/",
            talkIds: ["d2-v-talk-1", "d1-pa2-talk-2", "d1-pa1-talk-1"],
            times: ["10:30 – 10:50", "10:50 – 11:10", "11:10 – 11:30"],
          },
          {
            id: "day-2-slot-4",
            category: "session",
            time: "11:35 – 12:25",
            title: "Compilers - II",
            venue: "LH 114",
            chair: "Ravindra Metta",
            affiliation: "TCS Research",
            chairWebsite: "https://www.linkedin.com/in/ravindra-metta-00b2b75/",
            talkIds: ["d1-c1-talk-2",
              "d2-c2-talk-3",
              "d3-c3-talk-3",],
            times: [ "11:35 – 11:55",
              "11:55 – 12:10",
              "12:10 – 12:25",],
          },
        ],
      },
      {
        blockName: "Afternoon & Evening Session",
        timeRange: "14:00 – 22:00",
        items: [
          {
            id: "day-2-slot-6",
            category: "keynote",
            time: "14:00 – 15:00",
            title: "FSTTCS Invited talk",
            chair: "Prahladh Harsha",
            affiliation: "TIFR ",
            chairWebsite: "https://www.tcs.tifr.res.in/~prahladh/",
            venue: "LH 114",
            track: "FSTTCS",
            talkIds: ["d2-invited-2"],
            times: ["14:00 – 15:00"],
          },
          {
            id: "day-2-slot-7",
            category: "break",
            time: "15:00 – 15:30",
            title: "Coffee Break",
            venue: "LH 121 Foyer",
          },
          {
            id: "day-2-slot-8",
            category: "session",
            time: "15:30 – 16:10",
            title: "Automata and MDPs",
            venue: "LH 111",
            track: "RHPL in Track B",
            chair: "Deepak D'Souza",
            affiliation: "IISc Bengaluru",
            chairWebsite: "https://www.csa.iisc.ac.in/~deepakd/",
            talkIds: ["d2-mdp-talk-1", "d2-mdp-talk-2"],
            times: ["15:30 – 15:50", "15:50 – 16:10"],
          },
          {
            id: "day-2-slot-9",
            category: "panel",
            time: "16:15 – 17:15",
            title: "Panel Discussion",
            venue: "LH 111",
            track: "RHPL in Track B",
            moderator: "Ashish Mishra",
            moderatorWebsite: "https://aegis-iisc.github.io/",
            link: "/panel_discussion",
            affiliation: "IIT Hyderabad",
            talkIds: [
              {
                id: "d2-panel-1",
                title: "Formal Verification in the Age of AI",
                affiliation: "IIT Hyderabad",
              },
            ],
            times: [
              undefined,
            ],
          },
          {
            id: "day-2-slot-10",
            category: "ceremony",
            time: "17:30 – 19:00",
            borderTheme: "blue",
            title: "IARCS Business Meet",
            venue: "LH 114",
          },
          {
            id: "day-2-slot-11",
            category: "meal",
            time: "19:00 – 22:00",
            title: "Conference Dinner",
            venue: "Silver Oak, India Habitat Center",
            link:"https://www.google.com/maps/search/?api=1&query=Silver+Oak+India+Habitat+Centre+Lodhi+Road+New+Delhi",
          },
        ],
      },
    ],
    lunch: {
      id: "day-2-slot-5",
      category: "meal",
      time: "12:40 – 14:00",
      title: "Lunch (includes poster session from 13:00 - 13:45)",
      venue: "LH 121 Foyer",
    },
  },
  {
    id: "day-3",
    label: "Day 3",
    date: "December 18, 2026",
    weekday: "Friday",
    blocks: [
      {
        blockName: "Morning Session",
        timeRange: "10:00 – 12:35",
        items: [
          // {
          //   id: "day-3-slot-1",
          //   category: "keynote",
          //   time: "09:00 – 10:00",
          //   title: "FSTTCS Invited talk",
          //   chair: "TBA",
          //   chairWebsite: "",
          //   venue: "TBA",
          //   track: "FSTTCS",
          //   talkIds: ["d3-invited-1"],
          //   times: ["09:00 – 10:00"],
          // },
          {
            id: "day-3-slot-2",
            category: "break",
            time: "10:00 – 10:30",
            title: "Coffee Break",
            venue: "LH 121 Foyer",
          },
          {
            id: "day-3-slot-3",
            category: "session",
            time: "10:30 – 11:30",
            title: "Program Analysis - II",
            venue: "LH 114",
            chair: "Subodh Sharma",
            affiliation: "IIT Delhi",
            chairWebsite: "https://subodhvsharma.github.io/",
            talkIds: ["d2-c2-talk-1", "d1-c1-talk-1", "d1-pa1-talk-3"],
            times: ["10:30 – 10:50", "10:50 – 11:10", "11:10 – 11:30"],
          },
          {
            id: "day-3-slot-4",
            category: "session",
            time: "11:35 – 12:35",
            title: "Practical Verification and Language Design",
            venue: "LH 111",
            track: "RHPL in Track B",
            chair: "Meenakshi D'Souza",
            affiliation: "IIIT Bangalore",
            chairWebsite: "https://www.iiitb.ac.in/faculty/meenakshi-dsouza",
            talkIds: ["d3-vp-talk-3","d3-vp-talk-2", "d3-vp-talk-1"],
            times: ["11:35 – 11:55", "11:55 – 12:15", "12:15 – 12:35"],
          },
        ],
      },
      {
        blockName: "Afternoon & Evening Session",
        timeRange: "14:00 – 17:25",
        items: [
          {
            id: "day-3-slot-6",
            category: "keynote",
            time: "14:00 – 15:00",
            title: "FSTTCS Invited talk",
            chair: "James Worrell",
            chairWebsite: "https://www.cs.ox.ac.uk/people/james.worrell/home.html",
            affiliation: "University of Oxford",
            venue: "LH 114",
            track: "FSTTCS",
            talkIds: ["d3-invited-2"],
            times: ["14:00 – 15:00"],
          },
          {
            id: "day-3-slot-7",
            category: "break",
            time: "15:00 – 15:30",
            title: "Coffee Break",
            venue: "LH 121 Foyer",
          },
          {
            id: "day-3-slot-8",
            category: "session",
            time: "15:30 – 16:30",
            title: "Concurrency and Type Theory",
            venue: "LH 114",
            chair: "Sanjiva Prasad",
            affiliation: "IIT Delhi",
            chairWebsite: "https://www.cse.iitd.ac.in/~sanjiva/",
            talkIds: ["d3-ct-talk-1", "d3-ct-talk-2", "d3-ct-talk-3", "d3-ct-talk-4"],
            times: ["15:30 – 15:45", "15:45 – 16:00", "16:00 – 16:15", "16:15 – 16:30"],
          },
          {
            id: "day-3-slot-9",
            category: "session",
            time: "16:35 – 17:15",
            title: "Concurrency",
            venue: "LH 111",
            track: "RHPL in Track B",
            chair: "Vadim Mutilin",
            affiliation: "Ivannikov Institute for System Programming, Russian Academy of Sciences",
            chairWebsite: "https://www.linkedin.com/in/vadim-mutilin-670551268/",
            talkIds: ["d3-ct-talk-5", "d3-ct-talk-6"],
            times: ["16:35 – 16:55", "16:55 – 17:15"],
          },
          {
            id: "day-3-slot-10",
            category: "ceremony",
            time: "17:15 – 17:25",
            title: "FSTTCS and RHPL Closing Ceremony",
            venue: "TBA",
          },
        ],
      },
    ],
    lunch: {
      id: "day-3-slot-5",
      category: "meal",
      time: "12:40 – 14:00",
      title: "Lunch",
      venue: "LH 121 Foyer",
    },
  },
];

// ==========================================
// 2. GENERATED EXPORTS (don't edit; same shape as before)
// ==========================================
const built = buildSchedule(
  scheduleLayout,
   talkCatalog,
  "talks.js"
);
export const scheduleHierarchy = built.schedule;
export const talks = built.talks;

