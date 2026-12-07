// src/data/trackBTalkCatalog.js
// Track B talk catalog: what each talk IS (title, speakers, links, abstract).
// No times or dates here. Where and when a talk happens is decided only by
// the schedule layout, via talkIds. Keys are the talk IDs used in URLs
// (/schedule/<id>), so keep them unchanged even if a talk moves.

export const trackBTalkCatalog = {
  "tb-d1-t1": {
    title: "Algorithms for Equilibria in Concurrent Stopping Games",
    type: "Talk",
    presenter: "Léonard Brice, Thomas A. Henzinger and K. S. Thejaswini",
    speaker: "Léonard Brice, Thomas A. Henzinger and K. S. Thejaswini",
    authors: "Léonard Brice, Thomas A. Henzinger, K. S. Thejaswini",
    affiliation: "ISTA, Austria / ULB, Belgium",
    venue: "TBA",
    publishedAt: "FSTTCS '26",
    publicationUrl: "https://www.fsttcs.org.in/2026/",
    abstract:
      "Concurrent games are a standard model for multi-agent systems, with Nash equilibrium as their central solution concept. The associated constrained existence problem - does a game admit a Nash equilibrium whose expected payoff lies within a prescribed interval for every player? - is undecidable, and remains so even for 10-player stopping games, in which a terminal state is reached almost surely under every strategy profile. We give two routes to tractability. We first relax exactness and consider the approximate constrained existence problem, parametrised by a quantity ε > 0, which answers yes if a Nash equilibrium with the prescribed payoffs exists, and no if no ε-Nash equilibrium exists at distance at least ε of the intervals. We give an algorithm that runs in exponential time, and only polynomial in the bit-size of ε. We complement it with a PSPACE lower bound that holds already for turn-based games, and for pure equilibria as well. We then relax the solution concept, turning to extreme risk-sensitive equilibria (XRSE), recently introduced for turn-based stochastic games. Here the players are partitioned into optimists and pessimists, who evaluate a strategy profile by the best, respectively the worst, payoff attainable with positive probability, instead of the expected payoff. We prove that the constrained existence problem for XRSE is NP-complete on concurrent games, as for turn-based games.",
    references: ["TBA"],
  },
  "tb-d1-t2": {
    title:
      "Multi-Player Discrete-Bidding Games; Determinacy, Equilibria, and Complexity",
    type: "Talk",
    presenter: "Guy Avni and Fatima Murra",
    speaker: "Guy Avni and Fatima Murra",
    authors: "Guy Avni, Fatima Murra",
    affiliation: "University of Haifa, Israel",
    venue: "TBA",
    publishedAt: "FSTTCS '26",
    publicationUrl: "https://www.fsttcs.org.in/2026/",
    abstract:
      " Games on graphs constitute a fundamental model. Applications include reactive synthesis, which reduces to solving a zero-sum two-player game, and reasoning about multi-agent systems by modeling them as a multi-player game. We study a class of graph games called bidding games in which the players are allocated a budget, and in each turn, an auction determines which player moves the token. Two-player bidding games have been extensively studied. We study, for the first time, multi-player bidding games. We focus on discrete bidding, which imposes granularity restrictions on the players' budgets and bids. The original motivation for discrete bidding is practical applications, and technically, it is appealing that the game has only finitely-many configurations. We initiate our study by considering a game between two coalitions of players. We show that under mild assumptions on the mechanism that is applied to break bidding ties, bidding games are determined: from every initial configuration, one of the coalitions has a winning strategy. Thus, we identify a sub-class of multi-player concurrent games that is determined. We extend the result to existence of a value in mean-payoff games. Using determinacy, we show that a pure Nash equilibrium always exists in qualitative games. Finally, we show that the complexity of deciding which coalition wins from a given configuration is PSPACE-hard already in reachability games and already for budgets given in unary. This is in stark contrast to two-player games, which are known to be in NP and coNP even for budgets given in binary. ",
    references: ["TBA"],
  },
  "tb-d1-t3": {
    title: "Forward-Responsibility in Petri Nets",
    type: "Talk",
    presenter: "Caroline Lemke and Heike Wehrheim",
    speaker: "Caroline Lemke and Heike Wehrheim",
    authors: "Caroline Lemke, Heike Wehrheim",
    affiliation: "University of Oldenburg, Germany",
    venue: "TBA",
    publishedAt: "FSTTCS '26",
    publicationUrl: "https://www.fsttcs.org.in/2026/",
    abstract:
      " Responsibility allocation is a fundamental problem in the analysis of distributed systems: How do we attribute individual contributions to a joint outcome? Petri nets are a model of distributed (concurrent) systems in which actors are represented by transitions. We propose the notion of forward-responsibility of coalitions of such actors as the existence of a winning strategy in a game played against the remaining transitions. Thereby, we introduce a novel game model on Petri nets, where a central concept is precedence determining priorities between conflicting transitions. We show how to compute forward-responsibility in Petri nets via a reduction to imperfect information games and demonstrate the expressiveness of our framework by encoding an existing model of responsibility allocation in concurrent epistemic games. By considering transitions as potentially responsible entities we offer a new action-based perspective on responsibility. ",
    references: ["TBA"],
  },
  "tb-d1-t4": {
    title:
      "Integer Reachability in VASS with Transfers: A Refined Complexity Analysis",
    type: "Talk",
    presenter: "Piotr Hofman and Tymoteusz Kucharek",
    speaker: "Piotr Hofman and Tymoteusz Kucharek",
    authors: "Piotr Hofman, Tymoteusz Kucharek",
    affiliation: "University of Warsaw",
    venue: "TBA",
    publishedAt: "FSTTCS '26",
    publicationUrl: "https://www.fsttcs.org.in/2026/",
    abstract:
      " Integer reachability is NP-complete for vector addition systems with states (VASS), but becomes PSPACE-complete in the presence of transfer operations. We refine this complexity gap for single-transfer VASS by identifying structural features of transfers responsible for the increase in complexity. Each system induces a transfer graph whose vertices are counters and whose edges represent possible transfers. We classify its vertices as good or bad, according to the branching and cyclic structure of their reachable subgraphs. Let b be the number of bad vertices. We show that every positive instance admits a polynomially verifiable certificate of size |I|^O(b+1), where |I| is the input size. Consequently, integer reachability for single-transfer VASS can be decided in nondeterministic time |I|^O(b+1); in particular, it belongs to NP for every class with a bounded number of bad counters. Conversely, we show that bad counters provide sufficient structural power to encode space-bounded computation. For every transfer graph with b bad vertices, we construct a single-transfer VASS that encodes the acceptance of a Turing machine using b^O(1) tape cells. This yields PSPACE-hardness for every polynomial-time constructible family of transfer graphs containing linearly many bad vertices. Our results isolate the transfer patterns responsible for the complexity of integer reachability. ",
    references: ["TBA"],
  },
  "tb-d2-t1": {
    title: "A Simple Obligation to Metric Interval Temporal Logic",
    type: "Talk",
    presenter: "Patricia Bouyer, B Srivathsan and Vaishnavi Vishwanath",
    speaker: "Patricia Bouyer, B Srivathsan and Vaishnavi Vishwanath",
    authors: "Patricia Bouyer, B Srivathsan, Vaishnavi Vishwanath",
    affiliation: "LMF, CNRS, France / CMI, India",
    venue: "TBA",
    publishedAt: "FSTTCS '26",
    publicationUrl: "https://www.fsttcs.org.in/2026/",
    abstract:
      " Satisfiability of Metric Interval Temporal Logic (MITL) is a widely investigated subject. In this work, we present a new, and arguably simpler, approach for MITL satisfiability, based on an idea of tracking time-constrained obligations along a word. To check whether a Linear Temporal Logic (LTL) formula is true at a position of a word, it is natural to generate certain obligations that need to be satisfied at a later point. For instance, a 𝒰 b (with strict Until semantics) is true at position i if either b or the set {a, a 𝒰 b} is true at i+1. We enhance this idea in the context of MITL by introducing a notion of time inside these obligations. However, a naïve procedure could lead to more and more obligations getting generated along the word, with no bound on the number. We propose a simple mechanism to eliminate or merge redundant obligations. For MITL, this mechanism ensures that only a bounded number of obligations are maintained along the entire timed word. We develop this observation into a symbolic procedure for MITL satisfiability using regions. ",
    references: ["TBA"],
  },
  "tb-d2-t2": {
    title: "On Knowledge Compilation Languages for QBFs",
    type: "Talk",
    presenter: "Sravanthi Chede, Vaibhav Krishan and Anil Shukla",
    speaker: "Sravanthi Chede, Vaibhav Krishan and Anil Shukla",
    authors: "Sravanthi Chede, Vaibhav Krishan, Anil Shukla",
    affiliation: "IMSc, Chennai / IIT Madras / IIT Ropar ",
    venue: "TBA",
    publishedAt: "FSTTCS '26",
    publicationUrl: "https://www.fsttcs.org.in/2026/",
    abstract:
      " In this work, we design knowledge compilation languages for quantified Boolean formulas (QBFs), with a particular focus on model counting. We introduce various languages in increasing order of their power of representation, starting from a simple tree-based structure, and extending it to DAGs for a more efficient representation. We study the power and limitations of each language. We also show that QBF queries such as model counting and MaxQBF are easy to handle in all these languages. These languages naturally lead to various static proof systems for the #QBF problem, the model-counting version of the QBF problem. We compare these systems with one another and with a recently introduced line-based #QBF-system called Q-MICE (Chede, Chew, Krishan and Shukla, SAT `26). We show that a minor extension of the Q-MICE system efficiently simulates all these static proof systems, and is in fact exponentially stronger than each of them. We also initiate the implementation of a solver based on these languages. The solver compiles a representation of an input QBF in the proposed tree-like language, which is subsequently used for model counting. This is the first knowledge compilation based solver for #QBF which can handle QBFs with doubly exponential model counts as well. Experimentally, we compare its performance with the state-of-the-art #QBF-solver d4-QBF which works well for QBFs with small model counts. ",
    references: [
      {
        id: 1,
        type: "Conference paper",
        title: "On Proof Systems for #QBF (Short Paper)",
        authors:
          "Sravanthi Chede, Leroy Chew, Vaibhav Krishan, and Anil Shukla",
        venue:
          "29th International Conference on Theory and Applications of Satisfiability Testing (SAT 2026), LIPIcs, Vol. 377, pp. 32:1–32:12",
        year: 2026,
        doi: "10.4230/LIPIcs.SAT.2026.32",
      },
    ],
  },
  "tb-d2-t3": {
    title: "Compositional Reasoning About Randomized Distributed Protocols",
    type: "Talk",
    presenter: "Gaspard Reghem and Constantin Enea",
    speaker: "Gaspard Reghem and Constantin Enea",
    authors: "Gaspard Reghem, Constantin Enea",
    affiliation: "LIX, France",
    venue: "TBA",
    publishedAt: "FSTTCS '26",
    publicationUrl: "https://www.fsttcs.org.in/2026/",
    abstract:
      " We present a technique for compositional reasoning about randomized distributed protocols modelled as probabilistic labelled transition systems. Existing simulation relations preserve either probabilistic linear properties (inclusion of trace distributions) or non-probabilistic branching properties, but not both. We introduce pointed probabilistic forward simulations, which nest a weak simulation inside a probabilistic forward simulation. We show that they are a pre-congruence for parallel composition, that they preserve both trace distributions and branching properties, and we characterise the preserved properties as a fragment of the existential probabilistic μ-calculus. Under fairness assumptions, we extend them to liveness properties such as almost-sure termination. We use them to prove an asynchronous Byzantine agreement protocol of Abraham et al. compositionally. ",
    references: ["TBA"],
  },
  "tb-d2-t4": {
    title:
      "A Zielonka-type Construction for Connectedly Communicating Processes",
    type: "Talk",
    presenter: "Béatrice Bérard, Benjamin Monmege, B Srivathsan and Arnab Sur",
    speaker: "Béatrice Bérard, Benjamin Monmege, B Srivathsan and Arnab Sur",
    authors: "Béatrice Bérard, Benjamin Monmege, B Srivathsan, Arnab Sur",
    affiliation: "LIP6, France / LIS, France / CMI, India",
    venue: "TBA",
    publishedAt: "FSTTCS '26",
    publicationUrl: "https://www.fsttcs.org.in/2026/",
    abstract:
      ' Given a global specification as a trace-closed regular language, Zielonka’s theorem provides a construction to synthesise a language equivalent distributed implementation represented as a deterministic asynchronous automaton (AA). The construction is notoriously complicated, which has led to a line of work that considers restrictions on the specifications or on the distributed architectures, with the objective of providing a conceptually simpler construction. A new construction has recently been provided for "fair" specifications, in which all processes participate regularly. In this work, we enhance this construction to enable deterministic finite-state automata (DFA) specifications with "connectedly communicating processes": there should be a constant delay d such that if two processes do not hear from one another after this delay, they will never hear from one another until the end of the run. This is a relaxation of the fairness constraint, in which some process may deliberately stop communicating with another one, e.g. a client-server architecture, where a client stops asking the server for a resource if it did not get any response from it after a while. Our construction results in an AA where every process has a number of local states that is polynomial in the number of states of the DFA, and where the only exponential explosion is related to the parameter d, and the separation depth of processes.',
    references: ["TBA"],
  },
  "tb-d3-t1": {
    title:
      "Fractal Gadgets for Neural Networks: The Complexity of the Narrow Regime",
    type: "Talk",
    presenter: "Olivier Bournez, Johanne Cohen, Laura Cohen and Adrian Wurm",
    speaker: "Olivier Bournez, Johanne Cohen, Laura Cohen and Adrian Wurm",
    authors: "Olivier Bournez, Johanne Cohen, Laura Cohen, Adrian Wurm",
    affiliation: "LIX, France / LISN, France / Brandenburg University, Germany",
    venue: "TBA",
    publishedAt: "FSTTCS '26",
    publicationUrl: "https://www.fsttcs.org.in/2026/",
    abstract:
      ' We study the verification problem for deep narrow ReLU neural networks: given a network NN: [0,1] → ℝ of bounded width computing an iterated piecewise-affine map, does there exist an input x ∈ [0,1] satisfying a prescribed output constraint? Classical hardness results for ReLU verification rely on reductions from 3-Sat with one neuron per Boolean variable, and therefore do not address the narrow regime in which width is fixed to a small constant. At the other end of the scale, a width-1 ReLU network computes a monotone piecewise-affine function with polynomially many pieces, so its verification is solvable in polynomial time; this remains true for iterated width-1 networks under a unary time bound. The precise threshold at which verification becomes intractable had remained open. Our main result is that verification of ReLU neural networks is NP-complete at width 4 for arbitrary inputs in [0,1]. When inputs are restricted to a natural discrete encoding set, NP-completeness already holds at width 3, a baseline building on earlier techniques. Combined with polynomial-time decidability at width 1, this pins down the complexity on the encoding set up to the single open case of width 2; for arbitrary inputs in [0,1], the classification is tight up to widths 2 and 3. The technical core of the paper is a fractal preprocessing gadget of independent interest: a width-2 ReLU subnetwork that, applied to a real input x ∈ [0,1], vanishes precisely when x lies near a finite Cantor-like subset of [0,1]. The gadget effectively reduces verification of a continuous function on [0,1] to verification on a discrete set of 2ⁿ points, without any ad hoc real encoding of discrete data. This "discretisation trick" is the missing ingredient for width-bounded hardness reductions: combined with width-2 digit-extraction and clause-evaluation subnetworks sharing a single two-register state, it yields, together with one register for the fractal error, a width-4 polynomial-time reduction from 3-Sat on all of [0,1]. The same construction transfers a spectrum of further hardness results to the width-3 setting on the encoding set: the universal-zero problem is coNP-complete, counting zeros is #P-complete, a majority variant is PP-complete, and approximating the minimum output within any constant gap inherited from Max-3Sat is NP-hard. The NP-, coNP-, and inapproximability results lift to arbitrary real inputs in [0,1] at width 4; the lifting of counting and majority, and whether the lifting to [0,1] can be achieved at width 3, remain open. We relate the latter to a continuity obstruction for width-3 ReLU gadgets discriminating between valid and invalid digit-4 prefixes. ',
    references: ["TBA"],
  },
  "tb-d3-t2": {
    title:
      "(Implicitly) Characterizing Probabilistic Polynomial Time as Used in Cryptography",
    type: "Talk",
    presenter: "Ugo Dal Lago and Giulia Giusti",
    speaker: "Ugo Dal Lago and Giulia Giusti",
    authors: "Ugo Dal Lago, Giulia Giusti",
    affiliation: "University of Bologna, Italy",
    venue: "TBA",
    publishedAt: "FSTTCS '26",
    publicationUrl: "https://www.fsttcs.org.in/2026/",
    abstract:
      " In this paper, we show how a recently introduced λ-calculus for randomized computation, called λBLL, can accurately capture the notions of first- and second-order polytime computations used in cryptographic definitions and proofs. These results, spelled out in the style of so-called implicit computational complexity, imply that λBLL is sufficiently powerful to express experiments and adversaries as used in cryptography, and that reductions, when formulated within the calculus, are guaranteed to be complexity-preserving. Remarkably, while polynomial-time soundness holds for the full calculus, polynomial-time completeness already follows in presence of a minimal finite set of basic functions. ",
    references: ["TBA"],
  },
  "tb-d3-t3": {
    title: "Localising Stochasticity in Weighted Automata",
    type: "Talk",
    presenter: "Smayan Agarwal and Aalok Thakkar",
    speaker: "Smayan Agarwal and Aalok Thakkar",
    authors: "Smayan Agarwal, Aalok Thakkar",
    affiliation: "Ashoka University",
    venue: "TBA",
    publishedAt: "FSTTCS '26",
    publicationUrl: "https://www.fsttcs.org.in/2026/",
    abstract:
      " Probability distributions over strings can be expressed by locally stochastic weighted automata: state machines in which, at every state, the outgoing and final weights sum to the multiplicative identity of the semiring, and the initial weights do too. This is a syntactic condition that makes sense over any semiring with enough structure, and over ℝ_{≥ 0}. it gives the usual probabilistic automata. We study it in two parts. First, we ask which semiring axioms make local stochasticity preserved by the constructors of stochastic regular expressions (SREs): atoms, weighted choice, concatenation, and a discounted Kleene star. Second, we ask when a given automaton can be rescaled into locally stochastic form. Over the nonnegative reals, we give an effective normalisation for automata of finite mass using Perron-Frobenius theory, a Kleene-Schützenberger theorem for SREs, and a decomposition of every automaton into a growth rate, a scale, and a locally stochastic part. Over the tropical and Viterbi semirings, the analogous normalisations use cycle means and completion costs. In all three cases the rescaling needs division or subtraction, which the semiring axioms do not provide, and we supply it separately for each semiring. ",
    references: ["TBA"],
  },
  "tb-d3-t4": {
    title:
      "Evaluating weighted automata: from the Boolean semiring to finite fields",
    type: "Talk",
    presenter:
      "Dmitry Chistikov, Radosław Piórkowski, Neha Rino and Brink van der Merwe",
    speaker:
      "Dmitry Chistikov, Radosław Piórkowski, Neha Rino and Brink van der Merwe",
    authors:
      "Dmitry Chistikov, Radosław Piórkowski, Neha Rino, Brink van der Merwe",
    affiliation:
      "University of Warwick, UK / Stellenbosch University, South Africa",
    venue: "TBA",
    publishedAt: "FSTTCS '26",
    publicationUrl: "https://www.fsttcs.org.in/2026/",
    abstract:
      " Acceptance is perhaps the most basic problem that one can pose about automata. In this paper, we compare its computational complexity for standard nondeterministic finite automata (NFA) and for symmetric difference automata (XOR automata, or XNFA), which accept a word if and only if the number of accepting runs is odd. Equivalently, NFA and XNFA are weighted automata over the Boolean semiring and over the two-element field, respectively. The Acceptance problem is a special case of evaluating a weighted automaton on an input word. We study the fine-grained complexity of these problems, aiming to optimise the degree of the polynomial in their running-time bounds. It is open whether there exist algorithms for these problems with running time O((|A|⋅|w|)^{1-ε}), for any real ε > 0. Here |A| is the sum of the numbers of states and transitions of automaton A and |w| is the length of the input word w. Under the assumption of polynomial ambiguity, we provide a randomised reduction of NFA acceptance to XNFA acceptance. This reduction opens a new algebraic route to designing faster algorithms for polynomially ambiguous NFA Acceptance, by exploiting the finite-field structure of XNFA. For automata of bounded ambiguity (e.g., unambiguous automata), we show that acceptance for both NFA and XNFA can be decided faster than in the general case. ",
    references: ["TBA"],
  },
};
