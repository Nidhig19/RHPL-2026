// src/data/trackBTalks.js
import { trackBTalkCatalog } from "./trackBTalkCatalog_Abstracts";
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
const trackBLayout = [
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
            id: "tb-day-1-slot-3",
            category: "session",
            time: "10:30 – 11:30",
            title: "Games",
            track: "Track B",
            venue: "LH 111",
            chair: "Deepak D'Souza",
            affiliation: "IISc Bengaluru",
            chairWebsite: "https://www.csa.iisc.ac.in/~deepakd/",
            //chairWebsite: "",
            talkIds: ["tb-d1-t1", "tb-d1-t2"],
            times: ["10:30 – 11:00", "11:00 – 11:30"],
          },
          {
            id: "tb-day-1-slot-4",
            category: "session",
            time: "11:35 – 12:35",
            title: "Petri Nets and VASS",
            track: "Track B",
            venue: "LH 111",
            chair: "Meenakshi D'Souza",
            affiliation: "IIIT Bangalore",
            chairWebsite: "https://www.iiitb.ac.in/faculty/meenakshi-dsouza",
            // chairWebsite: "",
            talkIds: ["tb-d1-t3", "tb-d1-t4"],
            times: ["11:35 – 12:05", "12:05 – 12:35"],
          },
        ],
      },
      {
        blockName: "Afternoon & Evening Session",
        timeRange: "14:00 – 17:30",
        items: [],
      },
    ],
  },
  {
    id: "day-2",
    label: "Day 2",
    date: "December 17, 2026",
    weekday: "Thursday",
    blocks: [
      {
        blockName: "Morning Session",
        timeRange: "09:00 – 12:40",
        items: [
          {
            id: "tb-day-2-slot-3",
            category: "session",
            time: "10:30 – 11:30",
            title: "Logic and Complexity",
            track: "Track B",
            venue: "LH 111",
            chair: "Kumar Madhukar",
            affiliation: "IIT Delhi",
            chairWebsite: "https://kumarmadhukar.github.io/",
            talkIds: ["tb-d2-t1", "tb-d2-t2"],
            times: ["10:30 – 11:00", "11:00 – 11:30"],
          },
          {
            id: "tb-day-2-slot-4",
            category: "session",
            time: "11:35 – 12:35",
            title: "Concurrency",
            track: "Track B",
            venue: "LH 111",
            chair: "Akshay S",
            affiliation: "IIT Bombay",
            chairWebsite: "https://www.cse.iitb.ac.in/~akshayss/index.html",
            talkIds: ["tb-d2-t3", "tb-d2-t4"],
            times: ["11:35 – 12:05", "12:05 – 12:35"],
          },
        ],
      },
      {
        blockName: "Afternoon & Evening Session",
        timeRange: "14:00 – 22:00",
        items: [],
      },
    ],
  },
  {
    id: "day-3",
    label: "Day 3",
    date: "December 18, 2026",
    weekday: "Friday",
    blocks: [
      {
        blockName: "Morning Session",
        timeRange: "09:00 – 12:35",
        items: [
          {
            id: "tb-day-3-slot-3",
            category: "session",
            time: "10:30 – 11:30",
            title: "Verification of Transformations",
            track: "Track B",
            venue: "LH 111",
            chair: "Nikhil Balaji",
            affiliation: "IIT Delhi",
            chairWebsite: "https://sites.google.com/view/nikhilbalaji/home",
            talkIds: ["tb-d3-t1", "tb-d3-t2"],
            times: ["10:30 – 11:00", "11:00 – 11:30"],
          },
        ],
      },
      {
        blockName: "Afternoon & Evening Session",
        timeRange: "14:00 – 17:25",
        items: [
          {
            id: "tb-day-3-slot-8",
            category: "session",
            time: "15:30 – 16:30",
            title: "Weighted Automata",
            track: "Track B",
            venue: "LH 111",
            chair: "Léonard Brice",
            affiliation:"IST Austria",
            chairWebsite: "https://lnrdbrice.github.io/",
            talkIds: ["tb-d3-t3", "tb-d3-t4"],
            times: ["15:30 – 16:00", "16:00 – 16:30"],
          },
        ],
      },
    ],
  },
];

// ==========================================
// 2. GENERATED EXPORTS (don't edit; same shape as before)
// ==========================================
const built = buildSchedule(trackBLayout, trackBTalkCatalog, "trackBTalks.js");
export const trackBSchedule = built.schedule;
export const trackBTalks = built.talks;
