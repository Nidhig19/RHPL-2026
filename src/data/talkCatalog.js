// src/data/talkCatalog.js
// RHPL talk catalog: what each talk IS (title, speakers, links, abstract).
// No times or dates here. Where and when a talk happens is decided only by
// the schedule layout, via talkIds. Keys are the talk IDs used in URLs
// (/schedule/<id>), so keep them unchanged even if a talk moves.
//
// showOnAcceptedPage: false keeps a talk off the Accepted Proposals page
// (used for FSTTCS papers presented in unified RHPL sessions).

export const talkCatalog = {
  supriya: {
    title:
      "CoS-SSA: SSA for Sparse Context-Sensitive Interprocedural Analysis and Optimization",
    type: "Talk",
    speaker: "Supriya Bhide",
    authors: "Supriya Bhide, Pritam Gharat, and Uday Khedker",
    affiliation: "IIT Bombay",
    publishedAt: "Unpublished",
    abstract:
      "A compiler uses an intermediate representation (IR) to perform analyses and optimisations. Static Single Assignment (SSA)is the most commonly used IR by production compilers. The SSAform of a program connects definitions to their uses in the form of def-use edges. SSA ensures that every use has a single definition reaching it. This enables fast sparse analyses and gives flow sensitivity for free. However, the commonly used SSA form is restricted to the intraprocedural level and does not construct SSA for global variables and address-taken local variables. Past attempts to extend SSA to the interprocedural level, have been context-insensitive. Hence the scope of analyses and optimisations in modern compilers is also restricted to the intraprocedural level.\n\nWe propose a context-sensitive SSA (CoS-SSA) which extends SSA to direct and indirect accesses of global and local variables while maintaining context sensitivity. This enables context-sensitive sparse interprocedural analysis giving both flow and context sensitivity for free.\n\nOur formalisation, data flow analyses and algorithms to construct CoS-SSA is in its final shape and the implementation is underway. I had presented introduction of CoS-SSA in RHPL 2025. This year I plan to present the core of our formalization that allows us to construct a bounded CoS-SSA in the presence of recursion.",
    references: [],
    showOnAcceptedPage: true,
  },
  "d1-c1-talk-2": {
    title: "IRIDIUM: A Framework for Statically Optimizing JavaScript Programs",
    type: "Talk",
    speaker: "Manas Thakur",
    authors: "Meetesh Kalpesh Mehta, Anirudh Garg, Aneeket Yadav, Manas Thakur",
    affiliation: "IIT Bombay",
    venue: "LH 114",
    publishedAt: "OOPSLA '26",
    publicationUrl: "https://doi.org/10.1145/3798273",
    abstract:
      "Static analysis of JavaScript remains notoriously difficult due to the language’s dynamically typed nature, unconventional scoping rules, and pervasive side effects. Unlike mature infrastructures such as LLVM for C/C++ or Soot for Java, comparable frameworks for JavaScript are fragmented and limited in scope. In this paper, we introduce IRIDIUM, a first-of-its-kind framework to statically optimize JavaScript programs. IRIDIUM systematically lowers JavaScript into a structured intermediate representation (called IRI) that models bindings, environments, and control flow explicitly. The resultant expressiveness enables more predictable analyses and transformations, ranging from dataflow tracking to optimization passes to executable code generation for existing runtimes, that are otherwise hindered by the language’s complexity. By bridging the gap between JavaScript’s surface syntax and the requirements of static analysis, IRIDIUM, thus, lays the foundation for a new generation of tools that can reason effectively about modern JavaScript applications.",
    references: [
      {
        id: 1,
        type: "Journal article",
        title:
          "IRIDIUM: A Framework for Statically Optimizing JavaScript Programs",
        authors:
          "Meetesh Kalpesh Mehta, Anirudh Garg, Aneeket Yadav, and Manas Thakur",
        venue:
          "Proceedings of the ACM on Programming Languages (PACMPL), Vol. 10, Issue OOPSLA1, Article 165, pp. 1–27",
        year: 2026,
        doi: "10.1145/3798273",
      },
    ],
  },
  "d2-c2-talk-2": {
    title:
      "PolyUFC: Polyhedral Compilation Meets Roofline Analysis for Uncore Frequency Capping",
    type: "Talk",
    speaker: "Nilesh Shah",
    authors: "Nilesh Shah, Ramakrishna Upadrasta",
    affiliation: "IIT Hyderabad",
    venue: "LH 114",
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
  "d1-c1-talk-3": {
    title:
      "CPerfSmith: A Randomized C Program Generator for Performance-Oriented Compiler Testing",
    type: "Talk",
    speaker: "Ruchi Kumari",
    authors: "Yashwanth Boda, Abhijit Chunduri, Ruchi Kumari, Awanish Pandey",
    affiliation: "IIT Roorkee",
    venue: "LH 114",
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
  "d1-pa2-talk-1": {
    title:
      "Yaksha-Prashna: Bridging the Semantic Gap in eBPF Bytecode Analysis and Diagnostics",
    type: "Talk",
    speaker: "Animesh Singh",
    authors:
      "Ramakrishna Upadrasta, S. VenkataKeerthy, Praveen Tammana, Sayandeep Sen, Palanivel Kodeswaran, Theophilus A. Benson, Pragna Mamidipaka, R V B R N Aaseesh, K Shiv Kumar, Animesh Singh",
    affiliation: "IIT Hyderabad",
    venue: "LH 114",
    publishedAt: "CO-NEXT '26",
    publicationUrl: "https://dl.acm.org/doi/10.1145/3856981",
    abstract:
      "Modern cloud infrastructures increasingly rely on eBPF-based Network Functions (NFs) for critical dataplane tasks, including observability, security, and load balancing. Because developing production-grade eBPF programs requires significant expertise, operators are increasingly deploying third-party, “off-the-shelf” solutions distributed as opaque bytecode. While the Linux kernel’s eBPF verifier guarantees safety, it remains agnostic to the functional correctness of network logic; consequently, verifier-safe bytecode can still exhibit incorrect behavior, resulting in both intra-NF functional failures and inter-NF compositional failures. To effectively manage these opaque bytecodes, network operators require mechanisms to validate packet-processing behavior and diagnose violations when they occur. This paper presents Yaksha-Prashna [1], a scalable system for validating eBPF bytecode and providing actionable diagnostic feedback. Yaksha-Prashna pairs a network-aware analyzer—which reconstructs packet-processing semantics from opaque eBPF bytecode to build a Network Context Model (NCM)—with a unified query language and engine that supports both validation assertions and diagnostic retrieval queries. By employing control-flow-guided dataflow analysis and an “analyze once, query multiple times” design, Yaksha-Prashna scales to complex, production-grade NFs while avoiding the computational overheads of state-of-the-art validation methods. Evaluation on 32 real-world NFs from production sources, including Cilium, Katran, and Suricata, demonstrates that Yaksha-Prashna accurately extracts network context in milliseconds. Compared to Klint and DRACO, Yaksha-Prashna matches expressivity while achieving 200–1000× lower validation time.",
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
  "d1-pa1-talk-2": {
    title: "Synergistic Program Analyzer",
    type: "Talk",
    speaker: "Anshuman Dhuliya",
    speakerWebsite: "https://github.com/adhuliya",
    authors: "Anshuman Dhuliya, Uday Khedker, Komondoor V Raghavan",
    affiliation: "IIT Bombay",
    venue: "LH 114",
    publishedAt: "SCP '26",
    publicationUrl:
      "https://www.sciencedirect.com/science/article/pii/S016764232600136X",
    abstract:
      "Data ﬂow analysis research has traditionally focused on creating individual, specialized analyses to discover speciﬁc program properties. While this approach has yielded a rich collection of useful analyses, research has shown that analyses can achieve higher precision when they collaborate with each other. However, enabling such collaborations can be non-trivial because interactions between each pair of analyses in the system must be examined. An analysis A collaborates with analysis B if A uses the information computed by B or vice versa. This collaboration is typically enabled by closely examining relationships between the information computed by each analysis and how it can be used by other analyses in the system to achieve higher precision. This eﬀort quickly scales up with the number of analyses in the system, as the relationship between all pairs of analyses has to be examined to enable such collaborations. Our system is an attempt to preempt this eﬀort by allowing the inclusion of an analysis without having to examine the relationship between the analysis and other analyses in the system.\n\nWe propose a general framework called Synergistic Program Analyzer (SPAN) that automatically enables collaboration between analyses, without requiring knowledge of other analyses in the system. SPAN uses statement views which can be more ﬂexible vis-à-vis program transformations. A statement view gently proposes an alternative interpretation, whereas a program transformation overwrites the code in place. For each program statement in SPAN, analyses acting as producers can propose alternative views of that statement, while analyses acting as consumers can independently select which views to use in their computations. This enables consumers to potentially beneﬁt from the views produced by other analyses, while also allowing analyses to produce and consume their own views. SPAN formally deﬁnes the set of allowed views for statements on its custom three-address intermediate representation (SPAN IR) and enables consumers to select relevant views without knowing the producers. Our experiments show that SPAN can enable automatic collaborations between analyses and achieve improvements in precision. When points-to analysis collaborates with live variables analysis, SPAN is also faster and uses less memory than points-to analysis alone, while for reaching deﬁnitions and interval analyses it incurs a marginal increase in analysis time compared to other automated methods.",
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
  },
  "d2-v-talk-2": {
    title: "LLM-Assisted Object-Sensitive Pointer Analysis (LLM-OSPA)",
    type: "Talk",
    speaker: "Bharti Chimdyalwar",
    authors:
      "Priyanka Darke, Sahil Sulakhe, Abhishek Londhe, Supratik Chakraborty",
    affiliation: "TCS Research",
    speakerWebsite:
      "https://scholar.google.com/citations?hl=en&user=vcjuVbkAAAAJ&view_op=list_works",
    venue: "LH 114",
    publishedAt: "ICECCS '26",
    publicationUrl: "https://formal-analysis.com/iceccs/2026/",
    abstract:
      "Object-sensitive pointer analysis is fundamental to static analysis of object-oriented programs because it distinguishes individual object instances, field accesses, and method invocation contexts. However, precisely tracking every context for every object is infeasible, so practical analyses bound the depth of receiver-object contexts, inevitably reducing precision. In this paper, we introduce LLM-assisted Object-Sensitive Pointer Analysis (LLM-OSPA), a hybrid approach that eliminates traditional restrictions on receiver context depth. It integrates scalable static analysis, LLM-driven semantic reasoning, and loop abstraction for object-oriented programs. LLMs refine imprecise pointer approximations generated by a scalable static analysis, while soundness of all refinements is ensured by model checking loop abstractions. We evaluated LLM-OSPA on 13 real life Java benchmarks. Our evaluation shows that LLM-OSPA achieved complete resolution of polymorphic calls in nine benchmarks and 12-83% in others, while its precise points-to data reduced null-pointer exception warnings by 65% in real-world opensource applications. These findings highlight the potential of combining formal methods with AI-driven semantic reasoning for precise pointer analysis of large and complex object-oriented software systems.",
    references: [
      {
        id: 1,
        type: "Conference paper",
        title: "LLM-assisted Object-Sensitive Pointer Analysis",
        authors:
          "Bharti Chimdyalwar, Priyanka Darke, Sahil Sulakhe, Abhishek Londhe, Supratik Chakraborty",
        venue:
          "The 30th International Conference on Engineering of Complex Computer Systems",
        year: 2026,
        doi: "10.1007/978-3-032-45357-0_18",
      },
    ],
  },
  "d1-fv-talk-1": {
    title: "A Simple Obligation to Metric Interval Temporal Logic",
    type: "Talk",
    speaker: "Patricia Bouyer, B Srivathsan and Vaishnavi Vishwanath",
    authors: "Patricia Bouyer, B Srivathsan, Vaishnavi Vishwanath",
    affiliation: "LMF, CNRS, France / CMI, India",
    venue: "LH 111",
    publishedAt: "FSTTCS '26",
    showOnAcceptedPage: false,
    publicationUrl: "https://www.fsttcs.org.in/2026/",
    abstract: "TBA",
    // abstract:
    //   " Satisfiability of Metric Interval Temporal Logic (MITL) is a widely investigated subject. In this work, we present a new, and arguably simpler, approach for MITL satisfiability, based on an idea of tracking time-constrained obligations along a word. To check whether a Linear Temporal Logic (LTL) formula is true at a position of a word, it is natural to generate certain obligations that need to be satisfied at a later point. For instance, a 𝒰 b (with strict Until semantics) is true at position i if either b or the set {a, a 𝒰 b} is true at i+1. We enhance this idea in the context of MITL by introducing a notion of time inside these obligations. However, a naïve procedure could lead to more and more obligations getting generated along the word, with no bound on the number. We propose a simple mechanism to eliminate or merge redundant obligations. For MITL, this mechanism ensures that only a bounded number of obligations are maintained along the entire timed word. We develop this observation into a symbolic procedure for MITL satisfiability using regions. ",
    references: ["TBA"],
  },
  "d1-fv-talk-2": {
    title:
      "CEGAR-Based Verification of Temporal Properties of Infinite-State Systems",
    type: "Talk",
    showOnAcceptedPage: false,
    speaker: "Alvin George, Deepak D'Souza and Pavithra Prabhakar",
    authors: "Alvin George, Deepak D'Souza, Pavithra Prabhakar",
    affiliation: "IISc, Bengaluru / Kansas State University, USA",
    venue: "LH 111",
    publishedAt: "FSTTCS '26",
    publicationUrl: "https://www.fsttcs.org.in/2026/",
    abstract: "TBA",
    // abstract:
    //   " We consider the problem of verifying linear-time temporal properties, specifically liveness properties, of discrete-time systems with real-valued state spaces. We present a counter-example guided abstraction refinement (CEGAR) based technique for this setting, which uses novel validation and refinement algorithms based on the notion of recurrent sets. Experimental evaluation of the approach shows the technique to be effective in both proving and falsifying temporal properties, and competitive with state-of-the-art verification tools in this space. ",
    references: [],
  },
  "d1-fv-talk-3": {
    title: "Cooperative Verification for Arithmetic Overflows",
    type: "Talk",
    showOnAcceptedPage: false,
    speaker: "Ravindra Metta, Kumar Madhukar and Samarjit Chakraborty",
    authors: "Ravindra Metta, Kumar Madhukar, Samarjit Chakraborty",
    affiliation: "TCS Research / IIT Delhi / UNC Chapel Hill",
    venue: "LH 111",
    publishedAt: "FSTTCS '26",
    publicationUrl: "https://www.fsttcs.org.in/2026/",
    abstract: "TBA",
    // abstract:
    //   " We present Dirof, a cooperative verification technique for arithmetic-overflow analysis of C programs. The difficulty in many overflow instances is not merely reaching an arithmetic operation, but reaching it with rare operand values that may have to be preserved across many loop iterations. Bounded model checking is bit-precise and can prove absence of overflow when unwinding is sufficient, but deep witnesses couple input discovery with long symbolic traversals. Concrete execution traverses such prefixes cheaply, but needs guidance to find the input pattern that exposes the overflow. Dirof separates these obligations. It first performs standard bounded model checking with arithmetic-overflow and unwinding assertions. When this phase is inconclusive, Dirof uses a finite, type-specific overflow-seeking input encoding to synthesize a compact input prefix; the prefix is then replayed concretely under runtime overflow checks. Thus an OVERFLOW report is backed either by a bounded counterexample or by concrete sanitizer replay, a NO_OVERFLOW report is backed by sufficient unwinding, and remaining cases are reported conservatively as UNKNOWN. We instantiate Dirof using CBMC and Clang. On 3,680 SV-COMP arithmetic-overflow benchmarks under the same experimental setup, Dirof detects overflows in 3,667 benchmarks compared with 3,556 for CBMC alone, while reducing total runtime by about 3.6×.",
    references: [],
  },
  "d2-v-talk-3": {
    title: "On the Cryptographic High-Assurance of ML-KEM",
    type: "Talk",
    speaker: "Shashi Kant Pandey",
    authors: "Shashi Kant Pandey, Varsha Jarali",
    affiliation: "SETS, Chennai",
    venue: "LH 111",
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
  "d2-v-talk-4": {
    title: "Frameworks and Tactics for Undecidability in Lean 4",
    type: "Talk",
    speaker: "T V H Prathamesh",
    authors:
      "Akhilesh Balaji, Shashank Pandey, T.V.H. Prathamesh, Kshitij Salunke, Aalok Thakkar",
    affiliation: "Krea University",
    venue: "LH 111",
    publishedAt: "Unpublished",
    publicationUrl: "",
    abstract: "TBA",
    references: [],
  },
  "d2-v-talk-1": {
    title: "Verification Modulo Tested Library Contracts",
    type: "Talk",
    speaker: "Abhishek Uppar",
    authors:
      "Abhishek Uppar, Omar Muhammad, Sumanth Prabhu, Deepak D'Souza, P. Madhusudhan, Adithya Murali",
    affiliation: "IISc, Bengaluru",
    venue: "LH 114",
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
  "d1-pa2-talk-2": {
    title: "How Hard Is WCET to Hit? Quantifying WCET Input-Space Density",
    type: "Talk",
    speaker: "Ravindra Metta",
    authors: "Ravindra Metta",
    affiliation: "TCS Research",
    venue: "LH 114",
    publishedAt: "RTSS '26",
    publicationUrl: "https://2026.rtss.org/program/program/",
    abstract:
      "Worst-case execution-time (WCET) analysis seeks to establish safe timing bounds, but a bound alone does not indicate how difficult it is to reach worst-case timing through testing. We introduce *timing-region density*: the fraction of valuations in a finite analysis domain whose modeled execution time meets or exceeds a chosen threshold. At the maximum modeled execution time, this is *WCET density*; under uniform sampling, it is the per-test probability of attaining that maximum. We formulate its computation as projected model counting over timing-annotated C programs. Preliminary experiments, checked against independently derived exact counts, reveal WCET densities of $1/4$ and $2^{-100}$ in two benchmarks, a difference of more than 29 orders of magnitude. A larger decoder case exposes current scalability and domain-modeling limitations. The talk will explain the counting formulation, relate density to testing effort, and examine why program reductions must preserve the multiplicities of input classes to support quantitative timing analysis.",
    references: [
      {
        id: 1,
        type: "Work-in-Progress / Brief Presentation",
        title:
          "Work-in-Progress: How Hard Is WCET to Hit? Quantifying WCET Input-Space Density",
        authors: "R. Metta",
        venue: "RTSS 2026 Brief Presentations (Camera-ready manuscript)",
        year: 2026,
        doi: "",
      },
    ],
  },
  "d1-pa1-talk-1": {
    title:
      "Strategy-Based Verification of Java Programs: From Benchmark Success to Practical Scale",
    type: "Talk",
    speaker: "Priyanka Darke",
    authors: "Bharti Chimdyalwar, Sahil Sulakhe, Manoj Alladawar",
    affiliation: "TCS Research",
    venue: "LH 114",
    publishedAt: "APSEC '26",
    publicationUrl:
      "https://conf.researchr.org/details/apsec-2026/apsec-2026-software-engineering-in-practices/19/On-Strategy-Based-Verification-of-Java-Programs",
    abstract:
      "Formal verification offers strong correctness guarantees, yet no single verification technique can handle the diversity of real-world programs. For Java, verifier performance varies widely with program structure and language features such as reflection, string libraries, floating-point arithmetic and recursion, making the choice of an effective verifier difficult. Portfolio-based verification with machine-learning-driven strategy prediction has proven effective for C [1], but remains largely unexplored for Java. \n\nWe present VeriAbsJ, a hybrid portfolio-based Java verifier that predicts program-specific verification strategies, i.e., orderings of verifiers by their expected suitability for an input program. Its portfolio comprises four complementary verifiers from SV-COMP 2025: MLB, JBMC, Java-Ranger and JayHorn. From the strengths and weaknesses of these tools, we derive eleven boolean program features, the first feature set designed for Java strategy prediction. Instead of heavyweight language-specific static analysis, VeriAbsJ uses a Large Language Model to extract these syntactic and semantic features. To remain precise and scalable on large applications, extraction proceeds class by class, traversing class dependencies breadth-first and querying only for features not yet detected. A pre-trained neural network maps the feature vector to effectiveness scores that determine the order in which verifiers are executed [2].\n\nOn 424 Java benchmarks from SV-COMP 2025 and 2026, VeriAbsJ verifies 343 programs (80.9%), against 229 (54%) for the best standalone verifiers, a 26.9% improvement. The predicted strategies place the successful verifier first for 230 programs and never require the fourth-ranked verifier. VeriAbsJ marginally outperforms a parallel portfolio baseline with fewer incorrect results, and LLM-based feature extraction incurs lower overhead than static analysis using Soot. However, on five real-world Java applications, none of the academic verifiers succeeded off the shelf; they exhausted resources or reported tool errors, revealing a significant gap between benchmark success and industrial readiness.\n\nTo bridge this gap, we engineer a sound, multi-tiered verification strategy that combines bounded model checking using JBMC with statically computed loop bounds, output abstraction of loops, and function-level abstraction. These over-approximating abstractions, well established for C, extend naturally to Java. Across 10,291 assertions in the five applications, the strategy resolves 96.7%, proving 9,945 assertions valid and detecting 13 errors. Our findings show that better strategy prediction alone does not make Java verifiers practical; scaling verification to real-world software requires combining verifiers with sound program abstractions.",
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
        venue: "Asia-Pacific Software Engineering Conference (APSEC)",
        year: 2026,
        doi: "NA",
      },
    ],
  },
  "d3-c3-talk-2": {
    title:
      "Topology-Only Nodes: Compressing Dependency Graphs for Query-Based Incremental Compilation",
    type: "Talk",
    speaker: "Tymoteusz Kucharek",
    authors: "Tymoteusz Kucharek, Andrzej Radziminski, Piotr Trzaskowski",
    affiliation: "DuckType Ltd., University of Warsaw",
    venue: "LH 114",
    publishedAt: "Unpublished",
    publicationUrl: "",
    abstract:
      "Fine-grained incremental compilation [1] is increasingly common. Query-based (demand-driven) compilers such as rustc get it by recording a dependency graph between compiler computations, saving it to disk, and using it on the next run to decide what to recompute [2]. That metadata is large, and writing, loading and analyzing it on a substantial build is a significant overhead of incremental compilation.\n\nWe tackle this in the query system of the Duckling compiler by introducing a new kind of node in the dependency graph: unstable, or topology-only, nodes. Stable nodes arise from compiler computations and are identified by hashes that persist across compiler runs, so their results can be cached on disk and reused in subsequent runs. Unstable nodes also arise from compiler computations, but are never mapped back to them; they only record how stable nodes depend on each other. The unstable part of the graph can therefore be rewritten freely, as long as the dependence relation between stable nodes stays the same. This lets us compress the dependency graph by removing, merging or rewiring unstable nodes before saving it, without affecting the correctness of incremental compilation.\n\nFinding the smallest such graph is NP-complete [3], but simple linear-time heuristics already remove 76--83% of the edges of the saved graph on a set of small Duckling programs.",
    references: [
      {
        id: 1,
        type: "Journal article",
        title: "Parallel query systems: Demand-driven incremental compilers.",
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
  "d3-c3-talk-3": {
    title:
      "JITTune: Static Analysis Guided Adaptive Optimization for Java Runtimes",
    type: "Talk",
    speaker: "Aditya Anand",
    authors: "Aditya Anand, Manas Thakur",
    affiliation: "IIT Bombay",
    venue: "LH 114",
    publishedAt: "Unpublished",
    publicationUrl: "",
    abstract:
      "To mitigate the precision-efficiency tradeoff in just-in-time (JIT) compilers, recent works[1], [2] combine ahead-of-time (AOT) static analysis with JIT optimization. The goal is to offload complex static analyses to an AOT compiler, and complete or extend statically generated results during JIT compilation. However, these approaches retrofit a static+dynamic analysis into existing managed runtimes without accounting for how such staged analysis interacts with traditional tiered JIT pipelines. In this work [3], we present targeted modifications that enhance the capability of a production JVM to aggressively allocate objects on the stack rather than the heap, in the presence of a static+dynamic scheme.\n\nWe first show that the impact of a static+dynamic scheme for stack allocation is heavily influenced by the JVM's method inlining heuristics, and modify the inlining algorithm to exploit statically generated results. We then refine statically generated results based on statically unknown nested method inlines done by the JIT compiler. Finally, we modify the tiered JIT pipeline itself to take early advantage of static-analysis results for non-hot methods at negligible JIT cost. For each JIT-tuning approach, we discuss design challenges and decisions, and evaluate the proposed modifications on real-world Java benchmarks in a production JVM, enabling 36% more allocation sites to be allocated on the stack compared to a recent untuned static+dynamic scheme.",
    references: [],
  },
  "d2-c2-talk-3": {
    title:
      "Where Should Test-Time Compute Go for LLVM Bug Repair? A Verifier-First Study on a Compiler Build Farm",
    type: "Talk",
    speaker: "Ashutosh Pandey",
    authors: "Ashutosh Pandey",
    affiliation: "Advanced Micro Devices (AMD)",
    venue: "LH 114",
    publishedAt: "Unpublished",
    publicationUrl: "",
    abstract:
      "A compiler team often has plenty of machines for building and testing, but only a limited budget for calls to frontier AI models. How should it spend that budget when using AI agents to fix LLVM bugs? We study this on 96 recent LLVM middle-end bugs from llvm-bench live. Four models wrote patches: Claude Opus 5.5 and Sonnet 5.5 (through Claude Code), and GPT-6 Luna and Sol (through Codex). In total we ran 1,149 agent sessions and 202 AI-reviewer calls. Every patch was checked by an independent verifier that rebuilds LLVM, runs the bug's reproducer (using alive2 for miscompilations) and runs LLVM's regression tests. The whole experiment ran in about three hours on a 1,600-core cluster and cost about $107 in Claude usage. We find four things. (1) The choice of model matters most. Opus fixes 60% of bugs on its first try; Luna fixes 32%. Adding Luna's patches to Opus's gains only 3 bugs, at twice the cost. (2) Nearly all patches apply and compile (93–99%). They fail later, at the reproducer or the tests, so every patch must actually be run. (3) An AI reviewer picks a working patch 84% of the time, against 66% for a random pick. Picking the most common kind of patch, which needs no AI call, reaches 76%. (4) Showing a model the test failures helps only when its patch was nearly right: on such near-misses, the fix rate rises from 24% to 41%. Full logs are no better than short summaries. On bugs that no model could fix, feedback fixed none of 18.",
    references: [],
  },
  "d2-mdp-talk-1": {
    title: "Liquid Tree Automata",
    type: "Talk",
    speaker: "Ashish Mishra",
    speakerWebsite: "https://aegis-iisc.github.io/",
    authors: "Ashish Mishra, Suresh Jagannathan",
    affiliation: "IIT Hyderabad",
    venue: "LH 111",
    publishedAt: "CAV '26",
    publicationUrl: "https://doi.org/10.1007/978-3-032-32519-8_15",
    abstract:
      "Component-based synthesis (CBS) generates loop-free programs from library components to satisfy logical queries. While expressive specifications and precise queries simplify the solution space, they make finding feasible execution paths significantly more difficult for traditional CBS procedures. As constraints become more exact, the search must navigate an increasingly sparse space of valid paths. We address this challenge by reasoning about \\emph{logical similarities} between exploration paths. We consider library methods equipped with refinement-type specifications, which enrich base types with logical qualifiers to precisely constrain the value space. To efficiently explore this space, we introduce Liquid Tree Automata (LTA), a novel tree automata variant whose construction is driven by refinement typing rules. LTAs leverage subtyping constraints to identify and eagerly merge semantically similar states during search. This merging avoids redundant exploration of equivalent paths, significantly improving synthesis efficiency. We implement this approach in a tool called Hegel. Our evaluation demonstrates that Hegel synthesizes solutions to complex queries that are beyond the reach of existing state-of-the-art tools.",
    references: [
      // "Ashish Mishra and Suresh Jagannathan. 2026. Liquid Tree Automata. CAV 2026.",
    ],
  },
  "d2-mdp-talk-2": {
    title: "Sure-Almost-Sure Window Mean Payoff in MDPs",
    type: "Talk",
    speaker: "Pranshu Gaba",
    authors: "Pranshu Gaba, Shibashis Guha",
    affiliation: "TIFR Mumbai",
    venue: "LH 111",
    publishedAt: "CONCUR '26",
    publicationUrl: "https://doi.org/10.4230/LIPIcs.CONCUR.2026.36",
    abstract:
      "Given rationals $\\alpha$ and $\\beta$, the *sure-almost-sure* problem for an objective $\\varphi$ in a Markov decision process (MDP) asks if one can simultaneously ensure that all outcomes of the MDP have $\\varphi$-value at least $\\alpha$ (i.e., *sure $\\alpha$ satisfaction*), and with probability 1 the outcome has $\\varphi$-value at least $\\beta$ (i.e., *almost-sure $\\beta$ satisfaction*). The *sure-limit-sure* problem asks if for all $\\varepsilon > 0$, one can simultaneously ensure that all outcomes have $\\varphi$-value at least $\\alpha$, and with probability at least $1 - \\varepsilon$ the outcome has $\\varphi$-value at least $\\beta$. Moreover, if simultaneous satisfaction of objectives is possible, then one would also like to construct a strategy (for sure-almost-sure) or a family of strategies (for sure-limit-sure) that achieves this.\n\nIn this paper, we solve the sure-almost-sure and sure-limit-sure problems for *window mean-payoff objectives*. The window mean-payoff objective strengthens the standard mean-payoff objective by requiring that the average payoff of a finite window that slides over an infinite run be greater than a given threshold. We study two variants of window mean payoff; for both variants we show that sure-almost-sure problem and the sure-limit-sure problem are no harder than sure satisfaction and almost-sure satisfaction when considered separately for these objectives. The full version of this paper is available at [2].",
    references: [
      {
        id: 1,
        type: "Conference paper",
        title:
          "Sure-almost-sure and Sure-limit-sure Window Mean Payoff in Markov Decision Processes",
        authors: "Gaba, P., Guha, S.",
        venue:
          "37th International Conference on Concurrency Theory (CONCUR 2026), LIPIcs",
        year: 2026,
        doi: "10.4230/LIPIcs.CONCUR.2026.36",
      },
      {
        id: 2,
        type: "Preprint",
        title:
          "Sure-almost-sure and Sure-limit-sure Window Mean Payoff in Markov Decision Processes",
        authors: "Gaba, P., Guha, S.",
        venue: "arXiv:2605.12191",
        year: 2026,
        doi: "https://arxiv.org/abs/2605.12191",
      },
    ],
  },
  "d2-c2-talk-1": {
    title:
      "Beyond Java 6: Reviving Reflection-Aware Static Analysis for Modern JVMs",
    type: "Talk",
    speaker: "Gauravsingh Sisodia",
    authors:
      "Poorna Teja Pasala, Aditya Anand, Gauravsingh Sisodia, Manas Thakur",
    affiliation: "Sardar Patel Institute of Technology",
    venue: "LH 114",
    publishedAt: "VMIL '26",
    publicationUrl: "https://doi.org/10.1145/3840562.3844973",
    abstract:
      "Static program analysis for Java is significantly hindered by the use of reflection and custom class loaders. To address this, the popular TamiFlex framework traces concrete targets of reflective calls and dumps loaded classes via a Play-out agent, enabling static analysis followed by re-insertion of transformed classes through a Play-in agent. While effective for Java 6, the evolution of the Java Virtual Machine (JVM) has rendered TamiFlex incompatible with Java versions released over the last decade. Modern runtime behaviors such as hidden-class introduction, randomized runtime-class generation, and class name collisions within frameworks cause the original agents to either crash or fail to converge.\n\nIn this paper, we present an updated TamiFlex for modern JVMs, addressing three key limitations of the original. We introduce a hidden-class dumping and loading mechanism that captures classes unavailable to the agents, a normalization strategy that reconciles bytecode variations across runs, and a classloader-aware isolation strategy that resolves class-name collisions across different classloaders. We evaluate our toolchain on the latest DaCapo benchmark suite running on Java 21 across two JVMs, and find that for all 22 benchmarks, our Play-out agent produces a reflection log, while our Play-in agent successfully re-inserts transformed classes. To demonstrate the practical value of the updated framework, we also extend a recent static escape analysis and find that both its coverage and precision improve noticeably.",
    references: [
      "Gauravsingh Sisodia et al. 2026. Beyond Java 6: Reviving Reflection-Aware Static Analysis for Modern JVMs. VMIL '26.",
    ],
  },
  "d1-c1-talk-1": {
    title: "Sw-BCoT: Program Slicing of Heterogeneous Programs with LLMs",
    type: "Talk",
    speaker: "Raveendra Kumar Medicherla",
    authors:
      "Aishwarya Malvade, Raveendra Kumar Medicherla, Shrishti Pradhan, Manasi Patwardhan",
    affiliation: "TCS Research",
    venue: "LH 114",
    publishedAt: "ICSME '26",
    publicationUrl:
      "https://conf.researchr.org/details/icsme-2026/icsme-2026-nier/6/PolySlice-Towards-LLM-Agents-for-Program-Slicing-of-Heterogeneous-Code-Repository",
    abstract:
      "Enterprise code repositories are inherently heterogeneous, often containing programs written in multiple high-level languages (HLLs) along with interleaved domain-specific language (DSL) statements such as SQL. Program slicing is useful for several software maintenance and evolution tasks. In this work, we explore Sw-BCoT,  a large language model (LLM) based approach to program slicing. Given a slicing criterion, Sw-BCoT formulates slicing as statement-level binary classification and uses chain-of-thought prompting with a language-specific exemplar to adapt to a new language. PolySlice is a planned agentic architecture that uses Sw-BCoT as its central component and is designed to combine code graphs with LLM agents to slice heterogeneous code repositories. We evaluated Sw-BCoT on a benchmark dataset comprising COBOL, C, and C with embedded SQL (C-SQL) programs. Initial experiments show that Sw-BCoT achieves precision and F1 scores comparable to those of symbolic static slicers.",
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
  "d1-pa1-talk-3": {
    title: "Selective Value-Object Inlining Using Hybrid Analysis",
    type: "Talk",
    speaker: "Arjun H Kumar",
    speakerWebsite: "https://www.linkedin.com/in/arjunharik/",
    authors: "Arjun H Kumar, Manas Thakur",
    affiliation: "Advanced Micro Devices (AMD)",
    venue: "LH 114",
    publishedAt: "CGO '26",
    publicationUrl: "https://ieeexplore.ieee.org/document/11395193",
    abstract:
      "Objects in OO programming languages usually enclose a set of fields that represent their state, which can be changed by mutating the values of the fields. However, often times objects act just as wrappers over primitive values, and their identity depends purely on the values of their fields. This implies that any change in field-values results into a different object altogether. Utilizing this idea, various programming languages allow the declaration of value classes (or types) whose objects, once initialized, do not undergo mutation and consequently allow various compiler optimizations.\n\nObject flattening is one such optimization that inlines the fields of an object inside its containers. Because the optimization applies directly to immutable objects, Java is expected to let programmers mark compatible classes as value types and to let Java Virtual Machines (JVMs) flatten their instances (value objects) transparently. The expected benefits are a smaller memory footprint, faster field access, and better overall performance. This work describes the surprises and challenges we faced while experimenting with value types and object flattening on a real-world JVM and presents an efficient strategy that selectively flattens profitable value objects using a combination of static and dynamic analyses.\n\nOur value-object flattening strategy is based on insights that span the source program, the just-in-time (JIT) compiler employed by the JVM, as well as the underlying hardware. The first insight identifies source-level patterns that favour and oppose value-object flattening. The second insight finds an interesting dependence of object flattening on object scalarization [1] and estimates the capability of the JIT in avoiding overheads using escape analysis. Finally, the third insight correlates container objects with cache line size, based on the load semantics of object fields. In order to develop an efficient strategy to flatten potentially profitable objects, we capture these insights in a tool called VFLATTEN that uses a novel combination of static and dynamic analyses and flattens value objects selectively in a production Java runtime.",
    references: [
      {
        id: 1,
        type: "Conference paper",
        title: "Partial Escape Analysis and Scalar Replacement for Java",
        authors: "Lukas Stadler, Thomas Würthinger, and Hanspeter Mössenböck",
        venue:
          "Proceedings of Annual IEEE/ACM International Symposium on Code Generation and Optimization",
        year: 2014,
        doi: "10.1145/2544137.2544157",
      },
    ],
  },
  "d3-vp-talk-2": {
    title: "Recurrence-Seeking Tests for Non-Termination",
    type: "Talk",
    speaker: "Ravindra Metta",
    authors:
      "Hrishikesh Karmarkar, Ravindra Metta, Kumar Madhukar, Supratik Chakraborty and Samarjit Chakraborty",
    affiliation: "TCS Research",
    venue: "LH 111",
    publishedAt: "SPIN '26 (Best Paper)",
    publicationUrl:
      "https://link.springer.com/chapter/10.1007/978-3-032-35638-3_5",
    abstract:
      "A recurrent program state provides finite evidence of non-termination: if an execution returns to the same control location with the same program state, the intervening execution can repeat indefinitely. Exposing such recurrence can be difficult: it may require satisfying rare input conditions or traversing a long execution prefix. Symbolic techniques can struggle to reason over these prefixes, while execution-based techniques rarely generate the precise inputs that drive execution to recurrence. We present DIRNT, which separates test construction from recurrence detection. Bounded symbolic reasoning generates *recurrence-seeking tests* that steer execution away from loop exits; concrete replay then checks whether the same program state recurs at a loop head or recursive call site. This avoids a heavy symbolic encoding of recurrence while retaining execution-level evidence of non-termination. On 800 SV-COMP tasks and 49 tasks derived from real open-source software, DIRNT detects non-termination in 788 and 44 tasks, respectively, outperforming four leading non-termination checkers under identical resource limits. The talk will develop the central idea through a motivating example, explain the symbolic-guidance/concrete-validation interface, and discuss the broader potential of this division of labour for hybrid program analysis.",
    references: [
      {
        id: 1,
        type: "Conference paper",
        title: "Recurrence-seeking Tests for Non-termination",
        authors:
          "Ravindra Metta, Hrishikesh Karmarkar, Kumar Madhukar, Supratik Chakraborty, and Samarjit Chakraborty",
        venue:
          "32nd International SPIN Symposium on Model Checking of Software (SPIN 2026)",
        year: 2026,
        doi: "",
      },
    ],
  },
  "d3-vp-talk-1": {
    title: "Anvil: An HDL for Safer Yet Expressive Hardware Design",
    type: "Talk",
    speaker: "Aditya Ranjan Jha",
    speakerWebsite: "https://arjha.com",
    authors:
      "Jason Zhijingcheng Yu, Aditya Ranjan Jha, Umang Mathur, Trevor E. Carlson and Prateek Saxena",
    affiliation: "National University of Singapore",
    venue: "LH 111",
    publishedAt: "ASPLOS '26, LATTE '26",
    publicationUrl: [
      {
        name: "ASPLOS '26",
        url: "https://dl.acm.org/doi/10.1145/3779212.3790125",
      },
      {
        name: "LATTE '26",
        url: "https://capra.cs.cornell.edu/latte26/paper/latte26-final29.pdf",
      },
    ],
    publications: [
      {
        name: "ASPLOS '26",
        url: "https://dl.acm.org/doi/10.1145/3779212.3790125",
      },
      {
        name: "LATTE '26",
        url: "https://capra.cs.cornell.edu/latte26/paper/latte26-final29.pdf",
      },
    ],
    abstract:
      "Hardware description languages (HDLs) shape how we design digital hardware. Popular HDLs such as SystemVerilog provide expressive abstractions for efficient hardware design but leave the process error-prone. Much effort goes into verifying hardware designs after they have been written. In this talk, I will motivate the need for HDLs that provide safety guarantees by construction without compromising the expressiveness required for efficient hardware design.\n\ne propose Anvil [1], a general-purpose HDL that provides expressive yet safe abstractions for hardware design. Anvil retains the register-transfer-level (RTL) view of hardware, giving designers explicit control over registers, wires, and individual clock cycles. The core abstraction in Anvil is synchronous message passing, through which concurrent processes interact by sending and receiving values over channels. I will introduce the language and its core abstractions and present two novel type systems that leverage these abstractions to prevent common classes of errors at compile time.\n\nFirst, I will present Anvil's type system for timing safety. In hardware, values shared between components may need to remain stable across multiple clock cycles. Anvil makes these requirements explicit through timing contracts at component interfaces. Its type system ensures that a component neither uses a value outside its lifetime nor modifies a value while another component is still using it. These lifetimes can be dynamic, varying with the execution of the circuit.\n\nNext, I will present Pact [2], a type system for communication safety. Beyond ensuring the validity of exchanged values, we need to ensure that components agree on when to exchange them and that their composition is free of communication deadlocks. Pact characterizes the communication and control behaviour of individual components through types and reasons about their compatibility. Both type systems are modular and compositional, supporting the incremental design of large hardware systems. Our evaluated designs incur no additional clock cycles and little area overhead.\n\nFinally, I will briefly discuss our ongoing efforts towards extending the scope of compile-time verification to other properties, such as temporal information flow in hardware [3]. I will also highlight the tools and artefacts [4] we have developed to make Anvil a practical and usable HDL.",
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
  "d3-vp-talk-3": {
    title:
      "LLM-Assisted Unsatisfiability Proofs for Satisfiability Modulo Theories, Oracles, and Natural Language",
    type: "Talk",
    speaker: "Sumit Lahiri",
    authors:
      "Gourav Takhar, Sumit Lahiri, Pankaj Kumar Kalita and Subhajit Roy",
    affiliation: "Qualcomm",
    venue: "LH 111",
    publishedAt: "OOPSLA '26",
    publicationUrl: "https://dl.acm.org/doi/10.1145/3839451",
    abstract:
      "Modern software systems routinely invoke components whose source code is unavailable, such as proprietary libraries or cloud-based APIs. Such closed-box functions provide only oracle-style access: they can be executed on concrete inputs, but their internal logic cannot be inspected. Prior work has explored augmenting SMT solvers—the foundational engines behind contemporary automated reasoning—to handle satisfiability queries over first-order formulas containing calls to such closed-box functions. However, these approaches primarily rely on testing-based techniques to search for satisfying models and therefore do not support constructing proofs of unsatisfiability. While model search is sufficient for bug-finding tasks, the inability to generate unsatisfiability proofs fundamentally limits their applicability to formal verification.\n\nIn this work, we present the first SMT solver capable of producing proofs of unsatisfiability for first-order theories that include closed-box function calls. Our key insight is to leverage large language models (LLMs) to conjecture auxiliary lemmas—based on natural language documentation of the closed-box functions—that capture properties relevant for reasoning about their behavior. To support this approach, we introduce an extension of the SMT-LIB language that allows the declaration of closed-box functions together with natural language descriptions, usage documentation, examples, and oracle interfaces. We, then, develop NLUnsat, an SMT solver that operates over this extended syntax to find unsatisfiability proofs on SMT-LIB formulas with closed-box functions.\n\nOn a benchmark suite of 193 extended SMT-LIB problems involving closed-box functions, NLUnsat equipped with the openai.gpt-oss:20b LLM solves 89% of the instances, and a virtual best solver across five LLMs solves 98% of the instances. We further evaluate NLUnsat in the setting of deductive verification for programs containing closed-box function calls. On a collection of 15 benchmark programs, our verifier, using NLUnsat as its backend solver, successfully proves all verification goals when given access to a pool of two LLMs, openai.gpt-oss:20b and openai.gpt-oss:120b. Finally, we evaluate NLUnsat on satisfiable benchmark instances: none of these instances were incorrectly classified as unsatisfiable, and the solver successfully finds models for 57 out of 107 satisfiable instances.",
    references: [
      // "LLM-Assisted Unsatisfiability Proofs for Satisfiability Modulo Theories. PACMPL OOPSLA2.",
    ],
  },
  "d3-ct-talk-1": {
    title:
      "Dynamic Data Race Detection Under Equal Time Budgets: RaceHunter, TSan, and KCSAN on an Industrial RTOS",
    type: "Talk",
    speaker: "Vadim Mutilin",
    speakerWebsite: "mutilin.com",
    authors: "Evgeny Gerlits, Vadim Mutilin",
    affiliation:
      "Ivannikov Institute for System Programming, Russian Academy of Sciences",
    venue: "LH 114",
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
  "d3-ct-talk-2": {
    title:
      "A Dynamic Partial-Order Reduction Algorithm for Verifying Probabilistic Systems",
    type: "Talk",
    speaker: "Arpan Bag",
    authors: "Arpan Bag, Mandayam Srivas, Subodh Sharma",
    affiliation: "Chennai Mathematical Institute",
    venue: "LH 114",
    publishedAt: "Unpublished",
    publicationUrl: "",
    abstract:
      "Over the years several model checking algorithms have been proposed to verify probabilistic concurrent programs. The early ones mostly used abstraction combined with symbolic methods to reduce the state explosion problem and verify quantitative LTL properties. Some recent works have proposed static partial order reduction methods based on ample sets leveraging a notion of independence extended to probabilistic actions. Despite these advances, the POR techniques developed for probabilistic systems have remained predominantly static: reduction decisions are driven by state-local or statically computed commutativity information, typically in the style of ample sets [1]. On the other hand, in the non-probabilistic setting, dynamic partial-order reduction (DPOR) [2] has proved especially successful because it exploits dependency information discovered during exploration and computes compact backtrack sets that avoid redundant interleaving without sacrificing soundness. In this talk, I will present a persistent set criteria for partial order reduction for probabilistic systems which preserves maximum reachability probability for end states . Following that I will present a dynamic algorithm that computes the persistent sets as backtrack sets on-the-fly and explain its soundness.  Finally, I will present results of a few experiments demonstrating the state space reduction our algorithm achieves.",
    references: [
      {
        id: 1,
        type: "Conference paper",
        title: "Partial Order Reduction for Probabilistic Systems",
        authors: "Christel Baier, Marcus Größer, and Frank Ciesinski",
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
  "d3-ct-talk-3": {
    title:
      "Detecting Linearizability Violations of Concurrent Libraries Under Weak Memory Models",
    type: "Talk",
    speaker: "Jay R Rathi",
    authors: "Jay R Rathi, Kartik Nagar",
    affiliation: "IIT Madras",
    venue: "LH 114",
    publishedAt: "Unpublished",
    publicationUrl: "",
    abstract:
      "Linearizability [1] is the standard correctness condition for concurrent libraries. Existing linearizability testers, such as LinCheck, execute programs under sequential consistency (SC). However, modern languages and hardware follow weak memory models, under which a program can show behaviours that no SC execution allows. For libraries that are robust, meaning every weak-memory behaviour is also an SC behaviour [3], checking under SC is enough. For non-robust libraries, linearizability must be checked under the weak memory model itself, since a robustness violation does not imply a linearizability violation.\n\nWe consider RC20 [2], a C11-style memory model with relaxed, release, acquire and acquire-release accesses. The standard execution-graph semantics of RC20 is infinite-state for programs with loops. Instead, we propose a map-based instrumentation that tracks, for each thread and location, the set of values the thread may read, in the spirit of the finite-state instrumentation of Lahav and Margalit [3]. Our instrumentation is finite-state for finitely many threads, locations and values, and assumes that the writes to each location carry distinct values. We integrate it into LinCheck to test Java libraries under RC20.\n\nOn the Herlihy-Wing queue [1], our tool automatically finds a linearizability violation with 3 threads and 7 operations. This is smaller than the 4-thread, 8-operation violation previously found by hand by Raad et al. [4]. For libraries where we found no violation (the Treiber stack, a lock-free queue and three Boost queues), we search for the most relaxed access-mode configuration that remains linearizable. Future work includes proving the instrumentation equivalent to the execution-graph semantics.",
    references: [
      {
        id: 1,
        type: "Conference paper",
        title:
          "Linearizability: A Correctness Condition for Concurrent Objects",
        authors: "Maurice P. Herlihy, Jeannette M. Wing",
        venue:
          "ACM Transactions on Programming Languages and Systems (TOPLAS), Vol. 12, No. 3, pp. 463–492",
        year: 1990,
        doi: "10.1145/78969.78972",
      },
      {
        id: 2,
        type: "Conference paper",
        title:
          "Verifying Observational Robustness against a C11-Style Memory Model",
        authors: "Roy Margalit, Ori Lahav",
        venue:
          "Proc. ACM Program. Lang., Vol. 5, No. POPL, Article 4 (January 2021), 44 pages",
        year: 2021,
        doi: "10.1145/3434285",
      },
      {
        id: 3,
        type: "Conference paper",
        title: "Robustness against Release/Acquire Semantics",
        authors: "Ori Lahav, Roy Margalit",
        venue:
          "Proceedings of the 40th ACM SIGPLAN Conference on Programming Language Design and Implementation (PLDI '19), pp. 126–141",
        year: 2019,
        doi: "10.1145/3314221.3314604",
      },
      {
        id: 4,
        type: "Conference paper",
        title:
          "On Library Correctness under Weak Memory Consistency: Specifying and Verifying Concurrent Libraries under Declarative Consistency Models",
        authors:
          "Azalea Raad, Marko Doko, Lovro Rožić, Ori Lahav, Viktor Vafeiadis",
        venue:
          "Proc. ACM Program. Lang., Vol. 3, No. POPL, Article 68 (January 2019), 31 pages",
        year: 2019,
        doi: "10.1145/3290381",
      },
    ],
  },
  "d3-ct-talk-4": {
    title: "Functorial Type Theory: Univalent Foundations for Mathematics",
    type: "Talk",
    speaker: "Christopher Mary Kouam",
    authors: "Christopher Mary Kouam",
    venue: "LH 114",
    publishedAt: "Unpublished",
    publicationUrl: "https://github.com/hotdocx/emdash",
    abstract:
      "We are sharing **`endash`** (`https://github.com/hotdocx/endash`), a standalone proof assistant and certified computer-algebra system for **Functorial Type Theory**. Its `17,430`-line kernel checks **`183,507` lines of formal mathematics** (`7,721` declarations) with **zero postulated axioms**—and without `Classical.choice` or excluded middle—compiling from scratch in `7.4 minutes` (`3.0 minutes` to re-verify all core proof terms).\n\nWithin a single unified foundation, the library develops two main directions:\n\n1. **Constructive & Computational Riemann, Weil, and Deligne Results:**\n   Working internally over exact rationals, certified integer linear algebra, and constructive Cauchy reals and complexes, `endash` proves the sharp genus-1 Hasse curve Riemann Hypothesis (`t² ≤ 4q`) and concrete critical-strip bounds (`ζ(3/4) ≠ 0`) unconditionally; proves Deligne's arbitrary-dimension Weil bound (`|α| = q^{(w+i)/2}`, via the recent sign-only tridiagonal argument) assuming only pre-1993 étale cohomology and Weak Lefschetz; and formalizes constructive, choice-free reductions for both the classical ζ(s) Riemann Hypothesis and Dirichlet GRH, cleanly separating pre-2026 classical analytic inputs from the remaining 2026 Shimura/Hecke bridge hypotheses as explicit typed assumptions.\n\n2. **Synthetic Lurie *Higher Algebra* and Algebraic Geometry:**\n  Because ∞-groupoids (with computational univalence), directed ω-categories, and Grothendieck sheafification are native to the type theory, the same kernel directly formalizes spectra, stable (∞, 1)-categories, Lurie's Abelian Heart Theorem, Day convolution, Barr–Beck monadicity, the cotangent complex, and six-functor Verdier duality, alongside faithfully flat descent, `Pic(ℙ_R¹) ≅ ℤ`, and Grothendieck–Riemann–Roch on `ℙ¹`.\n\n**Three-Volume Machine-Checked Monograph Series:**\n- **Volume 0 — *Functorial Type Theory: Univalent Foundations for Mathematics*:**\n  https://doi.org/10.5281/zenodo.21544186\n- **Volume I — *Functorial Type Theory, Volume I: Synthetic & Computational Higher Algebra*:**\n  https://doi.org/10.5281/zenodo.24733465\n- **Volume II — *Functorial Type Theory, Volume II: Synthetic & Computational Algebraic Geometry*:**\n  https://doi.org/10.5281/zenodo.24733699\n\nLive browser prover & repository: https://hotdocx.github.io · https://github.com/hotdocx/endash",
    references: [
      {
        id: 1,
        type: "Unpublished",
        title: "Functorial Type Theory: Univalent Foundations for Mathematics",
        authors: "The emdash contributors",
        venue: "NA",
        year: 2026,
        doi: "https://doi.org/10.5281/zenodo.21544186",
      },
      {
        id: 2,
        type: "Unpublished",
        title:
          "Functorial Type Theory, Volume I: Synthetic & Computational Higher Algebra",
        authors: "The emdash contributors",
        venue: "NA",
        year: 2026,
        doi: "https://doi.org/10.5281/zenodo.24733465",
      },
      {
        id: 3,
        type: "Unpublished",
        title:
          "Functorial Type Theory, Volume II: Synthetic & Computational Algebraic Geometry",
        authors: "The emdash contributors",
        venue: "NA",
        year: 2026,
        doi: "https://doi.org/10.5281/zenodo.24733699",
      },
    ],
  },
  "d3-ct-talk-5": {
    title:
      "Complexity of Consistency Testing for the Release-Acquire Semantics",
    type: "Talk",
    speaker: "Sanchari Sil",
    speakerWebsite: "https://silsanchari20.github.io/",
    authors: "R Govind, S Krishna, Sanchari Sil and B Srivathsan",
    affiliation: "Chennai Mathematical Institute",
    venue: "LH 111",
    publishedAt: "FM '26",
    publicationUrl:
      "https://link.springer.com/chapter/10.1007/978-3-032-26220-2_12",
    abstract:
      "Gibbons and Korach (1997) introduced the problem of “Verifying Sequential Consistency” (VSC): given an  observed sequence of reads and writes of a multi-threaded program, does there exist a sequentially consistent interleaving? The problem finds applications in testing shared-memory implementations, and in Dynamic Partial Order-Reduction (DPOR) algorithms. The problem is known to be NP-hard even when different syntactic parameters are bounded.\n\nThe talk will be about two extensions of the VSC problem. The first extension, the VSC-k problem, asks whether there is an SC execution with at most k preemptions. A motivation to study this problem involves empirical evidence suggesting that several bugs manifest within a few preemptive switches. The second extension, the VRA problem, extends VSC to Release-Acquire variants of C-11 memory model. Both the variants are in general NP-Complete. We shall discuss how bounding the number of writer-threads affects the complexity of these two problems.",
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
        title: "Verifying Sequential Consistency under Bounded Preemptions",
        authors:
          "R. Govind (IMSc), S. Krishna (IIT Bombay), Sanchari Sil (CMI), B. Srivathsan (CMI))",
        venue: "NETYS",
        year: 2026,
        doi: "10.48550/arXiv.2605.10625",
      },
    ],
  },
  "d3-ct-talk-6": {
    title:
      "The Complexity of Coverability-Like Problems in Elementary Object Systems",
    type: "Talk",
    speaker: "Tephilla Prince",
    authors: "Francesco Di Cosmo, Soumodev Mal and Tephilla Prince",
    affiliation: "Chennai Mathematical Institute",
    venue: "LH 111",
    publishedAt: "RP '25",
    publicationUrl: "https://doi.org/10.1007/978-3-032-09524-4_11",
    abstract:
      "Elementary Object Systems (EOSs) are a model in the nets-within-nets (NWNs) paradigm, where tokens in turn can host standard Petri nets. We study the complexity of the reachability problem of EOSs when subjected to non-deterministic token losses. It is known that this problem is equivalent to the coverability problem with no lossiness of conservative EOSs (cEOSs). We precisely characterize cEOS coverability into the framework of data nets, whose tokens carry data from an infinite domain. Specifically, we show that cEOS coverability is equivalent to the coverability of an interesting fragment of data nets that extends beyond $\\nu\text{PN}$ (featuring globally fresh name creation), yet remains less expressive than Unordered Data Nets (featuring lossy name creation as well as powerful forms of whole-place operations and broadcasts). This insight bridges two apparently orthogonal approaches to PN extensions, namely data nets and NWNs. At the same time, it enables us to analyze cEOS coverability taking advantage of known results on data nets. As a byproduct, we immediately get that the complexity of cEOS coverability lies between $\\mathbf{F}_{\\omega 2}$ and $\\mathbf{F}_{\\omega^\\omega}$, two classes beyond Primitive Recursive.",
    references: [
      {
        id: 1,
        type: "Conference paper",
        title: "Nets-Within-Nets Through the Lens of Data Nets",
        authors: "",
        venue: "Reachability Problems 2025",
        year: 2025,
        doi: "10.1007/978-3-032-09524-4_11",
      },
    ],
  },

  // ---- FSTTCS invited talks ----
  "d1-invited-1": {
    // Day 2, 14:00
    title: "A Deterministic Parallel Algorithm for Bipartite Matching",
    type: "FSTTCS Invited Talk",
    speaker: "Rohit Gurjar",
    speakerWebsite: "https://www.cse.iitb.ac.in/~rgurjar/",
    affiliation: "IIT Bombay",
    venue: "LH 114",
    abstract:
      "The bipartite matching problem is one of the most extensively studied problems in algorithms and complexity theory. Beyond numerous practical applications such as assigning suitable tasks to machines, its study has led to several influential ideas in the field. In this talk, we will review the history of the problem from the perspective of parallel algorithms and present a result that gives the first deterministic parallel (NC) algorithm for it, settling a question that had remained open for more than four decades. Based on joint work with Abhranil Chatterjee, Sumanta Ghosh, Roshan Raj, and Thomas Thierauf",
    references: [],
    showOnAcceptedPage: false,
  },
  "d1-invited-2": {
    // Day 1, 09:00
    title: "From Formal Methods to Fuzzing and Back",
    type: "FSTTCS Invited Talk",
    speaker: "Alastair Donaldson",
    speakerWebsite: "https://www.doc.ic.ac.uk/~afd/",
    affiliation: "Imperial College London",
    venue: "LH 114",
    abstract:
      "For the first twelve years of my career in computer science I mainly worked on formal methods. I had been drawn to the field as an undergraduate by its promise of a way to build software with strong, mathematically based correctness guarantees. But after many years of struggling to make formal methods scale, I was seduced by randomised testing, also known as fuzzing. Fuzzing is much less principled than formal methods, but it just works: it can be readily applied to very large systems, and it is extremely effective at finding real bugs that developers care about and fix. In this talk I will trace my path from formal methods to fuzzing, by way of the GPUVerify project on verifying GPU kernels and the GraphicsFuzz project on randomised testing of GPU compilers. I will argue that the oracle problem provides an intellectual link between fuzzing and formal methods, describe my continuing, targeted uses of formal methods in the domain of GPU programming language design, and discuss work at the boundary between formal methods and fuzzing. Finally, I will reflect on whether generative AI might be the missing ingredient that allows formal methods to scale, and set out my plans for large-scale formal methods via the Keystone project, through which my collaborators and I aim to find out how much of that promise can be realised in practice.",
    references: [],
    showOnAcceptedPage: false,
  },
  "d3-invited-2": {
    // Day 1, 14:00
    title:
      "Hybrid Approaches to Reactive Synthesis: Integrating Learning and Formal Verification",
    type: "FSTTCS Invited Talk",
    speaker: "Jean-François Raskin",
    speakerWebsite: "https://verif.ulb.ac.be/jfr/",
    affiliation: "Université libre de Bruxelles",
    venue: "LH 114",
    abstract:
      'Reactive synthesis produces controllers that are correct by construction.However, formal methods for synthesis face high complexity, undecidability, and sometimes the difficulty of writing complete specifications. Machine learning scales better and generalises well in practice, but it offers weaker guarantees. In this paper, we review three ways of combining the two, based on joint work with several colleagues. First, in "LTL synthesis with hints", the user gives a few examples and a passive automata learning algorithm generalises them. The synthesis algorithm ensures that this generalisation preserves the realisability of the specification. Second, for POMDPs, we cast policy synthesis as active automata learning. An online sampling-based planner answers membership queries, and a probabilistic model checker answers equivalence queries. As a result, every finite-state controller we return is verified. Third, we use formal methods to guide Monte Carlo tree search with symbolic advice, and we show that this preserves its convergence guarantees. We then train a neural network to imitate the advice, which removes the latency of computing it. In each case, we identify which component proposes a solution and which one provides the guarantee.',
    references: [],
    showOnAcceptedPage: false,
  },
  "d2-invited-2": {
    // Day 3, 09:00
    title: "The Broader Landscape of Robustness in Algorithmic Statistics",
    type: "FSTTCS Invited Talk",
    speaker: "Gautam Kamath",
    speakerWebsite: "https://www.gautamkamath.com/",
    affiliation:
      " Courant Institute of Mathematical Sciences at New York University",
    venue: "LH 114",
    abstract:
      "Mean estimation is a simple statistical task, solved optimally by a simple algorithm: the empirical mean. The story changes dramatically when the estimator is required to be robust. What exactly it means for an estimator to be robust can depend on the situation. It can be robust to model misspecification or adversarial contamination. It can be robust to outliers caused by heavy-tailed data. Or it can be robust in the sense of differential privacy. We will discuss how, surprisingly, we can design computationally efficient algorithms subject to all these types of robustness using the same underlying technical ideas, resulting in powerful estimators that are qualitatively quite different from the empirical mean. These connections offer glimpses of a broader landscape of robustness in statistical estimation.\n\nA survey article accompanying this talk is published in IEEE BITS Magazine (https://arxiv.org/abs/2412.02670).",
    references: [],
    showOnAcceptedPage: false,
  },
  // "d3-invited-1": {
  //   // Day 3, 09:00
  //   title: "TBA",
  //   type: "FSTTCS Invited Talk",
  //   speaker: "",
  //   presenter: "",
  //   affiliation: "",
  //   venue: "TBA",
  //   abstract: "TBA",
  //   references: [],
  //   showOnAcceptedPage: false,
  // },
  "d2-invited-1": {
    // Day 2, 09:00
    title: "Foundational Constraints for Expressive Refinements",
    type: "FSTTCS Invited Talk",
    speakerWebsite: "https://ranjitjhala.github.io/",
    speaker: "Ranjit Jhala",
    affiliation: "University of California, San Diego, USA",
    venue: "LH 114",
    abstract:
      "SMT-based program verifiers are hamstrung by two problems: expressiveness, because predictable verification restricts specifications to the boundaries of SMT decidability, and trust, because the solver is a large, unverified artifact whose soundness bugs may quietly compromise every tool built on it. In this talk, we describe Flex, a foundational Constrained Horn Clause (CHC) solver implemented in Lean, that reduces the constraint solver's trusted base to the kernel alone, and allows using Lean's entire proof ecosystem to verify low-level systems code, via two contributions. First, we show how Flex encodes CHCs as plain Lean propositions where the Horn variables are existentially bound predicates, and how to implement CHC solvers as tactics (meta-programs) that compute kernel-checkable proofs of the CHC propositions. Then, we show how Flex allows us to leapfrog the expressiveness limitations of SMT by unleashing Lean's entire ecosystem of proof machinery to prove arbitrary functional correctness properties of various low-level Rust libraries using the Flux refinement type checker.",
    references: [],
    showOnAcceptedPage: false,
  },

  // ---- FSTTCS invited talks ----
  // "d1-invited-1": {
  //   // Day 1, 09:00
  //   title: "TBA",
  //   type: "FSTTCS Invited Talk",
  //   speaker: "",
  //   presenter: "",
  //   affiliation: "",
  //   venue: "TBA",
  //   abstract: "TBA",
  //   references: [],
  //   showOnAcceptedPage: false,
  // },
  // "d1-invited-2": {
  //   // Day 1, 14:00
  //   title: "TBA",
  //   type: "FSTTCS Invited Talk",
  //   speaker: "",
  //   presenter: "",
  //   affiliation: "",
  //   venue: "TBA",
  //   abstract: "TBA",
  //   references: [],
  //   showOnAcceptedPage: false,
  // },
  // "d2-invited-1": {
  //   // Day 2, 09:00
  //   title: "TBA",
  //   type: "FSTTCS Invited Talk",
  //   speaker: "",
  //   presenter: "",
  //   affiliation: "",
  //   venue: "TBA",
  //   abstract: "TBA",
  //   references: [],
  //   showOnAcceptedPage: false,
  // },
  // "d2-invited-2": {
  //   // Day 2, 14:00
  //   title: "TBA",
  //   type: "FSTTCS Invited Talk",
  //   speaker: "",
  //   presenter: "",
  //   affiliation: "",
  //   venue: "TBA",
  //   abstract: "TBA",
  //   references: [],
  //   showOnAcceptedPage: false,
  // },
  // "d3-invited-1": {
  //   // Day 3, 09:00
  //   title: "TBA",
  //   type: "FSTTCS Invited Talk",
  //   speaker: "",
  //   presenter: "",
  //   affiliation: "",
  //   venue: "TBA",
  //   abstract: "TBA",
  //   references: [],
  //   showOnAcceptedPage: false,
  // },
  // "d3-invited-2": {
  //   // Day 3, 14:00
  //   title: "TBA",
  //   type: "FSTTCS Invited Talk",
  //   speaker: "",
  //   presenter: "",
  //   affiliation: "",
  //   venue: "TBA",
  //   abstract: "TBA",
  //   references: [],
  //   showOnAcceptedPage: false,

  // },
};
