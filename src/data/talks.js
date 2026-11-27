

// Theme badge styling helper (preserved for backwards compatibility)
export function getTalkThemeClass(theme) {
  switch (theme) {
    case "Verification":
      return "bg-[#cbf3f0] text-[#0e5c5c] font-medium";
    case "Concurrency and Type Theory":
      return "bg-[#fdeece] text-[#8e530f] font-medium";
    case "Compilers":
      return "bg-[#e0edfb] text-[#145388] font-medium";
    case "Program Analysis":
      return "bg-[#fce8df] text-[#934320] font-medium";
    default:
      return "bg-slate-100 text-slate-700 font-medium";
  }
}

// ==========================================
// 1. FULL SCHEDULE HIERARCHY
// ==========================================
export const scheduleHierarchy = [
  {
    "id": "day-1",
    "label": "Day 1",
    "date": "December 16, 2026",
    "weekday": "Wednesday",
    "blocks": [
      {
        "blockName": "Morning Session",
        "timeRange": "09:00 \u2013 12:35",
        "items": [
          {
            "id": "day-1-slot-1",
            "category": "keynote",
            "time": "09:00 \u2013 10:00",
            "title": "FSTTCS Invited talk",
            "venue": "Main Auditorium"
          },
          {
            "id": "day-1-slot-2",
            "category": "break",
            "time": "10:00 \u2013 10:30",
            "title": "Coffee Break",
            "venue": "Foyer"
          },
          {
            "id": "day-1-slot-3",
            "category": "ceremony",
            "time": "10:30 \u2013 10:35",
            "title": "RHPL Opening Ceremony",
            "venue": "LH 111"
          },
          {
            "id": "day-1-slot-4",
            "category": "session",
            "time": "10:35 \u2013 11:30",
            "title": "Compilers - I",
            "venue": "LH 111",
            "chair": "TBA",
            "chairWebsite": "TBA",
            "talks": [
              {
                "id": "d1-c1-talk-2",
                "time": "10:35 \u2013 10:55",
                "title": "IRIDIUM: A Framework for Statically Optimizing JavaScript Programs",
                "speaker": "Meetesh Kalpesh Mehta",
                "affiliation": "IIT Bombay",
                "publishedAt": "OOPSLA '26",
                "venue": "LH 111"
              },
              {
                "id": "d2-c2-talk-2",
                "time": "10:55 \u2013 11:15",
                "title": "PolyUFC: Polyhedral Compilation Meets Roofline Analysis for Uncore Frequency Capping",
                "speaker": "Nilesh Shah",
                "affiliation": "IIT Hyderabad",
                "publishedAt": "CGO '26",
                "venue": "LH 111"
              },
              {
                "id": "d1-c1-talk-3",
                "time": "11:15 \u2013 11:30",
                "title": "JITTune: Static Analysis Guided Adaptive Optimization for Java Runtimes",
                "speaker": "Aditya Anand",
                "affiliation": "Indian Institute of Technology Bombay",
                "publishedAt": "Unpublished",
                "venue": "LH 111"
              }
            ]
          },
          {
            "id": "day-1-slot-5",
            "category": "session",
            "time": "11:35 \u2013 12:35",
            "title": "Program Analysis - I",
            "venue": "LH 111",
            "chair": "TBA",
            "chairWebsite": "TBA",
            "talks": [
              {
                "id": "d1-pa2-talk-1",
                "time": "11:35 \u2013 11:55",
                "title": "Yaksha-Prashna: Bridging the Semantic Gap in eBPF Bytecode Analysis and Diagnostics",
                "speaker": "Animesh Singh",
                "affiliation": "Indian Institute of Technology Hyderabad (IITH)",
                "publishedAt": "CO-NEXT '26",
                "venue": "LH 111"
              },
              {
                "id": "d1-pa1-talk-2",
                "time": "11:55 \u2013 12:15",
                "title": "Synergistic Program Analyzer",
                "speaker": "Komondoor V Raghavan",
                "affiliation": "Indian Institute of Science, Bengaluru",
                "publishedAt": "SCP '26",
                "venue": "LH 111"
              },
              {
                "id": "d2-v-talk-2",
                "time": "12:15 \u2013 12:35",
                "title": "LLM-assisted Object-Sensitive Pointer Analysis (LLM-OSPA)",
                "speaker": "Bharti Chimdyalwar",
                "affiliation": "TCS Research",
                "publishedAt": "ICECCS '26",
                "venue": "LH 111"
              }
            ]
          }
        ]
      },
      {
        "blockName": "Afternoon & Evening Session",
        "timeRange": "14:00 \u2013 17:30",
        "items": [
          {
            "id": "day-1-slot-7",
            "category": "keynote",
            "time": "14:00 \u2013 15:00",
            "title": "FSTTCS Invited talk",
            "venue": "Main Auditorium"
          },
          {
            "id": "day-1-slot-8",
            "category": "break",
            "time": "15:00 \u2013 15:30",
            "title": "Coffee Break",
            "venue": "Foyer"
          },
          {
            "id": "day-1-slot-9",
            "category": "session",
            "time": "15:30 \u2013 17:00",
            "title": "Formal Verification",
            "venue": "LH 114",
            "track": "Track B in RHPL",
            "chair": "TBA",
            "chairWebsite": "TBA",
            "talks": [
              {
                "id": "d1-fv-talk-1",
                "time": "15:30 \u2013 16:00",
                "title": "Type-checking for Pattern-based Tree Transformations",
                "speaker": "C Aiswarya, Sahil Mhaskar and M. Praveen",
                "affiliation": "Chennai Mathematical Institute",
                "publishedAt": "Unpublished",
                "venue": "LH 114"
              },
              {
                "id": "d1-fv-talk-2",
                "time": "16:00 \u2013 16:30",
                "title": "CEGAR-Based Verification of Temporal Properties of Infinite-State Systems",
                "speaker": "Alvin George, Deepak D'Souza and Pavithra Prabhakar",
                "affiliation": "IISc, Bengaluru / Kansas State University, USA",
                "publishedAt": "Unpublished",
                "venue": "LH 114"
              },
              {
                "id": "d1-fv-talk-3",
                "time": "16:30 \u2013 17:00",
                "title": "Cooperative Verification for Arithmetic Overflows",
                "speaker": "Ravindra Metta, Kumar Madhukar and Samarjit Chakraborty",
                "affiliation": "TCS Research / IIT Delhi / UNC Chapel Hill",
                "publishedAt": "Unpublished",
                "venue": "LH 114"
              }
            ]
          },
          {
            "id": "day-1-slot-10",
            "category": "session",
            "time": "17:00 \u2013 17:30",
            "title": "Formal Verification",
               "track": "RHPL in Track B",
            "venue": "LH 114",
            "chair": "TBA",
            "chairWebsite": "TBA",
            "talks": [
              {
                "id": "d2-v-talk-3",
                "time": "17:00 \u2013 17:15",
                "title": "On the Cryptographic high-assurance of ML-KEM",
                "speaker": "Shashi Kant Pandey",
                "affiliation": "SETS",
                "publishedAt": "Unpublished",
                "venue": "LH 114"
              },
              {
                "id": "d2-v-talk-4",
                "time": "17:15 \u2013 17:30",
                "title": "Frameworks and Tactics for Undecidability in Lean 4",
                "speaker": "T V H Prathamesh",
                "affiliation": "Krea University",
                "publishedAt": "Unpublished",
                "venue": "LH 114"
              }
            ]
          }
        ]
      }
    ],
    "lunch": {
      "id": "day-1-slot-6",
      "category": "meal",
      "time": "12:40 \u2013 14:00",
      "title": "Lunch (includes poster session from 13:00 - 13:45)",
      "venue": "Dining Hall"
    }
  },
  {
    "id": "day-2",
    "label": "Day 2",
    "date": "December 17, 2026",
    "weekday": "Thursday",
    "blocks": [
      {
        "blockName": "Morning Session",
        "timeRange": "09:00 \u2013 12:40",
        "items": [
          {
            "id": "day-2-slot-1",
            "category": "keynote",
            "time": "09:00 \u2013 10:00",
            "title": "FSTTCS Invited talk",
            "venue": "Main Auditorium"
          },
          {
            "id": "day-2-slot-2",
            "category": "break",
            "time": "10:00 \u2013 10:30",
            "title": "Coffee Break",
            "venue": "Foyer"
          },
          {
            "id": "day-2-slot-3",
            "category": "session",
            "time": "10:30 \u2013 11:30",
            "title": "Verification and Testing",
            "venue": "LH 111",
            "chair": "TBA",
            "chairWebsite": "TBA",
            "talks": [
              {
                "id": "d2-v-talk-1",
                "time": "10:30 \u2013 10:50",
                "title": "Verification Modulo Tested Library Contracts",
                "speaker": "Abhishek Uppar",
                "affiliation": "IISc, Bengaluru",
                "publishedAt": "PLDI '26",
                "venue": "LH 111"
              },
              {
                "id": "d1-pa2-talk-2",
                "time": "10:50 \u2013 11:10",
                "title": "How Hard Is WCET to Hit? Quantifying WCET Input-Space Density",
                "speaker": "Ravindra Metta",
                "affiliation": "TCS Research",
                "publishedAt": "RTSS '26",
                "venue": "LH 111"
              },
              {
                "id": "d1-pa1-talk-1",
                "time": "11:10 \u2013 11:30",
                "title": "Strategy-Based Verification of Java Programs: From Benchmark Success to Practical Scale",
                "speaker": "Priyanka Darke",
                "affiliation": "TCS Research",
                "publishedAt": "APSEC '26",
                "venue": "LH 111"
              }
            ]
          },
          {
            "id": "day-2-slot-4",
            "category": "session",
            "time": "11:35 \u2013 12:40",
            "title": "Compilers - II",
            "venue": "LH 111",
            "chair": "TBA",
            "chairWebsite": "TBA",
            "talks": [
              {
                "id": "d3-c3-talk-1",
                "time": "11:35 \u2013 11:50",
                "title": "CPerfSmith: A Randomized C Program Generator for Performance-Oriented Compiler Testing",
                "speaker": "Ruchi kumari",
                "affiliation": "IIT Roorkee",
                "publishedAt": "CC '26",
                "venue": "LH 111"
              },
              {
                "id": "d3-c3-talk-2",
                "time": "11:50 \u2013 12:05",
                "title": "CoS-SSA: SSA for Sparse Context-Sensitive Interprocedural Analysis and Optimization",
                "speaker": "Supriya Bhide",
                "affiliation": "Indian Institute of Technology Bombay",
                "publishedAt": "Unpublished",
                "venue": "LH 111"
              },
              {
                "id": "d3-c3-talk-3",
                "time": "12:05 \u2013 12:20",
                "title": "Topology-Only Nodes: Compressing Dependency Graphs for Query-Based Incremental Compilation",
                "speaker": "Tymoteusz Kucharek",
                "affiliation": "DuckType Ltd., University of Warsaw",
                "publishedAt": "Unpublished",
                "venue": "LH 111"
              },
              {
                "id": "d2-c2-talk-3",
                "time": "12:20 \u2013 12:40",
                "title": "Where Should Test-Time Compute Go for LLVM Bug Repair? A Verifier-First Study on a Compiler Build Farm",
                "speaker": "Ashutosh Pandey",
                "affiliation": "Advanced Micro Devices (AMD)",
                "publishedAt": "Unpublished",
                "venue": "LH 111"
              }
            ]
          }
        ]
      },
      {
        "blockName": "Afternoon & Evening Session",
        "timeRange": "14:00 \u2013 22:00",
        "items": [
          {
            "id": "day-2-slot-6",
            "category": "keynote",
            "time": "14:00 \u2013 15:00",
            "title": "FSTTCS Invited talk",
            "venue": "Main Auditorium"
          },
          {
            "id": "day-2-slot-7",
            "category": "break",
            "time": "15:00 \u2013 15:30",
            "title": "Coffee Break",
            "venue": "Foyer"
          },
          {
            "id": "day-2-slot-8",
            "category": "session",
            "time": "15:30 \u2013 16:10",
            "title": "Automata and MDPs",
            "venue": "LH 114",
            "track": "RHPL in Track B",
            "chair": "TBA",
            "chairWebsite": "TBA",
            "talks": [
              {
                "id": "d2-mdp-talk-1",
                "time": "15:30 \u2013 15:50",
                "title": "Liquid Tree Automata: Automata, Refinements and Synthesis",
                "speaker": "Ashish Mishra",
                "affiliation": "IITH",
                "publishedAt": "CAV '26",
                "venue": "LH 114"
              },
              {
                "id": "d2-mdp-talk-2",
                "time": "15:50 \u2013 16:10",
                "title": "Sure-almost-sure Window Mean Payoff in MDPs",
                "speaker": "Pranshu Gaba",
                "affiliation": "TIFR Mumbai",
                "publishedAt": "CONCUR '26",
                "venue": "LH 114"
              }
            ]
          },
          {
  "id": "day-2-slot-9",
  "category": "panel",
  "time": "16:15 \u2013 17:15",
  "title": "Panel Discussion",
  "venue": "LH 114",
  "track": "RHPL in Track B",
  "moderator": "Ashish Mishra",
  "moderatorWebsite": "",
  "link": "/panel_discussion",
  "affiliation": "IITH",
  "talks": [
    {
      "id": "d2-panel-1",
      "title": "Formal Verification in the Age of AI",
      // "moderator": "Ashish Mishra",
      "affiliation": "IITH"
    }
  ]
},
          {
            "id": "day-2-slot-10",
            "category": "ceremony",
            "time": "17:30 \u2013 19:00",
            "title": "IARCS Business Meet",
            "venue": "Main Auditorium"
          },
          {
            "id": "day-2-slot-11",
            "category": "meal",
            "time": "19:00 \u2013 22:00",
            "title": "Conference Dinner",
            "venue": "Banquet Hall"
          }
        ]
      }
    ],
    "lunch": {
      "id": "day-2-slot-5",
      "category": "meal",
      "time": "12:40 \u2013 14:00",
      "title": "Lunch (includes poster session from 13:00 - 13:45)",
      "venue": "Dining Hall"
    }
  },
  {
    "id": "day-3",
    "label": "Day 3",
    "date": "December 18, 2026",
    "weekday": "Friday",
    "blocks": [
      {
        "blockName": "Morning Session",
        "timeRange": "09:00 \u2013 12:35",
        "items": [
          {
            "id": "day-3-slot-1",
            "category": "keynote",
            "time": "09:00 \u2013 10:00",
            "title": "FSTTCS Invited talk",
            "venue": "Main Auditorium"
          },
          {
            "id": "day-3-slot-2",
            "category": "break",
            "time": "10:00 \u2013 10:30",
            "title": "Coffee Break",
            "venue": "Foyer"
          },
          {
            "id": "day-3-slot-3",
            "category": "session",
            "time": "10:30 \u2013 11:30",
            "title": "Program Analysis - II",
            "venue": "LH 111",
            "chair": "TBA",
            "chairWebsite": "TBA",
            "talks": [
              {
                "id": "d2-c2-talk-1",
                "time": "10:30 \u2013 10:50",
                "title": "Beyond Java 6: Reviving Reflection-Aware Static Analysis for Modern JVMs",
                "speaker": "Gauravsingh Sisodia",
                "affiliation": "Sardar Patel Institute of Technology",
                "publishedAt": "VMIL '26",
                "venue": "LH 111"
              },
              {
                "id": "d1-c1-talk-1",
                "time": "10:50 \u2013 11:10",
                "title": "Selective Value-Object Inlining using Hybrid Static and Dynamic Analysis",
                "speaker": "Arjun H Kumar",
                "affiliation": "Advanced Micro Devices",
                "publishedAt": "CGO '26",
                "venue": "LH 111"
              },
              {
                "id": "d1-pa1-talk-3",
                "time": "11:10 \u2013 11:30",
                "title": "Sw-BCoT: Program Slicing of Heterogeneous Programs with LLMs",
                "speaker": "Raveendra Kumar Medicherla",
                "affiliation": "TCS Research, Tata Consultancy Services",
                "publishedAt": "ICSME '26",
                "venue": "LH 111"
              }
            ]
          },
          {
            "id": "day-3-slot-4",
            "category": "session",
            "time": "11:35 \u2013 12:35",
            "title": "Practical Verification and Language Design",
            "venue": "LH 114",
            "track": "RHPL in Track B",
            "chair": "TBA",
            "chairWebsite": "TBA",
            "talks": [
              {
                "id": "d3-vp-talk-2",
                "time": "11:35 \u2013 11:55",
                "title": "Recurrence-seeking Tests for Non-Termination",
                "speaker": "Ravindra Metta",
                "affiliation": "TCS Research, India",
                "publishedAt": "SPIN '26 (Best Paper)",
                "venue": "LH 114"
              },
              {
                "id": "d3-vp-talk-1",
                "time": "11:55 \u2013 12:15",
                "title": "Anvil: An HDL for Safer Yet Expressive Hardware Design",
                "presenter": "Aditya Ranjan Jha",
                "affiliation": "National University of Singapore",
                "venue": "LH 114",
                // Structured array with distinct venue and URL pairs:
                "publications": [
                  {
                    "name": "ASPLOS '26",
                    "url": "https://dl.acm.org/doi/10.1145/3779212.3790125"
                  },
                  {
                    "name": "LATTE '26",
                    "url": "https://latte-workshop.org/2026/papers/anvil.pdf"
                  }
                ]
              },
              {
                "id": "d3-vp-talk-3",
                "time": "12:15 \u2013 12:35",
                "title": "LLM-Assisted Unsatisfiability Proofs for Satisfiability Modulo Theories, Oracles, and Natural Language",
                "speaker": "Sumit Lahiri",
                "affiliation": "Qualcomm",
                "publishedAt": "OOPSLA '26",
                "venue": "LH 114"
              }
            ]
          }
        ]
      },
      {
        "blockName": "Afternoon & Evening Session",
        "timeRange": "14:00 \u2013 17:25",
        "items": [
          {
            "id": "day-3-slot-6",
            "category": "keynote",
            "time": "14:00 \u2013 15:00",
            "title": "FSTTCS Invited talk",
            "venue": "Main Auditorium"
          },
          {
            "id": "day-3-slot-7",
            "category": "break",
            "time": "15:00 \u2013 15:30",
            "title": "Coffee Break",
            "venue": "Foyer"
          },
          {
            "id": "day-3-slot-8",
            "category": "session",
            "time": "15:30 \u2013 16:30",
            "title": "Concurrency and Type Theory",
            "venue": "LH 111",
            "chair": "TBA",
            "chairWebsite": "TBA",
            "talks": [
              {
                "id": "d3-ct-talk-1",
                "time": "15:30 \u2013 15:45",
                "title": "A Dynamic Partial-Order Reduction Algorithm for Verifying Probabilistic Systems",
                "speaker": "Arpan Bag",
                "affiliation": "Chennai Mathematical Institute",
                "publishedAt": "Unpublished",
                "venue": "LH 111"
              },
              {
                "id": "d3-ct-talk-2",
                "time": "15:45 \u2013 16:00",
                "title": "Detecting Linearizability Violations of Concurrent Libraries under Weak Memory Models",
                "speaker": "Jay R Rathi",
                "affiliation": "IIT Madras",
                "publishedAt": "Unpublished",
                "venue": "LH 111"
              },
              {
                "id": "d3-ct-talk-3",
                "time": "16:00 \u2013 16:15",
                "title": "Systematic vs. Sampling-Based Dynamic Data Race Detection: RaceHunter, TSan, and KCSAN on an Industrial RTOS",
                "speaker": "Vadim Mutilin",
                "affiliation": "Ivannikov Institute for System Programming, Russian Academy of Sciences",
                "publishedAt": "Unpublished",
                "venue": "LH 111"
              },
              {
                "id": "d3-ct-talk-4",
                "time": "16:15 \u2013 16:30",
                "title": "Emdash: Functorial Type Theory for Computational Mathematics",
                "speaker": "Christopher Mary Kouam",
                "affiliation": "IIT Delhi",
                "publishedAt": "Unpublished",
                "venue": "LH 111"
              }
            ]
          },
          {
            "id": "day-3-slot-9",
            "category": "session",
            "time": "16:35 \u2013 17:15",
            "title": "Concurrency",
            "venue": "LH 114",
            "track": "RHPL in Track B",
            "chair": "TBA",
            "chairWebsite": "TBA",
            "talks": [
              {
                "id": "d3-ct-talk-5",
                "time": "16:35 \u2013 16:55",
                "title": "Complexity of Consistency Testing for the Release-Acquire Semantics",
                "speaker": "Sanchari Sil",
                "affiliation": "Chennai Mathematical Institute",
                "publishedAt": "FM '26",
                "venue": "LH 114"
              },
              {
                "id": "d3-ct-talk-6",
                "time": "16:55 \u2013 17:15",
                "title": "The Complexity of Coverability-Like Problems in Elementary Object Systems",
                "speaker": "Tephilla Prince",
                "affiliation": "Chennai Mathematical Institute",
                "publishedAt": "RP '25",
                "venue": "LH 114"
              }
            ]
          },
          {
            "id": "day-3-slot-10",
            "category": "ceremony",
            "time": "17:15 \u2013 17:25",
            "title": "Track B and RHPL Closing Ceremony",
            "venue": "LH 114"
          }
        ]
      }
    ],
    "lunch": {
      "id": "day-3-slot-5",
      "category": "meal",
      "time": "12:40 \u2013 14:00",
      "title": "Lunch",
      "venue": "Dining Hall"
    }
  }
];

// ==========================================
// 2. DETAILED TALKS LIST (FOR TALK DETAIL PAGES)
// ==========================================
export const talks = [
  {
    "id": "d1-c1-talk-2",
    "title": "IRIDIUM: A Framework for Statically Optimizing JavaScript Programs",
    "type": "Talk",
    "time": "10:35 – 10:55",
    "dateLabel": "December 16, 2026",
    "venue": "LH 111, IIT Delhi",
    "presenter": "Meetesh Kalpesh Mehta",
    "affiliation": "IIT Bombay",
    "authors": "Meetesh Kalpesh Mehta, Anirudh Garg, Aneeket Yadav, Manas Thakur",
    "publishedAt": "OOPSLA '26",
    "publicationUrl": "https://doi.org/10.1145/3798273",
    "abstract": "Abstract to be added once confirmed.",
    "references": [
      "Meetesh Kalpesh Mehta et al. 2026. IRIDIUM: A Framework for Statically Optimizing JavaScript Programs. Proc. ACM Program. Lang. 10, OOPSLA1."
    ]
  },
  {
    "id": "d2-c2-talk-2",
    "title": "PolyUFC: Polyhedral Compilation Meets Roofline Analysis for Uncore Frequency Capping",
    "type": "Talk",
    "time": "10:55 – 11:15",
    "dateLabel": "December 16, 2026",
    "venue": "LH 111, IIT Delhi",
    "presenter": "Nilesh Shah",
    "affiliation": "IIT Hyderabad",
    "authors": "Nilesh Shah, Ramakrishna Upadrasta",
    "publishedAt": "CGO '26",
    "publicationUrl": "https://doi.org/10.1109/CGO68049.2026.11395211",
    "abstract": "Abstract to be added once confirmed.",
    "references": [
      "N. R. Shah, M. V. V. S. M. Kumar, D. Baxi and R. Upadrasta, PolyUFC. IEEE/ACM CGO 2026."
    ]
  },
  {
    "id": "d1-c1-talk-3",
    "title": "JITTune: Static Analysis Guided Adaptive Optimization for Java Runtimes",
    "type": "Talk",
    "time": "11:15 – 11:30",
    "dateLabel": "December 16, 2026",
    "venue": "LH 111, IIT Delhi",
    "presenter": "Aditya Anand",
    "affiliation": "Indian Institute of Technology Bombay",
    "authors": "Aditya Anand, Manas Thakur",
    "publishedAt": "Unpublished",
    "publicationUrl": "",
    "abstract": "Abstract to be added once confirmed.",
    "references": []
  },
  {
    "id": "d1-pa2-talk-1",
    "title": "Yaksha-Prashna: Bridging the Semantic Gap in eBPF Bytecode Analysis and Diagnostics",
    "type": "Talk",
    "time": "11:35 – 11:55",
    "dateLabel": "December 16, 2026",
    "venue": "LH 111, IIT Delhi",
    "presenter": "Animesh Singh",
    "affiliation": "Indian Institute of Technology Hyderabad (IITH)",
    "authors": "Ramakrishna Upadrasta, S. VenkataKeerthy, Praveen Tammana, Sayandeep Sen, Palanivel Kodeswaran, Theophilus A. Benson, Pragna Mamidipaka, R V B R N Aaseesh, K Shiv Kumar, Animesh Singh",
    "publishedAt": "CO-NEXT '26",
    "publicationUrl": "https://openreview.net/forum?id=Wl3Wkpbq7f",
    "abstract": "Abstract to be added once confirmed.",
    "references": [
      "Yaksha-Prashna: Bridging the Semantic Gap in eBPF Bytecode Analysis and Diagnostics. CoNEXT 2026."
    ]
  },
  {
    "id": "d1-pa1-talk-2",
    "title": "Synergistic Program Analyzer",
    "type": "Talk",
    "time": "11:55 – 12:15",
    "dateLabel": "December 16, 2026",
    "venue": "LH 111, IIT Delhi",
    "presenter": "Komondoor V Raghavan",
    "affiliation": "Indian Institute of Science, Bengaluru",
    "authors": "Anshuman Dhuliya, Uday Khedker, Komondoor V Raghavan",
    "publishedAt": "SCP '26",
    "publicationUrl": "https://www.sciencedirect.com/",
    "abstract": "Abstract to be added once confirmed.",
    "references": [
      "A. Dhuliya, R. Komondoor, and U. Khedker. Synergistic Program Analyzer. Accepted for publication at Science of Computer Programming, 2026."
    ]
  },
  {
    "id": "d2-v-talk-2",
    "title": "LLM-assisted Object-Sensitive Pointer Analysis (LLM-OSPA)",
    "type": "Talk",
    "time": "12:15 – 12:35",
    "dateLabel": "December 16, 2026",
    "venue": "LH 111, IIT Delhi",
    "presenter": "Bharti Chimdyalwar",
    "affiliation": "TCS Research",
    "authors": "Priyanka Darke, Sahil Sulakhe, Abhishek Londhe, Supratik Chakraborty",
    "publishedAt": "ICECCS '26",
    "publicationUrl": "",
    "abstract": "Abstract to be added once confirmed.",
    "references": [
      "Bharti Chimdyalwar et al. 30th International Conference on Engineering of Complex Computer Systems (ICECCS 2026)."
    ]
  },
  {
    "id": "d1-fv-talk-1",
    "title": "Type-checking for Pattern-based Tree Transformations",
    "type": "Talk",
    "time": "15:30 – 16:00",
    "dateLabel": "December 16, 2026",
    "venue": "LH 114, IIT Delhi",
    "presenter": "C Aiswarya, Sahil Mhaskar and M. Praveen",
    "affiliation": "Chennai Mathematical Institute",
    "authors": "C Aiswarya, Sahil Mhaskar, M. Praveen",
    "publishedAt": "Unpublished",
    "publicationUrl": "",
    "abstract": "Abstract to be added once confirmed.",
    "references": []
  },
  {
    "id": "d1-fv-talk-2",
    "title": "CEGAR-Based Verification of Temporal Properties of Infinite-State Systems",
    "type": "Talk",
    "time": "16:00 – 16:30",
    "dateLabel": "December 16, 2026",
    "venue": "LH 114, IIT Delhi",
    "presenter": "Alvin George, Deepak D'Souza and Pavithra Prabhakar",
    "affiliation": "IISc, Bengaluru / Kansas State University",
    "authors": "Alvin George, Deepak D'Souza, Pavithra Prabhakar",
    "publishedAt": "Unpublished",
    "publicationUrl": "",
    "abstract": "Abstract to be added once confirmed.",
    "references": []
  },
  {
    "id": "d1-fv-talk-3",
    "title": "Cooperative Verification for Arithmetic Overflows",
    "type": "Talk",
    "time": "16:30 – 17:00",
    "dateLabel": "December 16, 2026",
    "venue": "LH 114, IIT Delhi",
    "presenter": "Ravindra Metta, Kumar Madhukar and Samarjit Chakraborty",
    "affiliation": "TCS Research / IIT Delhi / UNC Chapel Hill",
    "authors": "Ravindra Metta, Kumar Madhukar, Samarjit Chakraborty",
    "publishedAt": "Unpublished",
    "publicationUrl": "",
    "abstract": "Abstract to be added once confirmed.",
    "references": []
  },
  {
    "id": "d2-v-talk-3",
    "title": "On the Cryptographic high-assurance of ML-KEM",
    "type": "Talk",
    "time": "17:00 – 17:15",
    "dateLabel": "December 16, 2026",
    "venue": "LH 114, IIT Delhi",
    "presenter": "Shashi Kant Pandey",
    "affiliation": "Society for Electronic Transections and Security(Under O/o PSA to GOI)",
    "authors": "Shashi Kant Pandey, Varsha Jarali",
    "publishedAt": "Unpublished",
    "publicationUrl": "",
    "abstract": "Abstract to be added once confirmed.",
    "references": []
  },
  {
    "id": "d2-v-talk-4",
    "title": "Frameworks and Tactics for Undecidability in Lean 4",
    "type": "Talk",
    "time": "17:15 – 17:30",
    "dateLabel": "December 16, 2026",
    "venue": "LH 114, IIT Delhi",
    "presenter": "T.V.H. Prathamesh",
    "affiliation": "Krea University",
    "authors": "Akhilesh Balaji, Shashank Pandey, T.V.H. Prathamesh, Kshitij Salunke, Aalok Thakkar",
    "publishedAt": "Unpublished",
    "publicationUrl": "",
    "abstract": "Abstract to be added once confirmed.",
    "references": []
  },
  {
    "id": "d2-v-talk-1",
    "title": "Verification Modulo Tested Library Contracts",
    "type": "Talk",
    "time": "10:30 – 10:50",
    "dateLabel": "December 17, 2026",
    "venue": "LH 111, IIT Delhi",
    "presenter": "Abhishek Uppar",
    "affiliation": "IISc, Bengaluru",
    "authors": "Abhishek Uppar, Omar Muhammad, Sumanth Prabhu, Deepak D'Souza, P. Madhusudhan, Adithya Murali",
    "publishedAt": "PLDI '26",
    "publicationUrl": "https://doi.org/10.1145/3808305",
    "abstract": "Abstract to be added once confirmed.",
    "references": [
      "Abhishek Uppar et al. Verification Modulo Tested Library Contracts. PACMPL (PLDI 2026)."
    ]
  },
  {
    "id": "d1-pa2-talk-2",
    "title": "How Hard Is WCET to Hit? Quantifying WCET Input-Space Density",
    "type": "Talk",
    "time": "10:50 – 11:10",
    "dateLabel": "December 17, 2026",
    "venue": "LH 111, IIT Delhi",
    "presenter": "Ravindra Metta",
    "affiliation": "TCS Research",
    "authors": "Ravindra Metta",
    "publishedAt": "RTSS '26",
    "publicationUrl": "",
    "abstract": "Abstract to be added once confirmed.",
    "references": [
      "Work-in-Progress: How Hard Is WCET to Hit? Quantifying WCET Input-Space Density. RTSS 2026."
    ]
  },
  {
    "id": "d1-pa1-talk-1",
    "title": "Strategy-Based Verification of Java Programs: From Benchmark Success to Practical Scale",
    "type": "Talk",
    "time": "11:10 – 11:30",
    "dateLabel": "December 17, 2026",
    "venue": "LH 111, IIT Delhi",
    "presenter": "Priyanka Darke",
    "affiliation": "TCS Research",
    "authors": "Bharti Chimdyalwar, Sahil Sulakhe, Manoj Alladawar",
    "publishedAt": "APSEC '26",
    "publicationUrl": "",
    "abstract": "Abstract to be added once confirmed.",
    "references": [
      "Chimdyalwar, B., Darke, P., Sulakhe, S., & Alladawar, M. (2026). On strategy-based verification of Java programs. APSEC."
    ]
  },
  {
    "id": "d3-c3-talk-1",
    "title": "CPerfSmith: A Randomized C Program Generator for Performance-Oriented Compiler Testing",
    "type": "Talk",
    "time": "11:35 – 11:50",
    "dateLabel": "December 17, 2026",
    "venue": "LH 111, IIT Delhi",
    "presenter": "Ruchi kumari",
    "affiliation": "IIT Roorkee",
    "authors": "Yashwanth Boda, Abhijit Chunduri, Ruchi Kumari, Awanish Pandey",
    "publishedAt": "CC '26",
    "publicationUrl": "https://doi.org/10.1145/3771775.3786271",
    "abstract": "Abstract to be added once confirmed.",
    "references": [
      "Yashwanth Boda et al. 2026. CPerfSmith: A Randomized C Program Generator for Compiler Testing. CC '26."
    ]
  },
  {
    "id": "d3-c3-talk-2",
    "title": "CoS-SSA: SSA for Sparse Context-Sensitive Interprocedural Analysis and Optimization",
    "type": "Talk",
    "time": "11:50 – 12:05",
    "dateLabel": "December 17, 2026",
    "venue": "LH 111, IIT Delhi",
    "presenter": "Supriya Bhide",
    "affiliation": "Indian Institute of Technology Bombay",
    "authors": "Supriya Bhide, Uday Khedker, Pritam M Gharat",
    "publishedAt": "Unpublished",
    "publicationUrl": "",
    "abstract": "Abstract to be added once confirmed.",
    "references": []
  },
  {
    "id": "d3-c3-talk-3",
    "title": "Topology-Only Nodes: Compressing Dependency Graphs for Query-Based Incremental Compilation",
    "type": "Talk",
    "time": "12:05 – 12:20",
    "dateLabel": "December 17, 2026",
    "venue": "LH 111, IIT Delhi",
    "presenter": "Tymoteusz Kucharek",
    "affiliation": "DuckType Ltd., University of Warsaw",
    "authors": "Tymoteusz Kucharek, Andrzej Radziminski, Piotr Trzaskowski",
    "publishedAt": "Unpublished",
    "publicationUrl": "",
    "abstract": "Abstract to be added once confirmed.",
    "references": []
  },
  {
    "id": "d2-c2-talk-3",
    "title": "Where Should Test-Time Compute Go for LLVM Bug Repair? A Verifier-First Study on a Compiler Build Farm",
    "type": "Talk",
    "time": "12:20 – 12:40",
    "dateLabel": "December 17, 2026",
    "venue": "LH 111, IIT Delhi",
    "presenter": "Ashutosh Pandey",
    "affiliation": "Advanced Micro Devices (AMD)",
    "authors": "Ashutosh Pandey",
    "publishedAt": "Unpublished",
    "publicationUrl": "",
    "abstract": "Abstract to be added once confirmed.",
    "references": []
  },
  {
    "id": "d2-mdp-talk-1",
    "title": "Liquid Tree Automata: Automata, Refinements and Synthesis",
    "type": "Talk",
    "time": "15:30 – 15:50",
    "dateLabel": "December 17, 2026",
    "venue": "LH 114, IIT Delhi",
    "presenter": "Ashish Mishra",
    "affiliation": "IITH",
    "authors": "Ashish Mishra, Suresh Jagannathan",
    "publishedAt": "CAV '26",
    "publicationUrl": "https://doi.org/10.1007/978-3-032-32519-8_15",
    "abstract": "Abstract to be added once confirmed.",
    "references": [
      "Ashish Mishra and Suresh Jagannathan. 2026. Liquid Tree Automata. CAV 2026."
    ]
  },
  {
    "id": "d2-mdp-talk-2",
    "title": "Sure-almost-sure Window Mean Payoff in MDPs",
    "type": "Talk",
    "time": "15:50 – 16:10",
    "dateLabel": "December 17, 2026",
    "venue": "LH 114, IIT Delhi",
    "presenter": "Pranshu Gaba",
    "affiliation": "TIFR Mumbai",
    "authors": "Pranshu Gaba, Shibashis Guha",
    "publishedAt": "CONCUR '26",
    "publicationUrl": "https://doi.org/10.4230/LIPIcs.CONCUR.2026.36",
    "abstract": "Abstract to be added once confirmed.",
    "references": [
      "Sure-almost-sure and Sure-limit-sure Window Mean Payoff in MDPs. CONCUR 2026."
    ]
  },
  {
    "id": "d2-c2-talk-1",
    "title": "Beyond Java 6: Reviving Reflection-Aware Static Analysis for Modern JVMs",
    "type": "Talk",
    "time": "10:30 – 10:50",
    "dateLabel": "December 18, 2026",
    "venue": "LH 111, IIT Delhi",
    "presenter": "Gauravsingh Sisodia",
    "affiliation": "Sardar Patel Institute of Technology",
    "authors": "Poorna Teja Pasala, Aditya Anand, Gauravsingh Sisodia, Manas Thakur",
    "publishedAt": "VMIL '26",
    "publicationUrl": "https://doi.org/10.1145/3840562.3844973",
    "abstract": "Abstract to be added once confirmed.",
    "references": [
      "Gauravsingh Sisodia et al. 2026. Beyond Java 6: Reviving Reflection-Aware Static Analysis for Modern JVMs. VMIL '26."
    ]
  },
  {
    "id": "d1-c1-talk-1",
    "title": "Selective Value-Object Inlining using Hybrid Static and Dynamic Analysis",
    "type": "Talk",
    "time": "10:50 – 11:10",
    "dateLabel": "December 18, 2026",
    "venue": "LH 111, IIT Delhi",
    "presenter": "Arjun H Kumar",
    "affiliation": "Advanced Micro Devices",
    "authors": "Arjun H Kumar, Manas Thakur",
    "publishedAt": "CGO '26",
    "publicationUrl": "https://ieeexplore.ieee.org/",
    "abstract": "Abstract to be added once confirmed.",
    "references": [
      "VFlatten: Selective Value-Object Flattening using Hybrid Static and Dynamic Analysis, A.H. Kumar et al., 2026 IEEE/ACM CGO, Sydney."
    ]
  },
  {
    "id": "d1-pa1-talk-3",
    "title": "Sw-BCoT: Program Slicing of Heterogeneous Programs with LLMs",
    "type": "Talk",
    "time": "11:10 – 11:30",
    "dateLabel": "December 18, 2026",
    "venue": "LH 111, IIT Delhi",
    "presenter": "Raveendra Kumar Medicherla",
    "affiliation": "TCS Research, Tata Consultancy Services",
    "authors": "Aishwarya Malvade, Raveendra Kumar Medicherla, Shrishti Pradhan, Manasi Patwardhan",
    "publishedAt": "ICSME '26",
    "publicationUrl": "",
    "abstract": "Abstract to be added once confirmed.",
    "references": [
      "PolySlice: Towards LLM Agents for Program Slicing of Heterogeneous Code Repository. ICSME 2026, ERA track."
    ]
  },
  {
    "id": "d3-vp-talk-2",
    "title": "Recurrence-seeking Tests for Non-Termination",
    "type": "Talk",
    "time": "11:35 – 11:55",
    "dateLabel": "December 18, 2026",
    "venue": "LH 114, IIT Delhi",
    "presenter": "Ravindra Metta",
    "affiliation": "TCS Research, India",
    "authors": "Hrishikesh Karmarkar, Ravindra Metta, Kumar Madhukar, Supratik Chakraborty and Samarjit Chakraborty",
    "publishedAt": "SPIN '26 (Best Paper)",
    "publicationUrl": "",
    "abstract": "Abstract to be added once confirmed.",
    "references": [
      "Recurrence-seeking Tests for Non-termination. 32nd International SPIN symposium on Model Checking of Software (SPIN 2026)."
    ]
  },
  {
    "id": "d3-vp-talk-1",
    "title": "Anvil: An HDL for Safer Yet Expressive Hardware Design",
    "type": "Talk",
    "time": "11:55 – 12:15",
    "dateLabel": "December 18, 2026",
    "venue": "LH 114, IIT Delhi",
    "presenter": "Aditya Ranjan Jha",
    "affiliation": "National University of Singapore",
    "authors": "Jason Zhijingcheng Yu, Aditya Ranjan Jha, Umang Mathur, Trevor E. Carlson and Prateek Saxena",
    "publishedAt": "ASPLOS '26, LATTE '26",
    "publicationUrl": [
                  {
                    "name": "ASPLOS '26",
                    "url": "https://dl.acm.org/doi/10.1145/3779212.3790125"
                  },
                  {
                    "name": "LATTE '26",
                    "url": "https://latte-workshop.org/2026/papers/anvil.pdf"
                  }
                ],
    "abstract": "Abstract to be added once confirmed.",
    "references": [
      "Anvil: An HDL for Safer Yet Expressive Hardware Design. ASPLOS 2026."
    ]
  },
  {
    "id": "d3-vp-talk-3",
    "title": "LLM-Assisted Unsatisfiability Proofs for Satisfiability Modulo Theories, Oracles, and Natural Language",
    "type": "Talk",
    "time": "12:15 – 12:35",
    "dateLabel": "December 18, 2026",
    "venue": "LH 114, IIT Delhi",
    "presenter": "Sumit Lahiri",
    "affiliation": "Qualcomm",
    "authors": "Gourav Takhar, Sumit Lahiri, Pankaj Kumar Kalita and Subhajit Roy",
    "publishedAt": "OOPSLA '26",
    "publicationUrl": "https://dl.acm.org/doi/10.1145/3839451",
    "abstract": "Abstract to be added once confirmed.",
    "references": [
      "LLM-Assisted Unsatisfiability Proofs for Satisfiability Modulo Theories. PACMPL OOPSLA2."
    ]
  },
  {
    "id": "d3-ct-talk-1",
    "title": "A Dynamic Partial-Order Reduction Algorithm for Verifying Probabilistic Systems",
    "type": "Talk",
    "time": "15:30 – 15:45",
    "dateLabel": "December 18, 2026",
    "venue": "LH 111, IIT Delhi",
    "presenter": "Arpan Bag",
    "affiliation": "Chennai Mathematical Institute",
    "authors": "Arpan Bag, Mandayam Srivas, Subodh Sharma",
    "publishedAt": "Unpublished",
    "publicationUrl": "",
    "abstract": "Abstract to be added once confirmed.",
    "references": []
  },
  {
    "id": "d3-ct-talk-2",
    "title": "Detecting Linearizability Violations of Concurrent Libraries under Weak Memory Models",
    "type": "Talk",
    "time": "15:45 – 16:00",
    "dateLabel": "December 18, 2026",
    "venue": "LH 111, IIT Delhi",
    "presenter": "Jay R Rathi",
    "affiliation": "IIT Madras",
    "authors": "Jay R Rathi, Kartik Nagar",
    "publishedAt": "Unpublished",
    "publicationUrl": "",
    "abstract": "Abstract to be added once confirmed.",
    "references": []
  },
  {
    "id": "d3-ct-talk-3",
    "title": "Systematic vs. Sampling-Based Dynamic Data Race Detection: RaceHunter, TSan, and KCSAN on an Industrial RTOS",
    "type": "Talk",
    "time": "16:00 – 16:15",
    "dateLabel": "December 18, 2026",
    "venue": "LH 111, IIT Delhi",
    "presenter": "Vadim Mutilin",
    "affiliation": "Ivannikov Institute for System Programming, Russian Academy of Sciences",
    "authors": "Evgeny Gerlits, Vadim Mutilin",
    "publishedAt": "Unpublished",
    "publicationUrl": "",
    "abstract": "Abstract to be added once confirmed.",
    "references": [
      "E. Gerlits. Detecting data races in real-time operating systems with RaceHunter tool. CSIT."
    ]
  },
  {
    "id": "d3-ct-talk-4",
    "title": "Emdash: Functorial Type Theory for Computational Mathematics",
    "type": "Talk",
    "time": "16:15 – 16:30",
    "dateLabel": "December 18, 2026",
    "venue": "LH 111, IIT Delhi",
    "presenter": "Christopher Mary Kouam",
    "affiliation": "IIT Delhi",
    "authors": "Christopher Mary Kouam",
    "publishedAt": "Unpublished",
    "publicationUrl": "https://github.com/hotdocx/emdash",
    "abstract": "Abstract to be added once confirmed.",
    "references": [
      "Innovations in Compiler Technology (IICT 2026) poster presentation."
    ]
  },
  {
    "id": "d3-ct-talk-5",
    "title": "Complexity of Consistency Testing for the Release-Acquire Semantics",
    "type": "Talk",
    "time": "16:35 – 16:55",
    "dateLabel": "December 18, 2026",
    "venue": "LH 114, IIT Delhi",
    "presenter": "Sanchari Sil",
    "affiliation": "Chennai Mathematical Institute",
    "authors": "R Govind, S Krishna, Sanchari Sil and B Srivathsan",
    "publishedAt": "FM '26",
    "publicationUrl": "",
    "abstract": "Abstract to be added once confirmed.",
    "references": [
      "R Govind, S Krishna, Sanchari Sil, B Srivathsan. Complexity of Consistency Testing for the Release-Acquire Semantics. FM '26."
    ]
  },
  {
    "id": "d3-ct-talk-6",
    "title": "The Complexity of Coverability-Like Problems in Elementary Object Systems",
    "type": "Talk",
    "time": "16:55 – 17:15",
    "dateLabel": "December 18, 2026",
    "venue": "LH 114, IIT Delhi",
    "presenter": "Tephilla Prince",
    "affiliation": "Chennai Mathematical Institute",
    "authors": "Francesco Di Cosmo, Soumodev Mal and Tephilla Prince",
    "publishedAt": "RP '25",
    "publicationUrl": "https://doi.org/10.1007/978-3-032-09524-4_11",
    "abstract": "Abstract to be added once confirmed.",
    "references": [
      "Nets-Within-Nets Through the Lens of Data Nets, Reachability Problems 2025."
    ]
  }
];