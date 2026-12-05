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
            id: "day-1-slot-1",
            category: "keynote",
            time: "09:00 \u2013 10:00",
            title: "FSTTCS Invited talk",
            venue: "TBA",
          },
          {
            id: "day-1-slot-2",
            category: "break",
            time: "10:00 \u2013 10:35",
            title: "Coffee Break",
            venue: "TBA",
          },
          {
            id: "day-1-slot-3",
            category: "ceremony",
            time: "10:35 \u2013 10:40",
            title: "RHPL Opening Ceremony",
            venue: "TBA",
          },
          {
            id: "day-1-slot-4",
            category: "session",
            time: "10:40 \u2013 11:40",
            title: "Compilers - I",
            venue: "TBA",
            chair: "TBA",
            chairWebsite: "TBA",
            talks: [
              {
                id: "d1-c1-talk-2",
                time: "10:40 \u2013 11:00",
                title:
                  "IRIDIUM: A Framework for Statically Optimizing JavaScript Programs",
                speaker: "Meetesh Kalpesh Mehta",
                affiliation: "IIT Bombay",
                publishedAt: "OOPSLA '26",
                venue: "TBA",
              },
              {
                id: "d2-c2-talk-2",
                time: "11:00 \u2013 11:20",
                title:
                  "PolyUFC: Polyhedral Compilation Meets Roofline Analysis for Uncore Frequency Capping",
                speaker: "Nilesh Shah",
                affiliation: "IIT Hyderabad",
                publishedAt: "CGO '26",
                venue: "TBA",
              },
              {
                id: "d1-c1-talk-3",
                time: "11:20 \u2013 11:40",
                title:
                  "CPerfSmith: A Randomized C Program Generator for Performance-Oriented Compiler Testing",
                speaker: "Ruchi Kumari",
                affiliation: "IIT Roorkee",
                publishedAt: "CC '26",
                venue: "TBA",
              },
            ],
          },
          {
            id: "day-1-slot-5",
            category: "session",
            time: "11:40 \u2013 12:40",
            title: "Program Analysis - I",
            venue: "TBA",
            chair: "TBA",
            chairWebsite: "TBA",
            talks: [
              {
                id: "d1-pa2-talk-1",
                time: "11:40 \u2013 12:00",
                title:
                  "Yaksha-Prashna: Bridging the Semantic Gap in eBPF Bytecode Analysis and Diagnostics",
                speaker: "Animesh Singh",
                affiliation: "IIT Hyderabad",
                publishedAt: "CO-NEXT '26",
                venue: "TBA",
              },
              {
                id: "d1-pa1-talk-2",
                time: "12:00 \u2013 12:20",
                title: "Synergistic Program Analyzer",
                speaker: "Komondoor V Raghavan",
                affiliation: "IISc, Bengaluru",
                publishedAt: "SCP '26",
                venue: "TBA",
              },
              {
                id: "d2-v-talk-2",
                time: "12:20 \u2013 12:40",
                title:
                  "LLM-Assisted Object-Sensitive Pointer Analysis (LLM-OSPA)",
                speaker: "Bharti Chimdyalwar",
                affiliation: "TCS Research",
                publishedAt: "ICECCS '26",
                venue: "TBA",
              },
            ],
          },
        ],
      },
      {
        blockName: "Afternoon & Evening Session",
        timeRange: "14:00 \u2013 17:30",
        items: [
          {
            id: "day-1-slot-7",
            category: "keynote",
            time: "14:00 \u2013 15:00",
            title: "FSTTCS Invited talk",
            venue: "TBA",
          },
          {
            id: "day-1-slot-8",
            category: "break",
            time: "15:00 \u2013 15:35",
            title: "Coffee Break",
            venue: "TBA",
          },
          {
            id: "day-1-slot-9",
            category: "session",
            time: "15:35 \u2013 17:05",
            title: "Formal Verification",
            venue: "TBA",
            track: "Track B in RHPL",
            chair: "TBA",
            chairWebsite: "TBA",
            talks: [
              {
                id: "d1-fv-talk-1",
                time: "15:35 \u2013 16:05",
                title: "Type-Checking for Pattern-Based Tree Transformations",
                speaker: "C Aiswarya, Sahil Mhaskar and M. Praveen",
                affiliation: "Chennai Mathematical Institute",
                publishedAt: "FSTTCS'26",
                venue: "TBA",
              },
              {
                id: "d1-fv-talk-2",
                time: "16:05 \u2013 16:35",
                title:
                  "CEGAR-Based Verification of Temporal Properties of Infinite-State Systems",
                speaker: "Alvin George, Deepak D'Souza and Pavithra Prabhakar",
                affiliation: "IISc, Bengaluru / Kansas State University, USA",
                publishedAt: "FSTTCS'26",
                venue: "TBA",
              },
              {
                id: "d1-fv-talk-3",
                time: "16:35 \u2013 17:05",
                title: "Cooperative Verification for Arithmetic Overflows",
                speaker:
                  "Ravindra Metta, Kumar Madhukar and Samarjit Chakraborty",
                affiliation: "TCS Research / IIT Delhi / UNC Chapel Hill",
                publishedAt: "FSTTCS'26",
                venue: "TBA",
              },
            ],
          },
          {
            id: "day-1-slot-10",
            category: "session",
            time: "17:05 \u2013 17:35",
            title: "Formal Verification",
            track: "RHPL in Track B",
            venue: "TBA",
            chair: "TBA",
            chairWebsite: "TBA",
            talks: [
              {
                id: "d2-v-talk-3",
                time: "17:05 \u2013 17:20",
                title: "On the Cryptographic High-Assurance of ML-KEM",
                speaker: "Shashi Kant Pandey",
                affiliation: "SETS",
                publishedAt: "Unpublished",
                venue: "TBA",
              },
              {
                id: "d2-v-talk-4",
                time: "17:20 \u2013 17:35",
                title: "Frameworks and Tactics for Undecidability in Lean 4",
                speaker: "T V H Prathamesh",
                affiliation: "Krea University",
                publishedAt: "Unpublished",
                venue: "TBA",
              },
            ],
          },
        ],
      },
    ],
    lunch: {
      id: "day-1-slot-6",
      category: "meal",
      time: "12:40 \u2013 14:00",
      title: "Lunch (includes poster session from 13:00 - 13:45)",
      venue: "TBA",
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
        timeRange: "09:00 \u2013 12:40",
        items: [
          {
            id: "day-2-slot-1",
            category: "keynote",
            time: "09:00 \u2013 10:00",
            title: "FSTTCS Invited talk",
            venue: "TBA",
          },
          {
            id: "day-2-slot-2",
            category: "break",
            time: "10:00 \u2013 10:35",
            title: "Coffee Break",
            venue: "TBA",
          },
          {
            id: "day-2-slot-3",
            category: "session",
            time: "10:35 \u2013 11:35",
            title: "Verification and Testing",
            venue: "TBA",
            chair: "TBA",
            chairWebsite: "TBA",
            talks: [
              {
                id: "d2-v-talk-1",
                time: "10:35 \u2013 10:55",
                title: "Verification Modulo Tested Library Contracts",
                speaker: "Abhishek Uppar",
                affiliation: "IISc, Bengaluru",
                publishedAt: "PLDI '26",
                venue: "TBA",
              },
              {
                id: "d1-pa2-talk-2",
                time: "10:55 \u2013 11:15",
                title:
                  "How Hard Is WCET to Hit? Quantifying WCET Input-Space Density",
                speaker: "Ravindra Metta",
                affiliation: "TCS Research",
                publishedAt: "RTSS '26",
                venue: "TBA",
              },
              {
                id: "d1-pa1-talk-1",
                time: "11:15 \u2013 11:35",
                title:
                  "Strategy-Based Verification of Java Programs: From Benchmark Success to Practical Scale",
                speaker: "Priyanka Darke",
                affiliation: "TCS Research",
                publishedAt: "APSEC '26",
                venue: "TBA",
              },
            ],
          },
          {
            id: "day-2-slot-4",
            category: "session",
            time: "11:40 \u2013 12:45",
            title: "Compilers - II",
            venue: "TBA",
            chair: "TBA",
            chairWebsite: "TBA",
            talks: [
              {
                id: "d3-c3-talk-1",
                time: "11:40 \u2013 11:55",
                title:
                  "CoS-SSA: SSA for Sparse Context-Sensitive Interprocedural Analysis and Optimization",
                speaker: "Supriya Bhide",
                affiliation: "IIT Bombay",
                publishedAt: "Unpublished",
                venue: "TBA",
              },
              {
                id: "d3-c3-talk-2",
                time: "11:55 \u2013 12:10",
                title:
                  "Topology-Only Nodes: Compressing Dependency Graphs for Query-Based Incremental Compilation",
                speaker: "Tymoteusz Kucharek",
                affiliation: "DuckType Ltd., University of Warsaw",
                publishedAt: "Unpublished",
                venue: "TBA",
              },
              {
                id: "d3-c3-talk-3",
                time: "12:10 \u2013 12:25",
                title:
                  "JITTune: Static Analysis Guided Adaptive Optimization for Java Runtimes",
                speaker: "Aditya Anand",
                affiliation: "IIT Bombay",
                publishedAt: "Unpublished",
                venue: "TBA",
              },
              {
                id: "d2-c2-talk-3",
                time: "12:25 \u2013 12:40",
                title:
                  "Where Should Test-Time Compute Go for LLVM Bug Repair? A Verifier-First Study on a Compiler Build Farm",
                speaker: "Ashutosh Pandey",
                affiliation: "Advanced Micro Devices (AMD)",
                publishedAt: "Unpublished",
                venue: "TBA",
              },
            ],
          },
        ],
      },
      {
        blockName: "Afternoon & Evening Session",
        timeRange: "14:00 \u2013 22:00",
        items: [
          {
            id: "day-2-slot-6",
            category: "keynote",
            time: "14:00 \u2013 15:00",
            title: "FSTTCS Invited talk",
            venue: "TBA",
          },
          {
            id: "day-2-slot-7",
            category: "break",
            time: "15:00 \u2013 15:35",
            title: "Coffee Break",
            venue: "TBA",
          },
          {
            id: "day-2-slot-8",
            category: "session",
            time: "15:35 \u2013 16:15",
            title: "Automata and MDPs",
            venue: "TBA",
            track: "RHPL in Track B",
            chair: "TBA",
            chairWebsite: "TBA",
            talks: [
              {
                id: "d2-mdp-talk-1",
                time: "15:35 \u2013 15:55",
                title:
                  "Liquid Tree Automata: Automata, Refinements and Synthesis",
                speaker: "Ashish Mishra",
                affiliation: "IIT Hyderabad,",
                publishedAt: "CAV '26",
                venue: "TBA",
              },
              {
                id: "d2-mdp-talk-2",
                time: "15:55 \u2013 16:15",
                title: "Sure-Almost-Sure Window Mean Payoff in MDPs",
                speaker: "Pranshu Gaba",
                affiliation: "TIFR Mumbai",
                publishedAt: "CONCUR '26",
                venue: "TBA",
              },
            ],
          },
          {
            id: "day-2-slot-9",
            category: "panel",
            time: "16:20 \u2013 17:20",
            title: "Panel Discussion",
            venue: "TBA",
            track: "RHPL in Track B",
            moderator: "Ashish Mishra",
            moderatorWebsite: "",
            link: "/panel_discussion",
            affiliation: "IIT Hyderabad,",
            talks: [
              {
                id: "d2-panel-1",
                title: "Formal Verification in the Age of AI",
                // "moderator": "Ashish Mishra",
                affiliation: "IIT Hyderabad,",
              },
            ],
          },
          {
            id: "day-2-slot-10",
            category: "ceremony",
            time: "17:35 \u2013 19:00", //previously 17:30
            borderTheme: "blue",
            title: "IARCS Business Meet",
            venue: "TBA",
          },
          {
            id: "day-2-slot-11",
            category: "meal",
            time: "19:00 \u2013 22:00",
            title: "Conference Dinner",
            venue: "TBA",
          },
        ],
      },
    ],
    lunch: {
      id: "day-2-slot-5",
      category: "meal",
      time: "12:40 \u2013 14:00",
      title: "Lunch (includes poster session from 13:00 - 13:45)",
      venue: "TBA",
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
        timeRange: "09:00 \u2013 12:40",
        items: [
          {
            id: "day-3-slot-1",
            category: "keynote",
            time: "09:00 \u2013 10:00",
            title: "FSTTCS Invited talk",
            venue: "TBA",
          },
          {
            id: "day-3-slot-2",
            category: "break",
            time: "10:00 \u2013 10:35",
            title: "Coffee Break",
            venue: "TBA",
          },
          {
            id: "day-3-slot-3",
            category: "session",
            time: "10:35 \u2013 11:35",
            title: "Program Analysis - II",
            venue: "TBA",
            chair: "TBA",
            chairWebsite: "TBA",
            talks: [
              {
                id: "d2-c2-talk-1",
                time: "10:35 \u2013 10:55",
                title:
                  "Beyond Java 6: Reviving Reflection-Aware Static Analysis for Modern JVMs",
                speaker: "Gauravsingh Sisodia",
                affiliation: "Sardar Patel Institute of Technology",
                publishedAt: "VMIL '26",
                venue: "TBA",
              },
              {
                id: "d1-c1-talk-1",
                time: "10:55 \u2013 11:15",
                title:
                  "Sw-BCoT: Program Slicing of Heterogeneous Programs with LLMs",
                speaker: "Raveendra Kumar Medicherla",
                affiliation: "TCS Research",
                publishedAt: "ICSME '26",
                venue: "TBA",
              },
              {
                id: "d1-pa1-talk-3",
                time: "11:15 \u2013 11:35",
                title:
                  "Selective Value-Object Inlining using Hybrid Static and Dynamic Analysis",
                speaker: "Arjun H Kumar",
                affiliation: "Advanced Micro Devices (AMD)",
                publishedAt: "CGO '26",
                venue: "TBA",
              },
            ],
          },
          {
            id: "day-3-slot-4",
            category: "session",
            time: "11:40 \u2013 12:40",
            title: "Practical Verification and Language Design",
            venue: "TBA",
            track: "RHPL in Track B",
            chair: "TBA",
            chairWebsite: "TBA",
            talks: [
              {
                id: "d3-vp-talk-2",
                time: "11:40 \u2013 12:00",
                title: "Recurrence-Seeking Tests for Non-Termination",
                speaker: "Ravindra Metta",
                affiliation: "TCS Research",
                publishedAt: "SPIN '26 (Best Paper)",
                venue: "TBA",
              },
              {
                id: "d3-vp-talk-1",
                time: "12:00 \u2013 12:20",
                title: "Anvil: An HDL for Safer Yet Expressive Hardware Design",
                presenter: "Aditya Ranjan Jha",
                affiliation: "National University of Singapore",
                venue: "TBA",
                // Structured array with distinct venue and URL pairs:
                publications: [
                  {
                    name: "ASPLOS '26",
                    url: "https://dl.acm.org/doi/10.1145/3779212.3790125",
                  },
                  {
                    name: "LATTE '26",
                    url: "https://latte-workshop.org/2026/papers/anvil.pdf",
                  },
                ],
                abstract:
                  "Hardware description languages (HDLs) shape how we design digital hardware. Popular HDLs such as SystemVerilog provide expressive abstractions for efficient hardware design but leave the process error-prone. Much effort goes into verifying hardware designs after they have been written. In this talk, I will motivate the need for HDLs that provide safety guarantees by construction without compromising the expressiveness required for efficient hardware design.\n\nWe propose Anvil [1], a general-purpose HDL that provides expressive yet safe abstractions for hardware design. Anvil retains the register-transfer-level (RTL) view of hardware, giving designers explicit control over registers, wires, and individual clock cycles. The core abstraction in Anvil is synchronous message passing, through which concurrent processes interact by sending and receiving values over channels. I will introduce the language and its core abstractions and present two novel type systems that leverage these abstractions to prevent common classes of errors at compile time.\n\nFirst, I will present Anvil's type system for timing safety. In hardware, values shared between components may need to remain stable across multiple clock cycles. Anvil makes these requirements explicit through timing contracts at component interfaces. Its type system ensures that a component neither uses a value outside its lifetime nor modifies a value while another component is still using it. These lifetimes can be dynamic, varying with the execution of the circuit.\n\nNext, I will present Pact [2], a type system for communication safety. Beyond ensuring the validity of exchanged values, we need to ensure that components agree on when to exchange them and that their composition is free of communication deadlocks. Pact characterizes the communication and control behaviour of individual components through types and reasons about their compatibility. Both type systems are modular and compositional, supporting the incremental design of large hardware systems. Our evaluated designs incur no additional clock cycles and little area overhead.\n\nFinally, I will briefly discuss our ongoing efforts towards extending the scope of compile-time verification to other properties, such as temporal information flow in hardware [3]. I will also highlight the tools and artefacts [4] we have developed to make Anvil a practical and usable HDL.",
                references: [
                  {
                    id: 1,
                    type: "Conference paper",
                    title:
                      "Anvil: A General-Purpose Timing-Safe Hardware Description Language",
                    authors:
                      "Jason Zhijingcheng Yu, Aditya Ranjan Jha, Umang Mathur, Trevor E. Carlson, Prateek Saxena",
                    venue: "ASPLOS",
                    year: 2026,
                    doi: "https://doi.org/10.1145/3779212.3790125",
                  },
                  {
                    id: 2,
                    type: "Conference paper",
                    title:
                      "A Type System for Communication-Safe Hardware Design",
                    authors:
                      "Aditya Ranjan Jha, Jason Zhijingcheng Yu, Umang Mathur, Prateek Saxena",
                    venue: "POPL",
                    year: 2027,
                    doi: "https://arxiv.org/abs/2610.26599",
                  },
                  {
                    id: 3,
                    type: "Unpublished",
                    title: "Modular Verification of Leakage Contracts",
                    authors: "Aditya Ranjan Jha",
                    venue: "PLDI SRC",
                    year: 2026,
                    doi: "https://pldi26.sigplan.org/details/pldi-2026-src/10/Modular-Verification-of-Leakage-Contracts",
                  },
                  {
                    id: 4,
                    type: "Unpublished",
                    title: "AnvilHDL: Compiler, Tools, and Research Artefacts",
                    authors: "AnvilHDL Contributors",
                    venue: "NA",
                    year: 2026,
                    doi: "https://github.com/AnvilHDL",
                  },
                ],
              },
              {
                id: "d3-vp-talk-3",
                time: "12:20 \u2013 12:40",
                title:
                  "LLM-Assisted Unsatisfiability Proofs for Satisfiability Modulo Theories, Oracles, and Natural Language",
                speaker: "Sumit Lahiri",
                affiliation: "Qualcomm",
                publishedAt: "OOPSLA '26",
                venue: "TBA",
              },
            ],
          },
        ],
      },
      {
        blockName: "Afternoon & Evening Session",
        timeRange: "14:00 \u2013 17:30",
        items: [
          {
            id: "day-3-slot-6",
            category: "keynote",
            time: "14:00 \u2013 15:00",
            title: "FSTTCS Invited talk",
            venue: "TBA",
          },
          {
            id: "day-3-slot-7",
            category: "break",
            time: "15:00 \u2013 15:35",
            title: "Coffee Break",
            venue: "TBA",
          },
          {
            id: "day-3-slot-8",
            category: "session",
            time: "15:35 \u2013 16:35",
            title: "Concurrency and Type Theory",
            venue: "TBA",
            chair: "TBA",
            chairWebsite: "TBA",
            talks: [
              {
                id: "d3-ct-talk-1",
                time: "15:35 \u2013 15:50",
                title:
                  "Systematic vs. Sampling-Based Dynamic Data Race Detection: RaceHunter, TSan, and KCSAN on an Industrial RTOS",
                speaker: "Vadim Mutilin",
                affiliation:
                  "Ivannikov Institute for System Programming, Russian Academy of Sciences",
                publishedAt: "Unpublished",
                venue: "TBA",
              },
              {
                id: "d3-ct-talk-2",
                time: "15:50 \u2013 16:05",
                title:
                  "A Dynamic Partial-Order Reduction Algorithm for Verifying Probabilistic Systems",
                speaker: "Arpan Bag",
                affiliation: "Chennai Mathematical Institute",
                publishedAt: "Unpublished",
                venue: "TBA",
              },
              {
                id: "d3-ct-talk-3",
                time: "16:05 \u2013 16:20",
                title:
                  "Detecting Linearizability Violations of Concurrent Libraries Under Weak Memory Models",
                speaker: "Jay R Rathi",
                affiliation: "IIT Madras",
                publishedAt: "Unpublished",
                venue: "TBA",
              },
              {
                id: "d3-ct-talk-4",
                time: "16:20 \u2013 16:35",
                title:
                  "Emdash: Functorial Type Theory for Computational Mathematics",
                speaker: "Christopher Mary Kouam",
                affiliation: "IIT Delhi",
                publishedAt: "Unpublished",
                venue: "TBA",
              },
            ],
          },
          {
            id: "day-3-slot-9",
            category: "session",
            time: "16:40 \u2013 17:20",
            title: "Concurrency",
            venue: "TBA",
            track: "RHPL in Track B",
            chair: "TBA",
            chairWebsite: "TBA",
            talks: [
              {
                id: "d3-ct-talk-5",
                time: "16:40 \u2013 17:00",
                title:
                  "Complexity of Consistency Testing for the Release-Acquire Semantics",
                speaker: "Sanchari Sil",
                affiliation: "Chennai Mathematical Institute",
                publishedAt: "FM '26",
                venue: "TBA",
              },
              {
                id: "d3-ct-talk-6",
                time: "17:00 \u2013 17:20",
                title:
                  "The Complexity of Coverability-Like Problems in Elementary Object Systems",
                speaker: "Tephilla Prince",
                affiliation: "Chennai Mathematical Institute",
                publishedAt: "RP '25",
                venue: "TBA",
              },
            ],
          },
          {
            id: "day-3-slot-10",
            category: "ceremony",
            time: "17:20 \u2013 17:30",
            title: "Track B and RHPL Closing Ceremony",
            venue: "TBA",
          },
        ],
      },
    ],
    lunch: {
      id: "day-3-slot-5",
      category: "meal",
      time: "12:40 \u2013 14:00",
      title: "Lunch",
      venue: "TBA",
    },
  },
];

// ==========================================
// 2. DETAILED TALKS LIST (FOR TALK DETAIL PAGES)
// ==========================================
export const talks = [
  {
    id: "d1-c1-talk-2",
    title: "IRIDIUM: A Framework for Statically Optimizing JavaScript Programs",
    type: "Talk",
    time: "10:40 – 11:00",
    dateLabel: "December 16, 2026",
    venue: "TBA",
    presenter: "Meetesh Kalpesh Mehta",
    affiliation: "IIT Bombay",
    authors: "Meetesh Kalpesh Mehta, Anirudh Garg, Aneeket Yadav, Manas Thakur",
    publishedAt: "OOPSLA '26",
    publicationUrl: "https://doi.org/10.1145/3798273",
    abstract: "Abstract to be added once confirmed.",
    references: [
      "Meetesh Kalpesh Mehta et al. 2026. IRIDIUM: A Framework for Statically Optimizing JavaScript Programs. Proc. ACM Program. Lang. 10, OOPSLA1.",
    ],
  },
  {
    id: "d2-c2-talk-2",
    title:
      "PolyUFC: Polyhedral Compilation Meets Roofline Analysis for Uncore Frequency Capping",
    type: "Talk",
    time: "11:00 – 11:20",
    dateLabel: "December 16, 2026",
    venue: "TBA",
    presenter: "Nilesh Shah",
    affiliation: "IIT Hyderabad",
    authors: "Nilesh Shah, Ramakrishna Upadrasta",
    publishedAt: "CGO '26",
    publicationUrl: "https://doi.org/10.1109/CGO68049.2026.11395211",
  abstract:
      "We present PolyUFC, an MLIR based compilation flow for uncore frequency capping that combines (performance and power) roofline analyses and polyhedral compilation-based static analysis for characterization of affine programs. We introduce a parametric mathematical model that links operational intensity and uncore frequency to derive frequency caps, validated through empirical evaluation on real hardware. By embedding these caps into Pluto optimized code generated by Polygeist, we achieve improvements in Energy Delay Product (EDP) up to 42% on compute-bound, and up to 54% on bandwidth-bound programs---carefully selected from ML-models from vision/NLP domains and PolyBench---over Intel UFS driver. Our framework is retargetable across multiple micro-architectures; and can handle multiple optimization goals like performance, energy and EDP, and is applicable across inter/intra dialects.",
    references: [
      {
        id: 1,
        type: "Conference paper",
        title:
          "PolyUFC: Polyhedral Compilation Meets Roofline Analysis for Uncore Frequency Capping",
        authors: "N. R. Shah, M. V. V. S. M. Kumar, D. Baxi and R. Upadrasta",
        venue:
          "2026 IEEE/ACM International Symposium on Code Generation and Optimization (CGO)",
        year: 2026,
        doi: "10.1109/CGO68049.2026.11395211",
      },
    ],
  },
  {
    id: "d1-c1-talk-3",
    title:
      "CPerfSmith: A Randomized C Program Generator for Performance-Oriented Compiler Testing",
    type: "Talk",
    time: "11:20 – 11:40",
    dateLabel: "December 16, 2026",
    venue: "TBA",
    presenter: "Ruchi Kumari",
    affiliation: "IIT Roorkee",
    authors: "Yashwanth Boda, Abhijit Chunduri, Ruchi Kumari, Awanish Pandey",
    publishedAt: "CC '26",
    publicationUrl: "https://doi.org/10.1145/3771775.3786271",
 abstract:
      "Software testing is a critical stage in the software development lifecycle, ensuring that programs behave correctly and reliably across diverse environments. Unlike general software testing, compiler testing requires well-structured input programs that systematically exercise the compiler's various optimization passes, since incomplete coverage can easily mask critical issues. Currently, a range of techniques exists for compiler testing, including differential testing, fuzzing, slicing, sanitizers, and formal methods based validation tools. While these methods are effective at detecting compiler crashes, undefined behavior, or general correctness bugs, they are largely inadequate for systematically evaluating compiler optimizations. Tools like Csmith[1] have pioneered random program generation for compiler testing, but they lack precise control over program structure, which is critical when the goal is to stress specific optimization passes or identify performance regressions. To address this limitation, we developed CPerfSmith, an extension of Csmith[1] that provides fine-grained control over code constructs, enabling targeted generation of programs that exercise particular compiler optimizations. Through our experiments, was CPerfSmith able to generate over 100 programs exhibiting significant runtime differences across industry-standard C compilers (GCC, Clang, and AOCC). Furthermore, we successfully created more than 30 test cases that revealed significant performance regressions between two subsequent release versions of Clang, demonstrating the tool's ability to detect missing or improperly applied optimizations.",
    references: [
      {
        id: 1,
        type: "Conference paper",
        title: "Finding and understanding bugs in C compilers",
        authors: "Xuejun Yang, Yang Chen, Eric Eide, and John Regehr",
        venue: "",
        year: "",
        doi: "",
      },
    ],
  },
  {
    id: "d1-pa2-talk-1",
    title:
      "Yaksha-Prashna: Bridging the Semantic Gap in eBPF Bytecode Analysis and Diagnostics",
    type: "Talk",
    time: "11:40 – 12:00",
    dateLabel: "December 16, 2026",
    venue: "TBA",
    presenter: "Animesh Singh",
    affiliation: "IIT Hyderabad",
    authors:
      "Ramakrishna Upadrasta, S. VenkataKeerthy, Praveen Tammana, Sayandeep Sen, Palanivel Kodeswaran, Theophilus A. Benson, Pragna Mamidipaka, R V B R N Aaseesh, K Shiv Kumar, Animesh Singh",
    publishedAt: "CO-NEXT '26",
    publicationUrl: "https://openreview.net/forum?id=Wl3Wkpbq7f",
    abstract:
      "Modern cloud infrastructures increasingly rely on eBPF-based Network Functions (NFs) for critical dataplane tasks, including observability, security, and load balancing. Because developing production-grade eBPF programs requires significant expertise, operators are increasingly deploying third-party, off-the-shelf solutions distributed as opaque bytecode. While the Linux kernel s eBPF verifier guarantees safety, it remains agnostic to the functional correctness of network logic; consequently, verifier-safe bytecode can still exhibit incorrect behavior, resulting in both intra-NF functional failures and inter-NF compositional failures. To effectively manage these opaque bytecodes, network operators require mechanisms to validate packet-processing behavior and diagnose violations when they occur. This paper presents Yaksha-Prashna [1], a scalable system for validating eBPF bytecode and providing actionable diagnostic feedback. Yaksha-Prashna pairs a network-aware analyzer which reconstructs packet-processing semantics from opaque eBPF bytecode to build a Network Context Model (NCM) with a unified query language and engine that supports both validation assertions and diagnostic retrieval queries. By employing control-flow-guided dataflow analysis and an analyze once, query multiple times design, Yaksha-Prashna scales to complex, production-grade NFs while avoiding the computational overheads of state-of-the-art validation methods. Evaluation on 32 real-world NFs from production sources, including Cilium, Katran, and Suricata, demonstrates that Yaksha-Prashna accurately extracts network context in milliseconds. Compared to Klint and DRACO, Yaksha-Prashna matches expressivity while achieving 200 1000 lower validation time.",
    references: [
      {
        id: 1,
        type: "Conference paper",
        title:
          "Yaksha-Prashna: Bridging the Semantic Gap in eBPF Bytecode Analysis and Diagnostics",
        authors:
          "Animesh Singh, K. Shiv Kumar, S. VenkataKeerthy, Pragna Mamidipaka, R. V. B. R. N. Aaseesh, Sayandeep Sen, Palanivel Kodeswaran, Theophilus A. Benson, Ramakrishna Upadrasta, and Praveen Tammana",
        venue:
          "International Conference on emerging Networking EXperiments and Technologies (CoNEXT)",
        year: 2026,
        doi: "10.1145/3856981",
      },
    ],
  },
  {
    id: "d1-pa1-talk-2",
    title: "Synergistic Program Analyzer",
    type: "Talk",
    time: "12:00 – 12:20",
    dateLabel: "December 16, 2026",
    venue: "TBA",
    presenter: "Komondoor V Raghavan",
    affiliation: "IISc, Bengaluru",
    authors: "Anshuman Dhuliya, Uday Khedker, Komondoor V Raghavan",
    publishedAt: "SCP '26",
    publicationUrl: "https://www.sciencedirect.com/",
    abstract:
      "Data flow analysis research has traditionally focused on creating individual, specialized analyses to discover specific program properties. While this approach has yielded a rich collection of useful analyses, research has shown that analyses can achieve higher precision when they collaborate with each other. However, enabling such collaborations can be non-trivial because interactions between each pair of analyses in the system must be examined. An analysis A collaborates with analysis B if A uses the information computed by B or vice versa. This collaboration is typically enabled by closely examining relationships between the information computed by each analysis and how it can be used by other analyses in the system to achieve higher precision. This effort quickly scales up with the number of analyses in the system, as the relationship between all pairs of analyses has to be examined to enable such collaborations. Our system is an attempt to preempt this effort by allowing the inclusion of an analysis without having to examine the relationship between the analysis and other analyses in the system.\n\nWe propose a general framework called Synergistic Program Analyzer (SPAN) that automatically enables collaboration between analyses, without requiring knowledge of other analyses in the system. SPAN uses statement views which can be more flexible vis-a-vis program transformations. A statement view gently proposes an alternative interpretation, whereas a program transformation overwrites the code in place. For each program statement in SPAN, analyses acting as producers can propose alternative views of that statement, while analyses acting as consumers can independently select which views to use in their computations. This enables consumers to potentially benefit from the views produced by other analyses, while also allowing analyses to produce and consume their own views. SPAN formally defines the set of allowed views for statements on its custom three-address intermediate representation (SPAN IR) and enables consumers to select relevant views without knowing the producers. Our experiments show that SPAN can enable automatic collaborations between analyses and achieve improvements in precision. When points-to analysis collaborates with live variables analysis, SPAN is also faster and uses less memory than points-to analysis alone, while for reaching definitions and interval analyses it incurs a marginal increase in analysis time compared to other automated methods.",
    references: [
      {
        id: 1,
        type: "Journal article",
        title: "Synergistic program analyzer",
        authors: "Anshuman Dhuliya, Raghavan Komondoor, Uday Khedker",
        venue: "",
        year: "",
        doi: "",
      },
    ],
    // references: [
    //   "A. Dhuliya, R. Komondoor, and U. Khedker. Synergistic Program Analyzer. Accepted for publication at Science of Computer Programming, 2026.",
    // ],
  },
  {
    id: "d2-v-talk-2",
    title: "LLM-Assisted Object-Sensitive Pointer Analysis (LLM-OSPA)",
    type: "Talk",
    time: "12:20 – 12:40",
    dateLabel: "December 16, 2026",
    venue: "TBA",
    presenter: "Bharti Chimdyalwar",
    affiliation: "TCS Research",
    authors:
      "Priyanka Darke, Sahil Sulakhe, Abhishek Londhe, Supratik Chakraborty",
    publishedAt: "ICECCS '26",
    publicationUrl: "",
    abstract: "Abstract to be added once confirmed.",
    references: [
      "Bharti Chimdyalwar et al. 30th International Conference on Engineering of Complex Computer Systems (ICECCS 2026).",
    ],
  },
  {
    id: "d1-fv-talk-1",
    title: "Type-Checking for Pattern-Based Tree Transformations",
    type: "Talk",
    time: "15:35 – 16:05",
    dateLabel: "December 16, 2026",
    venue: "TBA",
    presenter: "C Aiswarya, Sahil Mhaskar and M. Praveen",
    affiliation: "Chennai Mathematical Institute",
    authors: "C Aiswarya, Sahil Mhaskar, M. Praveen",
    publishedAt: "FSTTCS'26",
    publicationUrl: "https://www.fsttcs.org.in/2026/",
    abstract: "Abstract to be added once confirmed.",
    references: [],
  },
  {
    id: "d1-fv-talk-2",
    title:
      "CEGAR-Based Verification of Temporal Properties of Infinite-State Systems",
    type: "Talk",
    time: "16:05 – 16:35",
    dateLabel: "December 16, 2026",
    venue: "TBA",
    presenter: "Alvin George, Deepak D'Souza and Pavithra Prabhakar",
    affiliation: "IISc, Bengaluru / Kansas State University, USA",
    authors: "Alvin George, Deepak D'Souza, Pavithra Prabhakar",
    publishedAt: "FSTTCS'26",
    publicationUrl: "https://www.fsttcs.org.in/2026/",
    abstract: "Abstract to be added once confirmed.",
    references: [],
  },
  {
    id: "d1-fv-talk-3",
    title: "Cooperative Verification for Arithmetic Overflows",
    type: "Talk",
    time: "16:35 – 17:05",
    dateLabel: "December 16, 2026",
    venue: "TBA",
    presenter: "Ravindra Metta, Kumar Madhukar and Samarjit Chakraborty",
    affiliation: "TCS Research / IIT Delhi / UNC Chapel Hill",
    authors: "Ravindra Metta, Kumar Madhukar, Samarjit Chakraborty",
    publishedAt: "FSTTCS'26",
    publicationUrl: "https://www.fsttcs.org.in/2026/",
    abstract: "Abstract to be added once confirmed.",
    references: [],
  },
  {
    id: "d2-v-talk-3",
    title: "On the Cryptographic High-Assurance of ML-KEM",
    type: "Talk",
    time: "17:05 – 17:20",
    dateLabel: "December 16, 2026",
    venue: "TBA",
    presenter: "Shashi Kant Pandey",
    affiliation: "SETS",
    authors: "Shashi Kant Pandey, Varsha Jarali",
    publishedAt: "Unpublished",
    publicationUrl: "",
        abstract:
      "Common developer mistakes in deployment are avoidable by recommended steps from low-assurance cryptography to high-assurance cryptography. Cryptographic high assurance in post-quantum cryptography (PQC) is important for quantum readiness. The post-quantum Key Encapsulation Mechanism, ML-KEM (FIPS 203), applies the Fujisaki--Okamoto (FO) transform to a lattice-based public-key encryption scheme, Kyber.CPAPKE, to construct an IND-CCA2-secure key exchange protocol, ML-KEM. In this work[1], we present a formal symbolic analysis of ML-KEM using ProVerif. First, we verify the core primitive, establishing symbolic proofs for session key confidentiality, key agreement soundness, and FO implicit rejection fallback secrecy. Second, we examine the temporal security guarantee of ML-KEM under long-term static key leakage. We demonstrate that standalone static ML-KEM does not preserve Perfect Forward Secrecy (PFS), rendering repeated static encapsulation for additional key share establishment vulnerable to retroactive decapsulation using global phase constructs in ProVerif modeling. Lastly, we formally model and verify that deploying ML-KEM with ephemeral key rotation or ratcheting mechanisms mitigates this vulnerability and provides robust forward secrecy and complete session domain separation.",
    references: [
      {
        id: 1,
        type: "arXiv",
        title: "Symbolic forward secrecy analysis of ML-KEM",
        authors: "Varsha Jarali and Shashi Kant Pandey",
        venue: "cryptoeprint:2026/2787",
        year: 2026,
        doi: "https://eprint.iacr.org/2026/2787",
      },
    ],
  },
  {
    id: "d2-v-talk-4",
    title: "Frameworks and Tactics for Undecidability in Lean 4",
    type: "Talk",
    time: "17:20 – 17:35",
    dateLabel: "December 16, 2026",
    venue: "TBA",
    presenter: "T V H Prathamesh",
    affiliation: "Krea University",
    authors:
      "Akhilesh Balaji, Shashank Pandey, T.V.H. Prathamesh, Kshitij Salunke, Aalok Thakkar",
    publishedAt: "Unpublished",
    publicationUrl: "",
    abstract: "Abstract to be added once confirmed.",
    references: [],
  },
  {
    id: "d2-v-talk-1",
    title: "Verification Modulo Tested Library Contracts",
    type: "Talk",
    time: "10:35 – 10:55",
    dateLabel: "December 17, 2026",
    venue: "TBA",
    presenter: "Abhishek Uppar",
    affiliation: "IISc, Bengaluru",
    authors:
      "Abhishek Uppar, Omar Muhammad, Sumanth Prabhu, Deepak D'Souza, P. Madhusudhan, Adithya Murali",
    publishedAt: "PLDI '26",
    publicationUrl: "https://doi.org/10.1145/3808305",
    abstract:
      "We propose a lightweight verification technique for client programs that use complex data-structure libraries. The basic idea is the following: given a client program P that uses a library L, and some correctness assertions in P, we find adequate program annotations in the client program (including loop invariants and pre-post contracts for the called library methods), that constitute a valid Floyd-Hoare-style proof that the program satisfies its assertions. The key departure from standard proofs is that the library contracts are not formally verified, but only tested. Hence the name of the approach: Verification Modulo Tested Library Contracts (VMTLC).\n\nWe also propose a technique for automatically synthesizing such VMTLC proofs based on an Implication-Counter-Example (ICE) learning framework. We implement this synthesis technique in a tool called Dualis that uses a variety of ICE-learners with a fuzzing-based tester in the loop, and evaluate it on a collection of client programs. Our results show that Dualis is able to find VMTLC proofs of several correct programs that are out of reach of state-of-the-art automated verification tools, while flagging several incorrect programs that pass testing.",
    references: [
      {
        id: 0,
        type: "Conference paper",
        title: "Verification Modulo Tested Library Contracts",
        authors:
          "Abhishek Uppar, Omar Muhammad, Sumanth Prabhu, Deepak D'Souza, Madhusudan P, Adithya Murali",
        venue: "PLDI",
        year: 2026,
        doi: "10.1145/3808305",
      },
    ],
  },
  {
    id: "d1-pa2-talk-2",
    title: "How Hard Is WCET to Hit? Quantifying WCET Input-Space Density",
    type: "Talk",
    time: "10:55 – 11:15",
    dateLabel: "December 17, 2026",
    venue: "TBA",
    presenter: "Ravindra Metta",
    affiliation: "TCS Research",
    authors: "Ravindra Metta",
    publishedAt: "RTSS '26",
    publicationUrl: "",
    abstract: "Abstract to be added once confirmed.",
    references: [
      "Work-in-Progress: How Hard Is WCET to Hit? Quantifying WCET Input-Space Density. RTSS 2026.",
    ],
  },
  {
    id: "d1-pa1-talk-1",
    title:
      "Strategy-Based Verification of Java Programs: From Benchmark Success to Practical Scale",
    type: "Talk",
    time: "11:15 – 11:35",
    dateLabel: "December 17, 2026",
    venue: "TBA",
    presenter: "Priyanka Darke",
    affiliation: "TCS Research",
    authors: "Bharti Chimdyalwar, Sahil Sulakhe, Manoj Alladawar",
    publishedAt: "APSEC '26",
    publicationUrl: "",
    abstract:
      "Formal verification offers strong correctness guarantees, yet no single verification technique can handle the diversity of real-world programs. For Java, verifier performance varies widely with program structure and language features such as reflection, string libraries, floating-point arithmetic and recursion, making the choice of an effective verifier difficult. Portfolio-based verification with machine-learning-driven strategy prediction has proven effective for C [1], but remains largely unexplored for Java.\n\nWe present VeriAbsJ, a hybrid portfolio-based Java verifier that predicts program-specific verification strategies, i.e., orderings of verifiers by their expected suitability for an input program. Its portfolio comprises four complementary verifiers from SV-COMP 2025: MLB, JBMC, Java-Ranger and JayHorn. From the strengths and weaknesses of these tools, we derive eleven boolean program features, the first feature set designed for Java strategy prediction. Instead of heavyweight language-specific static analysis, VeriAbsJ uses a Large Language Model to extract these syntactic and semantic features. To remain precise and scalable on large applications, extraction proceeds class by class, traversing class dependencies breadth-first and querying only for features not yet detected. A pre-trained neural network maps the feature vector to effectiveness scores that determine the order in which verifiers are executed [2].\n\nOn 424 Java benchmarks from SV-COMP 2025 and 2026, VeriAbsJ verifies 343 programs (80.9%), against 229 (54%) for the best standalone verifiers, a 26.9% improvement. The predicted strategies place the successful verifier first for 230 programs and never require the fourth-ranked verifier. VeriAbsJ marginally outperforms a parallel portfolio baseline with fewer incorrect results, and LLM-based feature extraction incurs lower overhead than static analysis using Soot. However, on five real-world Java applications, none of the academic verifiers succeeded off the shelf; they exhausted resources or reported tool errors, revealing a significant gap between benchmark success and industrial readiness.\n\nTo bridge this gap, we engineer a sound, multi-tiered verification strategy that combines bounded model checking using JBMC with statically computed loop bounds, output abstraction of loops, and function-level abstraction. These over-approximating abstractions, well established for C, extend naturally to Java. Across 10,291 assertions in the five applications, the strategy resolves 96.7%, proving 9,945 assertions valid and detecting 13 errors. Our findings show that better strategy prediction alone does not make Java verifiers practical; scaling verification to real-world software requires combining verifiers with sound program abstractions.",
    references: [
      {
        id: 1,
        type: "Conference paper",
        title: "The VeriAbs Tool Suite for Code Verification",
        authors:
          "Priyanka Darke, Bharti Chimdyalwar, R. Venkatesh, Supratik Chakraborty",
        venue: "Automated Technology for Verification and Analysis (ATVA)",
        year: 2024,
        doi: "https://doi.org/10.1007/978-3-031-78709-6_3",
      },
      {
        id: 2,
        type: "Conference paper",
        title: "On Strategy Based Verification of Java Programs",
        authors:
          "Bharti Chimdyalwar, Priyanka Darke, Sahil Sulakhe, Manoj Alladawar",
        venue:
          "Asia-Pacific Software Engineering Conference (APSEC)",
        year: 2026,
        doi: "NA",
      },
    ],
  },
  {
    id: "d3-c3-talk-1",
    title:
      "CoS-SSA: SSA for Sparse Context-Sensitive Interprocedural Analysis and Optimization",
    type: "Talk",
    time: "11:40 – 11:55",
    dateLabel: "December 17, 2026",
    venue: "TBA",
    presenter: "Supriya Bhide",
    affiliation: "IIT Bombay",
    authors: "Supriya Bhide, Uday Khedker, Pritam M Gharat",
    publishedAt: "Unpublished",
    publicationUrl: "",
    abstract: "Abstract to be added once confirmed.",
    references: [],
  },
  {
    id: "d3-c3-talk-2",
    title:
      "Topology-Only Nodes: Compressing Dependency Graphs for Query-Based Incremental Compilation",
    type: "Talk",
    time: "11:55 – 12:10",
    dateLabel: "December 17, 2026",
    venue: "TBA",
    presenter: "Tymoteusz Kucharek",
    affiliation: "DuckType Ltd., University of Warsaw",
    authors: "Tymoteusz Kucharek, Andrzej Radziminski, Piotr Trzaskowski",
    publishedAt: "Unpublished",
    publicationUrl: "",
   abstract:
      "Fine-grained incremental compilation [1] is increasingly common. Query-based (demand-driven) compilers such as rustc get it by recording a dependency graph between compiler computations, saving it to disk, and using it on the next run to decide what to recompute [2]. That metadata is large, and writing, loading and analyzing it on a substantial build is a significant overhead of incremental compilation.\n\nWe tackle this in the query system of the Duckling compiler by introducing a new kind of node in the dependency graph: unstable, or topology-only, nodes.\nStable nodes arise from compiler computations and are identified by hashes that persist across compiler runs, so their results can be cached on disk and reused in subsequent runs.\nUnstable nodes also arise from compiler computations, but are never mapped back to them; they only record how stable nodes depend on each other.\nThe unstable part of the graph can therefore be rewritten freely, as long as the dependence relation between stable nodes stays the same. This lets us compress the dependency graph by removing, merging or rewiring unstable nodes before saving it, without affecting the correctness of incremental compilation.\n\nFinding the smallest such graph is NP-complete [3], but simple linear-time heuristics already remove 76--83% of the edges of the saved graph on a set of small Duckling programs.",
    references: [
      {
        id: 1,
        type: "Journal article",
        title:
          "Parallel query systems: Demand-driven incremental compilers.",
        authors: "Christofer Nolander",
        venue: "KTH Royal Institute of Technology (masters thesis)",
        year: 2023,
        doi: "NA",
      },
      {
        id: 2,
        type: "Unpublished",
        title: "The rustc query system and incremental compilation.",
        authors: "Nicholas Matsakis, Michael Woerister, and Rust contributors.",
        venue: "NA",
        year: "",
        doi: "NA",
      },
      {
        id: 3,
        type: "Journal article",
        title:
          "Computers and Intractability: A Guide to the Theory of NP-Completeness.",
        authors: "Michael R. Garey and David S. Johnson",
        venue: "W. H. Freeman (book)",
        year: 1979,
        doi: "NA",
      },
    ],
  },
  {
    id: "d3-c3-talk-3",
    title:
      "JITTune: Static Analysis Guided Adaptive Optimization for Java Runtimes",
    type: "Talk",
    time: "12:10 – 12:25",
    dateLabel: "December 17, 2026",
    venue: "TBA",
    presenter: "Aditya Anand",
    affiliation: "IIT Bombay",
    authors: "Aditya Anand, Manas Thakur",
    publishedAt: "Unpublished",
    publicationUrl: "",
    abstract:
      "To mitigate the precision-efficiency tradeoff in just-in-time (JIT) compilers, recent works[1], [2] combine ahead-of-time (AOT) static analysis with JIT optimization. The goal is to offload complex static analyses to an AOT compiler, and complete or extend statically generated results during JIT compilation. However, these approaches retrofit a static+dynamic analysis into existing managed runtimes without accounting for how such staged analysis interacts with traditional tiered JIT pipelines. In this work [3], we present targeted modifications that enhance the capability of a production JVM to aggressively allocate objects on the stack rather than the heap, in the presence of a static+dynamic scheme.\n\nWe first show that the impact of a static+dynamic scheme for stack allocation is heavily influenced by the JVM's method inlining heuristics, and modify the inlining algorithm to exploit statically generated results. We then refine statically generated results based on statically unknown nested method inlines done by the JIT compiler. Finally, we modify the tiered JIT pipeline itself to take early advantage of static-analysis results for non-hot methods at negligible JIT cost. For each JIT-tuning approach, we discuss design challenges and decisions, and evaluate the proposed modifications on real-world Java benchmarks in a production JVM, enabling 36% more allocation sites to be allocated on the stack compared to a recent untuned static+dynamic scheme.",
    references: [
      {
        id: 1,
        type: "Journal article",
        title:
          "Optimistic Stack Allocation and Dynamic Heapification for Managed Runtimes",
        authors:
          "Aditya Anand, Solai Adithya, Swapnil Rustagi, Priyam Seth, Vijay Sundaresan, Daryl Maier, V. Krishna Nandivada, and Manas Thakur",
        venue: "PLDI",
        year: 2024,
        doi: "https://doi.org/10.1145/3656389",
      },
      {
        id: 2,
        type: "Journal article",
        title:
          "CoSSJIT: Combining Static Analysis and Speculation in JIT Compilers",
        authors: "Aditya Anand, Vijay Sundaresan, Daryl Maier and Manas Thakur",
        venue: "OOPSLA",
        year: 2025,
        doi: "https://doi.org/10.1145/3763149",
      },
      {
        id: 3,
        type: "Conference paper",
        title:
          "JITTune: Static Analysis Guided Adaptive Optimization for Java Runtimes",
        authors: "Aditya Anand, Vijay Sundaresan, Daryl Maier and Manas Thakur",
        venue: "CGO",
        year: 2027,
        doi: "",
      },
    ],
  },
  {
    id: "d2-c2-talk-3",
    title:
      "Where Should Test-Time Compute Go for LLVM Bug Repair? A Verifier-First Study on a Compiler Build Farm",
    type: "Talk",
    time: "12:25 – 12:40",
    dateLabel: "December 17, 2026",
    venue: "TBA",
    presenter: "Ashutosh Pandey",
    affiliation: "Advanced Micro Devices (AMD)",
    authors: "Ashutosh Pandey",
    publishedAt: "Unpublished",
    publicationUrl: "",
    abstract: "Abstract to be added once confirmed.",
    references: [],
  },
  {
    id: "d2-mdp-talk-1",
    title: "Liquid Tree Automata: Automata, Refinements and Synthesis",
    type: "Talk",
    time: "15:35 – 15:55",
    dateLabel: "December 17, 2026",
    venue: "TBA",
    presenter: "Ashish Mishra",
    affiliation: "IIT Hyderabad",
    authors: "Ashish Mishra, Suresh Jagannathan",
    publishedAt: "CAV '26",
    publicationUrl: "https://doi.org/10.1007/978-3-032-32519-8_15",
    abstract:
      "Component-based synthesis (CBS) generates loop-free programs from library components to satisfy logical queries. While expressive specifications and precise queries simplify the solution space, they make finding feasible execution paths significantly more difficult for traditional CBS procedures. As constraints become more exact, the search must navigate an increasingly sparse space of valid paths. We address this challenge by reasoning about \\emph{logical similarities} between exploration paths. We consider library methods equipped with refinement-type specifications, which enrich base types with logical qualifiers to precisely constrain the value space. To efficiently explore this space, we introduce Liquid Tree Automata (LTA), a novel tree automata variant whose construction is driven by refinement typing rules. LTAs leverage subtyping constraints to identify and eagerly merge semantically similar states during search. This merging avoids redundant exploration of equivalent paths, significantly improving synthesis efficiency. We implement this approach in a tool called Hegel. Our evaluation demonstrates that Hegel synthesizes solutions to complex queries that are beyond the reach of existing state-of-the-art tools.",
    references: [],
    // references: [
    //   "Ashish Mishra and Suresh Jagannathan. 2026. Liquid Tree Automata. CAV 2026.",
    // ],
  },
  {
    id: "d2-mdp-talk-2",
    title: "Sure-Almost-Sure Window Mean Payoff in MDPs",
    type: "Talk",
    time: "15:55 – 16:15",
    dateLabel: "December 17, 2026",
    venue: "TBA",
    presenter: "Pranshu Gaba",
    affiliation: "TIFR Mumbai",
    authors: "Pranshu Gaba, Shibashis Guha",
    publishedAt: "CONCUR '26",
    publicationUrl: "https://doi.org/10.4230/LIPIcs.CONCUR.2026.36",
    abstract: "Abstract to be added once confirmed.",
    references: [
      "Sure-almost-sure and Sure-limit-sure Window Mean Payoff in MDPs. CONCUR 2026.",
    ],
  },
  {
    id: "d2-c2-talk-1",
    title:
      "Beyond Java 6: Reviving Reflection-Aware Static Analysis for Modern JVMs",
    type: "Talk",
    time: "10:35 – 10:55",
    dateLabel: "December 18, 2026",
    venue: "TBA",
    presenter: "Gauravsingh Sisodia",
    affiliation: "Sardar Patel Institute of Technology",
    authors:
      "Poorna Teja Pasala, Aditya Anand, Gauravsingh Sisodia, Manas Thakur",
    publishedAt: "VMIL '26",
    publicationUrl: "https://doi.org/10.1145/3840562.3844973",
    abstract:
      "Static program analysis for Java is significantly hindered by the use of reflection and custom class loaders. To address this, the popular TamiFlex framework traces concrete targets of reflective calls and dumps loaded classes via a Play-out agent, enabling static analysis followed by re-insertion of transformed classes through a Play-in agent. While effective for Java 6, the evolution of the Java Virtual Machine (JVM) has rendered TamiFlex incompatible with Java versions released over the last decade. Modern runtime behaviors such as hidden-class introduction, randomized runtime-class generation, and class name collisions within frameworks cause the original agents to either crash or fail to converge.\nIn this paper, we present an updated TamiFlex for modern JVMs, addressing three key limitations of the original. We introduce a hidden-class dumping and loading mechanism that captures classes unavailable to the agents, a normalization strategy that reconciles bytecode variations across runs, and a classloader-aware isolation strategy that resolves class-name collisions across different classloaders. We evaluate our toolchain on the latest DaCapo benchmark suite running on Java 21 across two JVMs, and find that for all 22 benchmarks, our Play-out agent produces a reflection log, while our Play-in agent successfully re-inserts transformed classes. To demonstrate the practical value of the updated framework, we also extend a recent static escape analysis and find that both its coverage and precision improve noticeably.",
      references: [],
    // references: [
    //   "Gauravsingh Sisodia et al. 2026. Beyond Java 6: Reviving Reflection-Aware Static Analysis for Modern JVMs. VMIL '26.",
    // ],
  },
  {
    id: "d1-c1-talk-1",
    title: "Sw-BCoT: Program Slicing of Heterogeneous Programs with LLMs",
    type: "Talk",
    time: "10:55 – 11:15",
    dateLabel: "December 18, 2026",
    venue: "TBA",
    presenter: "Raveendra Kumar Medicherla",
    affiliation: "TCS Research",
    authors:
      "Aishwarya Malvade, Raveendra Kumar Medicherla, Shrishti Pradhan, Manasi Patwardhan",
    publishedAt: "ICSME '26",
    publicationUrl: "",
    abstract:
      "Enterprise code repositories are inherently heterogeneous, often containing programs written in multiple high-level languages (HLLs) along with interleaved domain-specific language (DSL) statements such as SQL. Program slicing is useful for several software maintenance and evolution tasks. In this work, we explore Sw-BCoT, a large language model (LLM) based approach to program slicing. Given a slicing criterion, Sw-BCoT formulates slicing as statement-level binary classification and uses chain-of-thought prompting with a language-specific exemplar to adapt to a new language. PolySlice is a planned agentic architecture that uses Sw-BCoT as its central component and is designed to combine code graphs with LLM agents to slice heterogeneous code repositories. We evaluated Sw-BCoT on a benchmark dataset comprising COBOL, C, and C with embedded SQL (C-SQL) programs. Initial experiments show that Sw-BCoT achieves precision and F1 scores comparable to those of symbolic static slicers.",
    references: [
      {
        id: 1,
        type: "Conference paper",
        title:
          "PolySlice: Towards LLM Agents for Program Slicing of Heterogeneous Code Repository",
        authors:
          "Raveendra Kumar Medicherla, Aishwarya Malvade, Shrishti Pradhan, Manasi Patwardhan",
        venue: "ICSME",
        year: 2026,
        doi: "10.1109/ICSME67971.2026.00121",
      },
      {
        id: 2,
        type: "Journal article",
        title: "Program Slicing: A Brief Retrospective",
        authors: "Keith B. Gallagher, Suzanne J. Kozaitis",
        venue: "IEEE TSE",
        year: 2025,
        doi: "10.1109/TSE.2025.3538279",
      },
      {
        id: 3,
        type: "Conference paper",
        title: "Program Slicing in the Era of Large Language Models",
        authors:
          "Kimya Khakzad Shahandashti; Mohammad Mahdi Mohajer; Alvine Boaye Belle; Song Wang; Hadi Hemmati Lassonde",
        venue: "COMPSAC",
        year: 2025,
        doi: "10.1109/COMPSAC65507.2025.00155",
      },
      {
        id: 4,
        type: "arXiv",
        title:
          "Slicemate: Accurate and scalable static program slicing via llm powered agents",
        authors:
          "J. Chang, J. Shi, Y. Lyu, X. Zhou, L. Wang, Z. Yang, B. Li, and D. Lo",
        venue: "NA",
        year: 2025,
        doi: "2507.18957",
      },
      {
        id: 5,
        type: "Journal article",
        title: "A Learning-Based Approach to Static Program Slicing",
        authors: "Aashish Yadavally, Yi Li, Shaohua Wang, Tien N. Nguyen",
        venue: "OOPSLA",
        year: 2024,
        doi: "10.1145/3649814",
      },
    ],
  
  },
  {
    id: "d1-pa1-talk-3",
    title:
      "Selective Value-Object Inlining using Hybrid Static and Dynamic Analysis",
    type: "Talk",
    time: "11:15 – 11:35",
    dateLabel: "December 18, 2026",
    venue: "TBA",
    presenter: "Arjun H Kumar",
    affiliation: "Advanced Micro Devices (AMD)",
    authors: "Arjun H Kumar, Manas Thakur",
    publishedAt: "CGO '26",
    publicationUrl: "https://ieeexplore.ieee.org/",
    abstract:
      "Objects in OO programming languages usually enclose a set of fields that represent their state, which can be changed by mutating the values of the fields. However, often times objects act just as wrappers over primitive values, and their identity depends purely on the values of their fields. This implies that any change in field-values results into a different object altogether. Utilizing this idea, various programming languages allow the declaration of value classes (or types) whose objects, once initialized, do not undergo mutation and consequently allow various compiler optimizations.\n\nObject flattening is one such optimization that inlines the fields of an object inside its containers. Because the optimization applies directly to immutable objects, Java is expected to let programmers mark compatible classes as value types and to let Java Virtual Machines (JVMs) flatten their instances (value objects) transparently. The expected benefits are a smaller memory footprint, faster field access, and better overall performance. This work describes the surprises and challenges we faced while experimenting with value types and object flattening on a real-world JVM and presents an efficient strategy that selectively flattens profitable value objects using a combination of static and dynamic analyses.\n\nOur value-object flattening strategy is based on insights that span the source program, the just-in-time (JIT) compiler employed by the JVM, as well as the underlying hardware. The first insight identifies source-level patterns that favour and oppose value-object flattening. The second insight finds an interesting dependence of object flattening on object scalarization [1] and estimates the capability of the JIT in avoiding overheads using escape analysis. Finally, the third insight correlates container objects with cache line size, based on the load semantics of object fields. In order to develop an efficient strategy to flatten potentially profitable objects, we capture these insights in a tool called VFLATTEN that uses a novel combination of static and dynamic analyses and flattens value objects selectively in a production Java runtime.",
    references: [
      {
        id: 1,
        type: "Conference paper",
        title: "Partial Escape Analysis and Scalar Replacement for Java",
        authors: "Lukas Stadler, Thomas W rthinger, and Hanspeter M ssenb ck",
        venue:
          "roceedings of Annual IEEE/ACM International Symposium on Code Generation and Optimization",
        year: 2014,
        doi: "10.1145/2544137.2544157",
      },
    ],
  },
  {
    id: "d3-vp-talk-2",
    title: "Recurrence-Seeking Tests for Non-Termination",
    type: "Talk",
    time: "11:40 – 12:00",
    dateLabel: "December 18, 2026",
    venue: "TBA",
    presenter: "Ravindra Metta",
    affiliation: "TCS Research",
    authors:
      "Hrishikesh Karmarkar, Ravindra Metta, Kumar Madhukar, Supratik Chakraborty and Samarjit Chakraborty",
    publishedAt: "SPIN '26 (Best Paper)",
    publicationUrl: "",
    abstract: "Abstract to be added once confirmed.",
    references: [
      "Recurrence-seeking Tests for Non-termination. 32nd International SPIN symposium on Model Checking of Software (SPIN 2026).",
    ],
  },
  {
    id: "d3-vp-talk-1",
    title: "Anvil: An HDL for Safer Yet Expressive Hardware Design",
    type: "Talk",
    time: "12:00 – 12:20",
    dateLabel: "December 18, 2026",
    venue: "TBA",
    presenter: "Aditya Ranjan Jha",
    affiliation: "National University of Singapore",
    authors:
      "Jason Zhijingcheng Yu, Aditya Ranjan Jha, Umang Mathur, Trevor E. Carlson and Prateek Saxena",
    publishedAt: "ASPLOS '26, LATTE '26",
    publicationUrl: [
      {
        name: "ASPLOS '26",
        url: "https://dl.acm.org/doi/10.1145/3779212.3790125",
      },
      {
        name: "LATTE '26",
        url: "https://latte-workshop.org/2026/papers/anvil.pdf",
      },
    ],
    aabstract:
      "Hardware description languages (HDLs) shape how we design digital hardware. Popular HDLs such as SystemVerilog provide expressive abstractions for efficient hardware design but leave the process error-prone. Much effort goes into verifying hardware designs after they have been written. In this talk, I will motivate the need for HDLs that provide safety guarantees by construction without compromising the expressiveness required for efficient hardware design.\n\nWe propose Anvil [1], a general-purpose HDL that provides expressive yet safe abstractions for hardware design. Anvil retains the register-transfer-level (RTL) view of hardware, giving designers explicit control over registers, wires, and individual clock cycles. The core abstraction in Anvil is synchronous message passing, through which concurrent processes interact by sending and receiving values over channels. I will introduce the language and its core abstractions and present two novel type systems that leverage these abstractions to prevent common classes of errors at compile time.\n\nFirst, I will present Anvil's type system for timing safety. In hardware, values shared between components may need to remain stable across multiple clock cycles. Anvil makes these requirements explicit through timing contracts at component interfaces. Its type system ensures that a component neither uses a value outside its lifetime nor modifies a value while another component is still using it. These lifetimes can be dynamic, varying with the execution of the circuit.\n\nNext, I will present Pact [2], a type system for communication safety. Beyond ensuring the validity of exchanged values, we need to ensure that components agree on when to exchange them and that their composition is free of communication deadlocks. Pact characterizes the communication and control behaviour of individual components through types and reasons about their compatibility. Both type systems are modular and compositional, supporting the incremental design of large hardware systems. Our evaluated designs incur no additional clock cycles and little area overhead.\n\nFinally, I will briefly discuss our ongoing efforts towards extending the scope of compile-time verification to other properties, such as temporal information flow in hardware [3]. I will also highlight the tools and artefacts [4] we have developed to make Anvil a practical and usable HDL.",
    references: [
      {
        id: 1,
        type: "Conference paper",
        title:
          "Anvil: A General-Purpose Timing-Safe Hardware Description Language",
        authors:
          "Jason Zhijingcheng Yu, Aditya Ranjan Jha, Umang Mathur, Trevor E. Carlson, Prateek Saxena",
        venue: "ASPLOS",
        year: 2026,
        doi: "https://doi.org/10.1145/3779212.3790125",
      },
      {
        id: 2,
        type: "Conference paper",
        title: "A Type System for Communication-Safe Hardware Design",
        authors:
          "Aditya Ranjan Jha, Jason Zhijingcheng Yu, Umang Mathur, Prateek Saxena",
        venue: "POPL",
        year: 2027,
        doi: "https://arxiv.org/abs/2610.26599",
      },
      {
        id: 3,
        type: "Unpublished",
        title: "Modular Verification of Leakage Contracts",
        authors: "Aditya Ranjan Jha",
        venue: "PLDI SRC",
        year: 2026,
        doi: "https://pldi26.sigplan.org/details/pldi-2026-src/10/Modular-Verification-of-Leakage-Contracts",
      },
      {
        id: 4,
        type: "Unpublished",
        title: "AnvilHDL: Compiler, Tools, and Research Artefacts",
        authors: "AnvilHDL Contributors",
        venue: "NA",
        year: 2026,
        doi: "https://github.com/AnvilHDL",
      },
    ],
  },
  {
    id: "d3-vp-talk-3",
    title:
      "LLM-Assisted Unsatisfiability Proofs for Satisfiability Modulo Theories, Oracles, and Natural Language",
    type: "Talk",
    time: "12:20 – 12:40",
    dateLabel: "December 18, 2026",
    venue: "TBA",
    presenter: "Sumit Lahiri",
    affiliation: "Qualcomm",
    authors:
      "Gourav Takhar, Sumit Lahiri, Pankaj Kumar Kalita and Subhajit Roy",
    publishedAt: "OOPSLA '26",
    publicationUrl: "https://dl.acm.org/doi/10.1145/3839451",
   abstract:
      "Modern software systems routinely invoke components whose source code is unavailable, such as proprietary libraries or cloud-based APIs. Such closed-box functions provide only oracle-style access: they can be executed on concrete inputs, but their internal logic cannot be inspected. Prior work has explored augmenting SMT solvers the foundational engines behind contemporary automated reasoning to handle satisfiability queries over first-order formulas containing calls to such closed-box functions. However, these approaches primarily rely on testing-based techniques to search for satisfying models and therefore do not support constructing proofs of unsatisfiability. While model search is sufficient for bug-finding tasks, the inability to generate unsatisfiability proofs fundamentally limits their applicability to formal verification.\n\nIn this work, we present the first SMT solver capable of producing proofs of unsatisfiability for first-order theories that include closed-box function calls. Our key insight is to leverage large language models (LLMs) to conjecture auxiliary lemmas based on natural language documentation of the closed-box functions that capture properties relevant for reasoning about their behavior. To support this approach, we introduce an extension of the SMT-LIB language that allows the declaration of closed-box functions together with natural language descriptions, usage documentation, examples, and oracle interfaces. We, then, develop NLUnsat, an SMT solver that operates over this extended syntax to find unsatisfiability proofs on SMT-LIB formulas with closed-box functions.\n\nOn a benchmark suite of 193 extended SMT-LIB problems involving closed-box functions, NLUnsat equipped with the openai.gpt-oss:20b LLM solves 89% of the instances, and a virtual best solver across five LLMs solves 98% of the instances. We further evaluate NLUnsat in the setting of deductive verification for programs containing closed-box function calls. On a collection of 15 benchmark programs, our verifier, using NLUnsat as its backend solver, successfully proves all verification goals when given access to a pool of two LLMs, openai.gpt-oss:20b and openai.gpt-oss:120b. Finally, we evaluate NLUnsat on satisfiable benchmark instances: none of these instances were incorrectly classified as unsatisfiable, and the solver successfully finds models for 57 out of 107 satisfiable instances.",
    references: [],

    // references: [
    //   "LLM-Assisted Unsatisfiability Proofs for Satisfiability Modulo Theories. PACMPL OOPSLA2.",
    // ],
  },
  {
    id: "d3-ct-talk-1",
    title:
      "Systematic vs. Sampling-Based Dynamic Data Race Detection: RaceHunter, TSan, and KCSAN on an Industrial RTOS",
    type: "Talk",
    time: "15:35 – 15:50",
    dateLabel: "December 18, 2026",
    venue: "TBA",
    presenter: "Vadim Mutilin",
    affiliation:
      "Ivannikov Institute for System Programming, Russian Academy of Sciences",
    authors: "Evgeny Gerlits, Vadim Mutilin",
    publishedAt: "Unpublished",
    publicationUrl: "",
    abstract:
      "Dynamic data race detectors differ in how they explore program executions. ThreadSanitizer (TSan) detects races using happens-before analysis. KCSAN randomly samples memory accesses and delays selected accesses using software watchpoints. RaceHunter[1,2] records an execution trace, identifies potentially conflicting access pairs, and systematically checks them by perturbing the schedule in targeted reruns.\n\nWe compare the three detectors on the kernel of an industrial ARINC-653-compatible real-time operating system in terms of detection capability, precision, slowdown, throughput, and memory consumption. For each test suite, we give TSan and KCSAN the time RaceHunter takes to complete its analysis. Under this common budget, RaceHunter detects 14 of 16 injected races (88%), TSan detects 11 (69%), and KCSAN detects 8 (50%). Repeated runs increase the number of races detected by TSan from 7 to 11 and by KCSAN from 2 to 8. Each detector finds two of the three reproduced real races, and none reports a race in the ten correctly synchronized test scenarios.\n\nKCSAN achieves the highest throughput and uses the least memory. RaceHunter processes fewer tests per unit time but detects more injected races within the same time budget. These results show why comparisons should measure detection capability under a common time budget alongside per-run overhead. The trade-off is particularly relevant to pre-deployment testing of safety-critical systems, where slower analysis can be justified by the additional races it finds.",
    references: [
      {
        id: 1,
        type: "Journal article",
        title: "RaceHunter Dynamic Data Race Detector",
        authors: "Evgeny Gerlits",
        venue: "Programming and Computer Software",
        year: 2024,
        doi: "10.1134/S0361768824700336",
      },
      {
        id: 2,
        type: "Conference paper",
        title:
          "Detecting data races in language virtual machines with RaceHunter. Lessons learned",
        authors: "Pavel Andrianov, Vadim Mutilin, and Evgeny Gerlits",
        venue:
          "Proceedings of the 33rd ACM International Conference on the Foundations 4of Software Engineering",
        year: 2025,
        doi: "10.1145/3696630.3731435",
      },
    ],
  },
  {
    id: "d3-ct-talk-2",
    title:
      "A Dynamic Partial-Order Reduction Algorithm for Verifying Probabilistic Systems",
    type: "Talk",
    time: "15:50 – 16:05",
    dateLabel: "December 18, 2026",
    venue: "TBA",
    presenter: "Arpan Kumar Bag",
    affiliation: "Chennai Mathematical Institute",
    authors: "Arpan Bag, Mandayam Srivas, Subodh Sharma",
    publishedAt: "Unpublished",
    publicationUrl: "",
    abstract:
      "Over the years several model checking algorithms have been proposed to verify probabilistic concurrent programs. The early ones mostly used abstraction combined with symbolic methods to reduce the state explosion problem and verify quantitative LTL properties. Some recent works have proposed static partial order reduction methods based on ample sets leveraging a notion of independence extended to probabilistic actions. Despite these advances, the POR techniques developed for probabilistic systems have remained predominantly static: reduction decisions are driven by state-local or statically computed commutativity information, typically in the style of ample sets [1]. On the other hand, in the non-probabilistic setting, dynamic partial-order reduction (DPOR) [2] has proved especially successful because it exploits dependency information discovered during exploration and computes compact backtrack sets that avoid redundant interleaving without sacrificing soundness. In this talk, I will present a persistent set criteria for partial order reduction for probabilistic systems which preserves maximum reachability probability for end states . Following that I will present a dynamic algorithm that computes the persistent sets as backtrack sets on-the-fly and explain its soundness. Finally, I will present results of a few experiments demonstrating the state space reduction our algorithm achieves.",
    references: [
      {
        id: 1,
        type: "Conference paper",
        title: "Partial Order Reduction for Probabilistic Systems",
        authors: "Christel Baier, Marcus Gr er, and Frank Ciesinski",
        venue: "QEST",
        year: 2004,
        doi: "doi:10.1109/QEST.2004.1348037",
      },
      {
        id: 2,
        type: "Conference paper",
        title: "Dynamic partial-order reduction for model checking software",
        authors: "Cormac Flanagan and Patrice Godefroid",
        venue: "POPL",
        year: 2005,
        doi: "doi/10.1145/1047659.1040315",
      },
    ],
  },
  {
    id: "d3-ct-talk-3",
    title:
      "Detecting Linearizability Violations of Concurrent Libraries Under Weak Memory Models",
    type: "Talk",
    time: "16:05 – 16:20",
    dateLabel: "December 18, 2026",
    venue: "TBA",
    presenter: "Jay R Rathi",
    affiliation: "IIT Madras",
    authors: "Jay R Rathi, Kartik Nagar",
    publishedAt: "Unpublished",
    publicationUrl: "",
    abstract: "Abstract to be added once confirmed.",
    references: [],
  },
  {
    id: "d3-ct-talk-4",
    title: "Emdash: Functorial Type Theory for Computational Mathematics",
    type: "Talk",
    time: "16:20 – 16:35",
    dateLabel: "December 18, 2026",
    venue: "TBA",
    presenter: "Christopher Mary Kouam",
    affiliation: "IIT Delhi",
    authors: "Christopher Mary Kouam",
    publishedAt: "Unpublished",
    publicationUrl: "https://github.com/hotdocx/emdash",
    abstract: "Abstract to be added once confirmed.",
    references: [
      "Innovations in Compiler Technology (IICT 2026) poster presentation.",
    ],
  },
  {
    id: "d3-ct-talk-5",
    title:
      "Complexity of Consistency Testing for the Release-Acquire Semantics",
    type: "Talk",
    time: "16:40 – 17:00",
    dateLabel: "December 18, 2026",
    venue: "TBA",
    presenter: "Sanchari Sil",
    affiliation: "Chennai Mathematical Institute",
    authors: "R Govind, S Krishna, Sanchari Sil and B Srivathsan",
    publishedAt: "FM '26",
    publicationUrl: "",
    abstract:
      "Gibbons and Korach (1997) introduced the problem of Verifying Sequential Consistency (VSC): given an observed sequence of reads and writes of a multi-threaded program, does there exist a sequentially consistent interleaving? The problem finds applications in testing shared-memory implementations, and in Dynamic Partial Order-Reduction (DPOR) algorithms. The problem is known to be NP-hard even when different syntactic parameters are bounded.\n\nThe talk will be about two extensions of the VSC problem. The first extension, the VSC-k problem, asks whether there is an SC execution with at most k preemptions. A motivation to study this problem involves empirical evidence suggesting that several bugs manifest within a few preemptive switches. The second extension, the VRA problem, extends VSC to Release-Acquire variants of C-11 memory model. Both the variants are in general NP-Complete. We shall discuss how bounding the number of writer-threads affects the complexity of these two problems.",
    references: [
      {
        id: 1,
        type: "Conference paper",
        title:
          "Complexity of Consistency Testing for the Release-Acquire Semantics",
        authors:
          "R. Govind (IMSc), S. Krishna (IIT Bombay), Sanchari Sil (CMI), B. Srivathsan (CMI))",
        venue: "FM",
        year: 2026,
        doi: "10.1007/978-3-032-26220-2_12",
      },
      {
        id: 2,
        type: "Conference paper",
        title:
          "Verifying Sequential Consistency under Bounded Preemptions",
        authors:
          "R. Govind (IMSc), S. Krishna (IIT Bombay), Sanchari Sil (CMI), B. Srivathsan (CMI))",
        venue: "NETYS",
        year: 2026,
        doi: "10.48550/arXiv.2605.10625",
      },
    ],
  },
  {
    id: "d3-ct-talk-6",
    title:
      "The Complexity of Coverability-Like Problems in Elementary Object Systems",
    type: "Talk",
    time: "17:00 – 17:20",
    dateLabel: "December 18, 2026",
    venue: "TBA",
    presenter: "Tephilla Prince",
    affiliation: "Chennai Mathematical Institute",
    authors: "Francesco Di Cosmo, Soumodev Mal and Tephilla Prince",
    publishedAt: "RP '25",
    publicationUrl: "https://doi.org/10.1007/978-3-032-09524-4_11",
    abstract: "Abstract to be added once confirmed.",
    references: [
      "Nets-Within-Nets Through the Lens of Data Nets, Reachability Problems 2025.",
    ],
  },
];
