// src/data/posters.js
// Accepted posters (replaces the poster entries of conference_presentations.json).
// Keep each id unchanged: it is the poster's page URL (/schedule/<id>).
// If a poster gets published, add publishedAt: "VENUE '26" and publicationUrl: "https://...".

export const posters = [
  {
    id: "presentation-001",
    title: "Constraint-Guided Synthesis of Image-Integrated QR Codes",
    type: "Poster",
    speaker: "Siddhi Sandesh Pevekar",
    affiliation: "IIT Bombay",
    abstract: "Integrating images into QR codes presents a constrained synthesis problem that requires balancing visual similarity with the preservation of encoded information and decoding robustness. This work investigates the integration of a target image directly into the binary module structure of a QR code rather than superimposing an image onto it.\n\nGiven an original QR code $Q_0$ and a target image $T$, the objective is to synthesize a QR matrix $Q$ that minimizes a visual distance function $D(Q,T)$ while satisfying structural and error correction constraints.\n\nFollowing the QR code specification [1], structural preservation is expressed as $Q(i,j)=Q_0(i,j)$ for every protected module $(i,j)$ in a fixed set $F$. Error correction constraints are defined independently for each Reed-Solomon block. A Boolean variable $e_{b,k}$ indicates whether the kth codeword in block b differs from its original value. The block-wise constraint is expressed as $sum_k(e_{b,k}) <= B_b$, where $B_b$ is the permitted codeword modification budget, bounded by the integer part of half the number of error correction codewords in the block.\n\nTwo spatial distance metrics are investigated as optimization objectives: Image Euclidean Distance (IMED) [2], which incorporates spatial relationships between neighboring modules, and partial Hausdorff distance [3], which captures geometric similarity while reducing sensitivity to outliers. A Python-based prototype implements heuristic search over candidate codeword modifications and verifies satisfaction of the specified constraints.\n\nThe synthesis problem is further investigated through Satisfiability (SAT) and Satisfiability Modulo Theories (SMT) formulations, representing QR modules as Boolean variables, structural preservation as logical constraints, and block-wise error correction limits as cardinality constraints. For a given distance bound $d$, the synthesis problem asks whether there exists a matrix $Q$ satisfying both constraint sets and $D(Q,T)<=d$. Optimization is investigated through successive satisfiability queries with refined distance bounds.\n\nThe experimental study aims to compare heuristic and solver-based synthesis against a greedy module-matching baseline across QR versions, error correction levels, masking patterns, image sizes, orientations and complexities. Different fractions of the correction budget are considered to reserve capacity for scanning-induced errors. Evaluation focuses on visual similarity under both distance metrics, computational efficiency, scalability, budget utilization and decoding robustness.\n\nThe work investigates how formal constraint-based synthesis can balance visual optimization with error correction requirements and practical decoding reliability.",
    references: [{
          "id": 1,
          "type": "Journal article",
          "title": "ISO/IEC 18004:2024: Information technology, Automatic identification and data capture techniques, QR code bar code symbology specification",
          "authors": "",
          "venue": "",
          "year": "",
          "doi": ""
        },
        {
          "id": 2,
          "type": "Journal article",
          "title": "On the Euclidean Distance of Images",
          "authors": "Liwei Wang, Yan Zhang, Jufu Feng",
          "venue": "IEEE Transactions on Pattern Analysis and Machine Intelligence",
          "year": 2005,
          "doi": "10.1109/TPAMI.2005.165"
        },
        {
          "id": 3,
          "type": "Journal article",
          "title": "Comparing Images Using the Hausdorff Distance",
          "authors": "Daniel P. Huttenlocher, Gregory A. Klanderman, William J. Rucklidge",
          "venue": "IEEE Transactions on Pattern Analysis and Machine Intelligence",
          "year": 1993,
          "doi": "10.1109/34.232073"
        }
],
  },
  {
    id: "presentation-002",
    title: "DiagonaLean: Formalising Undecidability in Lean 4",
    type: "Poster",
    speaker: "Akhilesh Balaji",
    affiliation: "Ashoka University",
    abstract:
      "DiagonaLean is a Lean 4 library of mechanised undecidability results built on the CSLib formalisation of single-tape Turing machines. The library covers the halting problem, the Modified Post's Correspondence Problem (MPCP), Post's Correspondence Problem (PCP), the $3\\times 3$ matrix mortality problem, and the ambiguity of context-free grammars (CFGs). Undecidability is defined as the existence of a many-one reduction from the halting problem, and results are composed through a reduction graph rooted at the halting problem. Formalising this graph in Lean requires adapting the synthetic-decidability framing used in comparable Rocq developments, since Lean's type theory does not enforce constructivity at the level of $\\mathtt{Prop}$; we describe the alternative framing this forces, along with a custom tactic, $\\mathtt{reduceFromPCP}$, that automates the boilerplate common to reductions from PCP. The matrix mortality problem and the ambiguity of CFGs  results have not previously been mechanised, to our knowledge. Large language models, including Aristotle, were used deployed at various points in the process, and we discuss the extent of LLM involvement.",
    references: [],
  },
  {
    id: "presentation-003",
    title: "Formalisation of Friedman's Completeness Theorem in Agda",
    type: "Poster",
    speaker: "Vivek Rajesh Joshi",
    affiliation: "IISER Pune",
    abstract: "Studying the denotational semantics of functional programs lies at the heart of programming language theory. A fundamental result in this area is the completeness theorem for a natural number semantics of the simply-typed lambda calculus due to Harvey Friedman. This classic result, often called Friedman’s completeness theorem, is one of the early non-trivial results of this field. In this work, we discuss the benefit and challenges of formalising this theorem in Agda, and cover the efforts thereof so far.",
    references: [],
  },
  {
    id: "presentation-004",
    title: "Learning Real-Time Controller for Kinodynamic Systems.",
    type: "Poster",
    speaker: "Arkopal Das",
    affiliation: "Indian Association for the Cultivation of Science",
    abstract:
      "Model predictive control (MPC) and trajectory optimization, including learning-based variants [1], give feasible, collision-free motion for kinodynamic systems, but their solve time grows with horizon length, obstacle count and nonlinearity, and often exceeds the control update interval $\\Delta t_{ctrl}$. We propose a general three-stage imitation learning framework, optimize, learn, rollout, that moves the expensive computation offline and yields a real-time neural network controller. Given a system description comprising dynamics, start region, goal region, obstacles, workspace bounds and operational constraints, the framework first formulates a tractable optimal control problem and solves it from diverse initial conditions. This produces a dataset of feasible trajectories that act as expert demonstrations. Second, a neural network controller is trained on this dataset via physics-informed behavioral cloning (PIBC). Rather than matching the solver's raw control outputs, which can be numerical artifacts of solver tolerances or multi-modal solutions, PIBC propagates the predicted control through the known transition model and penalizes the resulting state error. This borrows the model-based loss idea of differentiable predictive control [2] and physics-informed learning [3], while distilling from an offline expert dataset as in imitation of nonlinear MPC [4]. Third, the trained network is deployed in a closed-loop rollout in a simulated environment, replacing the MPC.\n\nWe instantiate the framework on two case studies: a linear reach-avoid navigation model and a nonlinear nonholonomic unicycle model, with data generated via mixed-integer linear programming. The learned controllers are evaluated across five dataset scales. Once trained, inference runs in under 1 ms, several orders of magnitude faster than the solver, with trajectory RMSE below 2% at 1,000 or more training trajectories. These results demonstrate the viability of the approach for real-time deployment. The learned controllers carry no formal constraint guarantees, and evaluation is limited to a fixed workspace per case study. Certification and generalization are directions for future work.",
    references: [
      {
        id: 1,
        type: "Journal article",
        title:
          "Learning-Based Model Predictive Control: Toward Safe Learning in Control",
        authors:
          "Lukas Hewing, Kim P. Wabersich, Marcel Menner, Melanie N. Zeilinger",
        venue: "Annual Review of Control, Robotics, and Autonomous Systems",
        year: 2020,
        doi: "10.1146/annurev-control-090419-075625",
      },
      {
        id: 2,
        type: "Journal article",
        title:
          "Differentiable predictive control: Deep learning alternative to explicit model predictive control for unknown nonlinear systems",
        authors:
          "Ján Drgoňa, Karol Kiš, Aaron Tuor, Draguna Vrabie, Martin Klaučo",
        venue: "Journal of Process Control",
        year: 2022,
        doi: "10.1016/j.jprocont.2022.06.001",
      },
      {
        id: 3,
        type: "Journal article",
        title:
          "Physics-informed neural networks: A deep learning framework for solving forward and inverse problems involving nonlinear partial differential equations",
        authors: "Maziar Raissi, Paris Perdikaris, George E. Karniadakis",
        venue: "Journal of Computational Physics",
        year: 2019,
        doi: "10.1016/j.jcp.2018.10.045",
      },
      {
        id: 4,
        type: "Conference paper",
        title:
          "Imitation Learning from Nonlinear MPC via the Exact Q-Loss and its Gauss-Newton Approximation",
        authors:
          "Andrea Ghezzi, Jasper Hoffmann, Jonathan Frey, Joschka Boedecker, Moritz Diehl",
        venue: "62nd IEEE Conference on Decision and Control (CDC)",
        year: 2023,
        doi: "10.1109/CDC49753.2023.10383323",
      },
    ],
  },
  {
    id: "presentation-005",
    title:
      "Obfuscation as a Service: Multi-Level Obfuscation from MLIR to LLVM",
    type: "Poster",
    speaker: "Deval Gupta",
    speakerWebsite:"https://www.linkedin.com/in/devalgupta4/",
    affiliation: "Point Blank",
    abstract:
      "Compiler-assisted obfuscation rewrites a native binary so it is harder to reverse engineer while behaving identically. The dominant framework, Obfuscator-LLVM [1], works only on LLVM IR, where loops, types, and structured regions have already been lowered away, so a transformation that needs that structure cannot be expressed there. We present OaaS (Obfuscation as a Service), a pipeline that runs each transformation at the level where the structure it needs still exists: symbol and control-flow passes on structured MLIR [2], data- and layout-related passes on the LLVM dialect, and the Obfuscator-LLVM passes, forward-ported to LLVM 22, on LLVM IR. C and C++ enter through Polygeist [3] or ClangIR, the latter via a custom cir-to-func conversion.\n\nThe central idea is that the choice of IR level is part of a transformation's correctness design, not an implementation detail. For every pass we give a preservation invariant independent of the input program: a bijective, atomic symbol rename keeps the call graph isomorphic; string encryption satisfies $D(E(s))=s$; import hiding preserves the calling convention; and an inserted opaque predicate is a tautology over machine integers $Z/2^n$, so guarding a branch with it does not change which branch runs. Predicate soundness is decidable, not argued by example: a predicate is a tautology exactly when its bit-vector negation is unsatisfiable, one SMT query per predicate, which we discharge with Z3. The decryption-ordering obligation is a precise temporal invariant: a single init-time decryptor happens-before every load, covering indirect and re-entrant paths. We also argue pass composition and ordering explicitly, and the MLIR verifier runs after every pass and lowering stage.\n\nWe validate on a fair baseline-versus-obfuscated build of curl: both compiled at -O3, differing only in the obfuscation passes. Behaviour is preserved across all 23 differential tests, with byte-identical output and exit codes; disassembled code volume grows about 20 times; static control-flow recovery collapses; and symbolic execution and several modern decompilers degrade or time out, at 7-14% runtime overhead. We distinguish semantic preservation, which we prove, from resistance to reverse engineering, which we measure, and identify learning-based deobfuscation as the main direction for future work. The full design, per-pass correctness arguments, and measurements appear in the accompanying technical report.",
    references: [
      {
        id: 1,
        type: "Journal article",
        title: "Obfuscator-LLVM — Software Protection for the Masses",
        authors: "P. Junod, J. Rinaldini, J. Wehrli, J. Michielin",
        venue: "IEEE/ACM Intl. Workshop on Software Protection (SPRO)",
        year: 2015,
        doi: "10.1109/SPRO.2015.10",
      },
      {
        id: 2,
        type: "Journal article",
        title:
          "MLIR: Scaling Compiler Infrastructure for Domain Specific Computation",
        authors:
          "C. Lattner, M. Amini, U. Bondhugula, A. Cohen, A. Davis, J. Pienaar, R. Riddle, T. Shpeisman, N. Vasilache, O. Zinenko",
        venue:
          "IEEE/ACM Intl. Symposium on Code Generation and Optimization (CGO)",
        year: 2021,
        doi: "10.1109/CGO51591.2021.9370308",
      },
      {
        id: 3,
        type: "Journal article",
        title: "Polygeist: Raising C to Polyhedral MLIR",
        authors: "W. S. Moses, L. Chelini, R. Zhao, O. Zinenko",
        venue:
          "Intl. Conference on Parallel Architectures and Compilation Techniques (PACT)",
        year: 2021,
        doi: "10.1109/PACT52795.2021.00045",
      },
    ],
  },
  {
    id: "presentation-006",
    title:
      "PastaLean: Deterministic Transpilation from Python to Lean for Verification",
    type: "Poster",
    speaker: "Anirudh Gupta",
    speakerWebsite:"https://anirudhg07.github.io",
    affiliation: "IISc, Bengaluru",
    abstract:
      "We present PastaLean, an extensible system for deterministic translation from Python to Lean 4 [1] via the Abstract Syntax Tree of Python. This allows for verification of Python code, especially auxiliary code used by AI. Every program is translated into a provable twin written in the form Lean's verification tooling can reason about, and a runnable twin that gives a fast and correct computation support. We also introduce our Type Inference engine TypeInfer which provides static typing support for untyped Python code. Our tool provides coverage of more than 92% for LeetCode and HumanEvalPlus [2] and more than 98% for LiveCodeBench ground truth Python files. Further, at least 97% of each dataset's (numerical) test cases pass, with 100% on HumanEvalPlus and LiveCodeBench. The TypeInfer engine is the best-scoring tool on the TypeEvalPy [3] static leaderboard, and on a repository level TypyBench [4] benchmark it scores above every competing repository-level inference tool.",
    references: [
      {
        id: 1,
        type: "Conference paper",
        title: "The Lean 4 Theorem Prover and Programming Language",
        authors: "Leonardo de Moura, Sebastian Ullrich",
        venue: "Automated Deduction – CADE 28",
        year: 2021,
        doi: "10.1007/978-3-030-79876-5_37",
      },
      {
        id: 2,
        type: "Conference paper",
        title:
          "Is Your Code Generated by ChatGPT Really Correct? Rigorous Evaluation of Large Language Models for Code Synthesis",
        authors: "Jiawei Liu, Chunqiu Steven Xia, Yuyao Wang, Lingming Zhang",
        venue: "Advances in Neural Information Processing Systems (NeurIPS)",
        year: 2023,
        doi: "NA",
      },
      {
        id: 3,
        type: "Conference paper",
        title:
          "TypeEvalPy: A Micro-benchmarking Framework for Python Type Inference Tools",
        authors:
          "Ashwin Prasad Shivarpatna Venkatesh, Samkutty Sabu, Amir M. Mir, Sofia Reis, Eric Bodden",
        venue:
          "2024 IEEE/ACM 46th International Conference on Software Engineering: Companion Proceedings (ICSE-Companion)",
        year: 2024,
        doi: "10.1145/3639478.3640033",
      },
      {
        id: 4,
        type: "Conference paper",
        title:
          "TypyBench: Evaluating LLM Type Inference for Untyped Python Repositories",
        authors:
          "Yuhe Jiang, Xun Deng, Jiacheng Yang, Honghua Dong, Gennady Pekhimenko, Fan Long, Xujie Si",
        venue: "ICLR 2025 Third Workshop on Deep Learning for Code",
        year: 2025,
        doi: "NA",
      },
    ],
  },
  {
    id: "presentation-007",
    title:
      "Equilibrium Thresholds in the Repeated Prisoner's Dilemma with State Costs",
    type: "Poster",
    speaker: "Omar Muhammad",
    affiliation: "IISc, Bengaluru",
    abstract: "",
    references: [],
  },
  {
    id: "presentation-008",
    title:
      "Scalable Optimization Remark Visualization for Performance Engineering with llvm-advisor",
    type: "Poster",
    speaker: "Kamini Banait",
    affiliation: "Dayananda Sagar College of Engineering, Bengaluru",
    abstract: "",
    references: [],
  },
  {
    id: "presentation-009",
    title: "SeQLean: Verifying SQL Queries using Lean",
    type: "Poster",
    speaker: "Anirudh Gupta",
    speakerWebsite:"https://anirudhg07.github.io",
    affiliation: "IISc, Bengaluru",
    abstract:
      "We present SeQLean, a system that uses formal verification in Lean [1] to increase the accuracy of translation from natural language to SQL. This is based on modelling SQL in Lean via relational algebras. Since we do not have a translation known to be correct, we cannot directly prove correctness. Instead, we use proof challenges: tests of internal consistency that are unlikely to be satisfied by an incorrect translation. The simplest proof challenge is based on generating two translations of the same natural language query into SQL, ideally with one being optimized for performance and the other for understandability. If two translations are equivalent, they must give the same answer for every database. This can be checked using proof automation in Lean. Using Lean allows us to have essentially arbitrary properties as proof challenges, and also check these (including equivalence) taking into account known properties of the underlying database system. Even for equivalence queries of an arithmetic nature, we show that Lean can be more powerful than traditional tools [3], [4] due to the availability of Mathlib [2] theorems. A JSON API over HTTP allows the verifier to be integrated into agentic frameworks.",
    references: [
      {
        id: 1,
        type: "Conference paper",
        title: "The Lean 4 Theorem Prover and Programming Language",
        authors: "Leonardo de Moura, Sebastian Ullrich",
        venue: "Automated Deduction – CADE 28",
        year: 2021,
        doi: "10.1007/978-3-030-79876-5_37",
      },
      {
        id: 2,
        type: "Conference paper",
        title: "The Lean Mathematical Library",
        authors: "The mathlib Community",
        venue:
          "Proceedings of the 9th ACM SIGPLAN International Conference on Certified Programs and Proofs (CPP)",
        year: 2020,
        doi: "10.1145/3372885.3373824",
      },
      {
        id: 3,
        type: "Journal article",
        title:
          "VeriEQL: Bounded Equivalence Verification for Complex SQL Queries with Integrity Constraints",
        authors: "Yang He, Pinhan Zhao, Xinyu Wang, Yuepeng Wang",
        venue: "Proceedings of the ACM on Programming Languages, 8(OOPSLA2)",
        year: 2024,
        doi: "NA",
      },
      {
        id: 4,
        type: "Journal article",
        title: "QED: A Powerful Query Equivalence Decider for SQL",
        authors: "Shuxian Wang, Sicheng Pan, Alvin Cheung",
        venue: "Proceedings of the VLDB Endowment, 17(11)",
        year: 2024,
        doi: "NA",
      },
    ],
  },
  {
    id: "presentation-012",
    title: "Can LLVM IR Be Correctly Translated to SPIR-V?",
    type: "Poster",
    speaker: "Prajwal K P",
    affiliation: "Dayananda Sagar College of Engineering, Bengaluru",
    abstract: "",
    references: [],
  },
  {
    id: "presentation-019",
    title: "Sound Bounds-Check Elision in the Naga WebGPU Compiler",
    type: "Poster",
    speaker: "Bhuvan B",
    speakerWebsite:"https://www.linkedin.com/in/bhuvanb404/",
    affiliation: "Dayananda Sagar College of Engineering, Bengaluru",
    abstract:
      "WebGPU requires that shaders never access memory out of bounds or hang the GPU, so Naga (the WGSL compiler powering wgpu and Firefox) inserts runtime index clamps and forced loop-iteration counters unless safety is statically proved. Upstream Naga proves only compile-time constant indices. Because the compiler sits on a browser security boundary, the design is governed by a sharp asymmetry: a missed proof merely retains a runtime check, whereas a false proof introduces a sandbox escape or GPU hang.\n\nWe present a sound, validator-fused interval and relational analysis [1], [2] for Naga's flat non-SSA IR. From one unified set of overflow-checked 32-bit range, relational, and loop-recurrence invariants, the pass elides provably safe bounds clamps and forced loop-iteration guards, deduplicates dominating runtime checks on unprovable indices, and supports loop-versioned hoisting of affine array-length guards out of counted loops.\n\nFollowing methodologies for auditing compiler and verifier range analyses at security boundaries [3], [4], we pair the implementation with bit-precise formal verification over the full 32-bit integer domain (AWS Kani and Z3), compositional differential fuzzing against an exact WGSL bounds-trapping interpreter, and Vulkan GPU differential execution, finding zero soundness violations. Across production graphics and ML compute shaders, the analysis eliminates up to two-thirds of software bounds clamps (most surviving spirv-opt -O), reduces Intel and NVIDIA hardware instruction counts and register spills, and delivers measurable GPU speedups at negligible compile-time overhead.",
    references: [
      {
        id: 1,
        type: "Conference paper",
        title:
          "Abstract interpretation: a unified lattice model for static analysis of programs",
        authors: "P. Cousot and R. Cousot",
        venue:
          "ACM SIGACT-SIGPLAN Symposium on Principles of Programming Languages (POPL)",
        year: 1977,
        doi: "10.1145/512950.512973",
      },
      {
        id: 2,
        type: "Conference paper",
        title: "ABCD: eliminating array bounds checks on demand",
        authors: "R. Bodik, R. Gupta, and V. Sarkar",
        venue:
          "ACM SIGPLAN Conference on Programming Language Design and Implementation (PLDI)",
        year: 2000,
        doi: "10.1145/349299.349342",
      },
      {
        id: 3,
        type: "Conference paper",
        title: "Verifying the verifier: eBPF range analysis verification",
        authors:
          "H. Vishwanathan, M. Shachnai, S. Narayana, and S. Nagarakatte",
        venue: "Computer Aided Verification (CAV)",
        year: 2023,
        doi: "10.1007/978-3-031-37709-9_12",
      },
      {
        id: 4,
        type: "Conference paper",
        title: "Testing static analyses for precision and soundness",
        authors: "J. Taneja, Z. Liu, and J. Regehr",
        venue:
          "ACM/IEEE International Symposium on Code Generation and Optimization (CGO)",
        year: 2020,
        doi: "10.1145/3368826.3377927",
      },
    ],
  },
  {
    id: "presentation-023",
    title:
      "A Deterministic Step-by-Step Solver for Generalized n² x n² Sudoku Puzzles and an Automated Generator for 9×9 Sudoku Puzzles with their Solutions",
    type: "Poster",
    speaker: "Rajkumar K Innani",
    affiliation: "HKES",
    abstract:
      "The work presents two complementary contributions to Sudoku problem solving: a deterministic, step-by-step solver for generalized n² x n² Sudoku puzzles and an automated generator for 9×9 Sudoku puzzles with their corresponding solutions.\n\nThe proposed solver employs a unified algorithmic approach to solve Sudoku puzzles of different dimensions through successive logical deductions. Rather than producing only the final solution, it provides intermediate steps that explain the reasoning behind individual entries. This step-by-step approach offers transparency into the solving process and facilitates the examination of the underlying logical deductions. The solver has been tested on 4×4, 9×9, 16×16 and 25×25 Sudoku puzzles.\n\nThe second contribution is an automated 9×9 Sudoku puzzle generator that produces puzzles together with their corresponding unique solutions. It supports the generation of varied puzzle configurations by allowing specified regions, such as the middle 3×3 box, particular rows or columns, to be restricted from containing initial clues. The generator operates without manual intervention and ensures that each generated puzzle has a valid and unique solution, which can be tracable by a man by applying the Sudoku solving strategies to the generated puzzle under reference.\n\nTogether, these contributions address both solving and generation aspects of Sudoku through algorithmic approaches, highlighting deterministic reasoning, stepwise explainability, generalized applicability and automated generation. Extension of the generator to generalized n² x n² Sudoku dimensions is currently under development.",
    references: [
      {
        id: 1,
        type: "Conference paper",
        title: "TARA-KISHAN: Step-by-Step Solver for SUDOKU Puzzle",
        authors: "Rajkumar K Innani",
        venue: "ICACC 2013 Workshop",
        year: 2013,
        doi: "NA",
      },
    ],
  },
];
