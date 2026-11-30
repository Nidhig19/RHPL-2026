// src/data/trackBTalks.js

export const trackBSchedule = [
  {
    id: "day-1",
    label: "Day 1",
    date: "December 16, 2026",
    weekday: "Wednesday",
    blocks: [
      {
        blockName: "Morning Session",
        timeRange: "09:00 \u2013 12:35",
        items: [
          {
            id: "tb-day-1-slot-3",
            category: "session",
            time: "10:30 \u2013 11:30",
            title: "Games",
            track: "Track B",
            venue: "LH 114",
            chair: "TBA",
            chairWebsite: "TBA",
            talks: [
              {
                id: "tb-d1-t1",
                time: "10:30 \u2013 11:00",
                title: "Algorithms for Equilibria in Concurrent Stopping Games",
                speaker: "Léonard Brice, Thomas A. Henzinger and K. S. Thejaswini",
                affiliation: "TBA",
                publishedAt: "FSTTCS '26",
                venue: "LH 114",
              },
              {
                id: "tb-d1-t2",
                time: "11:00 \u2013 11:30",
                title:
                  "Multi-Player Discrete-Bidding Games; Determinacy, Equilibria, and Complexity",
                speaker: "Guy Avni and Fatima Murra",
                affiliation: "TBA",
                publishedAt: "FSTTCS '26",
                venue: "LH 114",
              },
            ],
          },
          {
            id: "tb-day-1-slot-4",
            category: "session",
            time: "11:35 \u2013 12:35",
            title: "Petri Nets and VASS",
            track: "Track B",
            venue: "LH 114",
            chair: "TBA",
            chairWebsite: "TBA",
            talks: [
              {
                id: "tb-d1-t3",
                time: "11:35 \u2013 12:05",
                title: "Forward-Responsibility in Petri Nets",
                speaker: "Caroline Lemke and Heike Wehrheim",
                affiliation: "TBA",
                publishedAt: "FSTTCS '26",
                venue: "LH 114",
              },
              {
                id: "tb-d1-t4",
                time: "12:05 \u2013 12:35",
                title:
                  "Integer Reachability in VASS with Transfers: A Refined Complexity Analysis",
                speaker: "Piotr Hofman and Tymoteusz Kucharek",
                affiliation: "TBA",
                publishedAt: "FSTTCS '26",
                venue: "LH 114",
              },
            ],
          },
        ],
      },
      {
        blockName: "Afternoon & Evening Session",
        timeRange: "14:00 \u2013 17:30",
        items: [
          // Shared keynotes, breaks, and blended sessions ("Track B in RHPL" / "RHPL in Track B")
          // such as Formal Verification (15:30 - 17:00) and RHPL: Formal Verification (17:00 - 17:30)
          // are merged automatically from talks.js!
        ],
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
        timeRange: "09:00 \u2013 12:40",
        items: [
          {
            id: "tb-day-2-slot-3",
            category: "session",
            time: "10:30 \u2013 11:30",
            title: "Logic",
            track: "Track B",
            venue: "LH 114",
            chair: "TBA",
            chairWebsite: "TBA",
            talks: [
              {
                id: "tb-d2-t1",
                time: "10:30 \u2013 11:00",
                title: "A Simple Obligation to Metric Interval Temporal Logic",
                speaker: "Patricia Bouyer, B Srivathsan and Vaishnavi Vishwanath",
                affiliation: "TBA",
                publishedAt: "FSTTCS '26",
                venue: "LH 114",
              },
              {
                id: "tb-d2-t2",
                time: "11:00 \u2013 11:30",
                title: "On Knowledge Compilation Languages for QBFs",
                speaker: "Sravanthi Chede, Vaibhav Krishan and Anil Shukla",
                affiliation: "TBA",
                publishedAt: "FSTTCS '26",
                venue: "LH 114",
              },
            ],
          },
          {
            id: "tb-day-2-slot-4",
            category: "session",
            time: "11:35 \u2013 12:35",
            title: "Concurrency",
            track: "Track B",
            venue: "LH 114",
            chair: "TBA",
            chairWebsite: "TBA",
            talks: [
              {
                id: "tb-d2-t3",
                time: "11:35 \u2013 12:05",
                title:
                  "Compositional Reasoning About Randomized Distributed Protocols",
                speaker: "Gaspard Reghem and Constantin Enea",
                affiliation: "TBA",
                publishedAt: "FSTTCS '26",
                venue: "LH 114",
              },
              {
                id: "tb-d2-t4",
                time: "12:05 \u2013 12:35",
                title:
                  "A Zielonka-type Construction for Connectedly Communicating Processes",
                speaker:
                  "Béatrice Bérard, Benjamin Monmege, B Srivathsan and Arnab Sur",
                affiliation: "TBA",
                publishedAt: "FSTTCS '26",
                venue: "LH 114",
              },
            ],
          },
        ],
      },
      {
        blockName: "Afternoon & Evening Session",
        timeRange: "14:00 \u2013 22:00",
        items: [
          // RHPL: Automata and MDPs (15:30 - 16:10), Panel Discussion (16:15 - 17:15),
          // IARCS Business Meet (17:30 - 19:00), and Conference Dinner (19:00 - 22:00)
          // are merged from talks.js!
        ],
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
        timeRange: "09:00 \u2013 12:35",
        items: [
          {
            id: "tb-day-3-slot-3",
            category: "session",
            time: "10:30 \u2013 11:30",
            title: "Complexity in NNs and Cryptography",
            track: "Track B",
            venue: "LH 114",
            chair: "TBA",
            chairWebsite: "TBA",
            talks: [
              {
                id: "tb-d3-t1",
                time: "10:30 \u2013 11:00",
                title:
                  "Fractal Gadgets for Neural Networks: The Complexity of the Narrow Regime",
                speaker:
                  "Olivier Bournez, Johanne Cohen, Laura Cohen and Adrian Wurm",
                affiliation: "TBA",
                publishedAt: "FSTTCS '26",
                venue: "LH 114",
              },
              {
                id: "tb-d3-t2",
                time: "11:00 \u2013 11:30",
                title:
                  "(Implicitly) Characterizing Probabilistic Polynomial Time as Used in Cryptography",
                speaker: "Ugo Dal Lago and Giulia Giusti",
                affiliation: "TBA",
                publishedAt: "FSTTCS '26",
                venue: "LH 114",
              },
            ],
          },
        ],
      },
      {
        blockName: "Afternoon & Evening Session",
        timeRange: "14:00 \u2013 17:25",
        items: [
          {
            id: "tb-day-3-slot-8",
            category: "session",
            time: "15:30 \u2013 16:30",
            title: "Weighted Automata",
            track: "Track B",
            venue: "LH 114",
            chair: "TBA",
            chairWebsite: "TBA",
            talks: [
              {
                id: "tb-d3-t3",
                time: "15:30 \u2013 16:00",
                title: "Localising Stochasticity in Weighted Automata",
                speaker: "Smayan Agarwal and Aalok Thakkar",
                affiliation: "TBA",
                publishedAt: "FSTTCS '26",
                venue: "LH 114",
              },
              {
                id: "tb-d3-t4",
                time: "16:00 \u2013 16:30",
                title:
                  "Evaluating weighted automata: from the Boolean semiring to finite fields",
                speaker:
                  "Dmitry Chistikov, Radosław Piórkowski, Neha Rino and Brink van der Merwe",
                affiliation: "TBA",
                publishedAt: "FSTTCS '26",
                venue: "LH 114",
              },
            ],
          },
        ],
      },
    ],
  },
];

// Detailed talk entries for /schedule/:id pages
export const trackBTalks = [
  // Day 1 - Games
  {
    id: "tb-d1-t1",
    title: "Algorithms for Equilibria in Concurrent Stopping Games",
    type: "Talk",
    time: "10:30 – 11:00",
    dateLabel: "December 16, 2026",
    venue: "LH 114, IIT Delhi",
    presenter: "Léonard Brice, Thomas A. Henzinger and K. S. Thejaswini",
    affiliation: "TBA",
    authors: "Léonard Brice, Thomas A. Henzinger, K. S. Thejaswini",
    publishedAt: "FSTTCS '26",
    publicationUrl: "",
    abstract: "Abstract to be added once confirmed.",
    references: [],
  },
  {
    id: "tb-d1-t2",
    title:
      "Multi-Player Discrete-Bidding Games; Determinacy, Equilibria, and Complexity",
    type: "Talk",
    time: "11:00 – 11:30",
    dateLabel: "December 16, 2026",
    venue: "LH 114, IIT Delhi",
    presenter: "Guy Avni and Fatima Murra",
    affiliation: "TBA",
    authors: "Guy Avni, Fatima Murra",
    publishedAt: "FSTTCS '26",
    publicationUrl: "",
    abstract: "Abstract to be added once confirmed.",
    references: [],
  },

  // Day 1 - Petri Nets and VASS
  {
    id: "tb-d1-t3",
    title: "Forward-Responsibility in Petri Nets",
    type: "Talk",
    time: "11:35 – 12:05",
    dateLabel: "December 16, 2026",
    venue: "LH 114, IIT Delhi",
    presenter: "Caroline Lemke and Heike Wehrheim",
    affiliation: "TBA",
    authors: "Caroline Lemke, Heike Wehrheim",
    publishedAt: "FSTTCS '26",
    publicationUrl: "",
    abstract: "Abstract to be added once confirmed.",
    references: [],
  },
  {
    id: "tb-d1-t4",
    title:
      "Integer Reachability in VASS with Transfers: A Refined Complexity Analysis",
    type: "Talk",
    time: "12:05 – 12:35",
    dateLabel: "December 16, 2026",
    venue: "LH 114, IIT Delhi",
    presenter: "Piotr Hofman and Tymoteusz Kucharek",
    affiliation: "TBA",
    authors: "Piotr Hofman, Tymoteusz Kucharek",
    publishedAt: "FSTTCS '26",
    publicationUrl: "",
    abstract: "Abstract to be added once confirmed.",
    references: [],
  },

  // Day 2 - Logic
  {
    id: "tb-d2-t1",
    title: "A Simple Obligation to Metric Interval Temporal Logic",
    type: "Talk",
    time: "10:30 – 11:00",
    dateLabel: "December 17, 2026",
    venue: "LH 114, IIT Delhi",
    presenter: "Patricia Bouyer, B Srivathsan and Vaishnavi Vishwanath",
    affiliation: "TBA",
    authors: "Patricia Bouyer, B Srivathsan, Vaishnavi Vishwanath",
    publishedAt: "FSTTCS '26",
    publicationUrl: "",
    abstract: "Abstract to be added once confirmed.",
    references: [],
  },
  {
    id: "tb-d2-t2",
    title: "On Knowledge Compilation Languages for QBFs",
    type: "Talk",
    time: "11:00 – 11:30",
    dateLabel: "December 17, 2026",
    venue: "LH 114, IIT Delhi",
    presenter: "Sravanthi Chede, Vaibhav Krishan and Anil Shukla",
    affiliation: "TBA",
    authors: "Sravanthi Chede, Vaibhav Krishan, Anil Shukla",
    publishedAt: "FSTTCS '26",
    publicationUrl: "",
    abstract: "Abstract to be added once confirmed.",
    references: [],
  },

  // Day 2 - Concurrency
  {
    id: "tb-d2-t3",
    title: "Compositional Reasoning About Randomized Distributed Protocols",
    type: "Talk",
    time: "11:35 – 12:05",
    dateLabel: "December 17, 2026",
    venue: "LH 114, IIT Delhi",
    presenter: "Gaspard Reghem and Constantin Enea",
    affiliation: "TBA",
    authors: "Gaspard Reghem, Constantin Enea",
    publishedAt: "FSTTCS '26",
    publicationUrl: "",
    abstract: "Abstract to be added once confirmed.",
    references: [],
  },
  {
    id: "tb-d2-t4",
    title:
      "A Zielonka-type Construction for Connectedly Communicating Processes",
    type: "Talk",
    time: "12:05 – 12:35",
    dateLabel: "December 17, 2026",
    venue: "LH 114, IIT Delhi",
    presenter:
      "Béatrice Bérard, Benjamin Monmege, B Srivathsan and Arnab Sur",
    affiliation: "TBA",
    authors: "Béatrice Bérard, Benjamin Monmege, B Srivathsan, Arnab Sur",
    publishedAt: "FSTTCS '26",
    publicationUrl: "",
    abstract: "Abstract to be added once confirmed.",
    references: [],
  },

  // Day 3 - Complexity in NNs and Cryptography
  {
    id: "tb-d3-t1",
    title:
      "Fractal Gadgets for Neural Networks: The Complexity of the Narrow Regime",
    type: "Talk",
    time: "10:30 – 11:00",
    dateLabel: "December 18, 2026",
    venue: "LH 114, IIT Delhi",
    presenter: "Olivier Bournez, Johanne Cohen, Laura Cohen and Adrian Wurm",
    affiliation: "TBA",
    authors: "Olivier Bournez, Johanne Cohen, Laura Cohen, Adrian Wurm",
    publishedAt: "FSTTCS '26",
    publicationUrl: "",
    abstract: "Abstract to be added once confirmed.",
    references: [],
  },
  {
    id: "tb-d3-t2",
    title:
      "(Implicitly) Characterizing Probabilistic Polynomial Time as Used in Cryptography",
    type: "Talk",
    time: "11:00 – 11:30",
    dateLabel: "December 18, 2026",
    venue: "LH 114, IIT Delhi",
    presenter: "Ugo Dal Lago and Giulia Giusti",
    affiliation: "TBA",
    authors: "Ugo Dal Lago, Giulia Giusti",
    publishedAt: "FSTTCS '26",
    publicationUrl: "",
    abstract: "Abstract to be added once confirmed.",
    references: [],
  },

  // Day 3 - Weighted Automata
  {
    id: "tb-d3-t3",
    title: "Localising Stochasticity in Weighted Automata",
    type: "Talk",
    time: "15:30 – 16:00",
    dateLabel: "December 18, 2026",
    venue: "LH 114, IIT Delhi",
    presenter: "Smayan Agarwal and Aalok Thakkar",
    affiliation: "TBA",
    authors: "Smayan Agarwal, Aalok Thakkar",
    publishedAt: "FSTTCS '26",
    publicationUrl: "",
    abstract: "Abstract to be added once confirmed.",
    references: [],
  },
  {
    id: "tb-d3-t4",
    title:
      "Evaluating weighted automata: from the Boolean semiring to finite fields",
    type: "Talk",
    time: "16:00 – 16:30",
    dateLabel: "December 18, 2026",
    venue: "LH 114, IIT Delhi",
    presenter:
      "Dmitry Chistikov, Radosław Piórkowski, Neha Rino and Brink van der Merwe",
    affiliation: "TBA",
    authors:
      "Dmitry Chistikov, Radosław Piórkowski, Neha Rino, Brink van der Merwe",
    publishedAt: "FSTTCS '26",
    publicationUrl: "",
    abstract: "Abstract to be added once confirmed.",
    references: [],
  },
];