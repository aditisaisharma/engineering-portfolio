import { Project, Contribution, SkillEvidence, Achievement } from '../types/portfolio';

export const PERSONAL_INFO = {
  name: "Aditi Sai Sharma",
  title: "Computer Science & AI Student",
  positioning: "Software Engineering | Artificial Intelligence | Building Interactive Systems",
  tagline: "Deconstructing complex architectures into inspectable systems — through modular visualizations, rigorous verification, and deliberate experimentation.",
  institution: "Newton School of Technology, ADYPU, Pune, India",
  academicStatus: "First-year undergraduate student",
  email: "aditisaisharmaofficial@gmail.com",
  emailLink: "mailto:aditisaisharmaofficial@gmail.com",
  githubUsername: "aditisaisharma",
  githubUrl: "https://github.com/aditisaisharma",
  linkedinUsername: "aditisaisharma",
  linkedinUrl: "https://www.linkedin.com/in/aditisaisharma/",
  codeforcesUsername: "aditisaisharma",
  codeforcesUrl: "https://codeforces.com/profile/aditisaisharma",
  cvUrl: "https://drive.google.com/file/d/1seqAZy5RsPrFdZl6zncMulfa8OySHee5/view?usp=drive_link",
  certificationsUrl: "https://drive.google.com/file/d/1Ut6G6LAUu1o7b0Gp4_54WY3eNClkSvAX/view?usp=drive_link",
  courseRepoUrl: "https://github.com/S-AI-Projects/exercism-java",
};

export const ABOUT_TEXT = `I am Aditi Sai Sharma, a first-year undergraduate student in Computer Science & Artificial Intelligence at Newton School of Technology, ADYPU, Pune. My engineering focus lies at the intersection of systems software, interactive visualization, and generative AI architectures. Rather than treating machine learning models or runtime platforms as opaque black boxes, I explore concepts by building inspectable pipelines, conducting rigorous mutation and benchmark testing, and validating algorithmic boundaries. Across both individual open-source initiatives and collaborative hackathons, I aim to build transparent, resilient software systems that empower developers and learners to understand how technology works under the hood.`;

export const SKILLS_EVIDENCE: SkillEvidence[] = [
  // Programming
  {
    skill: "Java (JDK 21)",
    category: "Programming",
    projectDemonstrated: "S&AI exercism-java Open Source",
    projectUrl: "https://github.com/S-AI-Projects/exercism-java",
    concreteImplementation: "Authored isolated reference test runners, JUnit 5 test suites, modulo arithmetic verifications, and circular buffer contract probes.",
    evidenceLink: "https://github.com/S-AI-Projects/exercism-java/pull/71",
    evidenceLabel: "PR #71: Circular Buffer Contract Probe"
  },
  {
    skill: "Python",
    category: "Programming",
    projectDemonstrated: "MorphoLLM: Ethereal LLM Pipeline Explorer",
    projectUrl: "https://github.com/aditisaisharma/llm-pipeline-explorer",
    concreteImplementation: "Implemented educational tokenization logic, tensor dimension tracking, and attention weight mathematical simulations.",
    evidenceLink: "https://github.com/aditisaisharma/llm-pipeline-explorer",
    evidenceLabel: "MorphoLLM Repository"
  },
  {
    skill: "JavaScript / TypeScript",
    category: "Programming",
    projectDemonstrated: "Ochre: LLM Playground & MorphoLLM",
    projectUrl: "https://github.com/aditisaisharma/llm-playground",
    concreteImplementation: "Built asynchronous event loops, ReadableStream SSE chunk parsers, client-side token metric calculators, and type-safe state engines.",
    evidenceLink: "https://llm-playground-eta-red.vercel.app",
    evidenceLabel: "Ochre Live Deployment"
  },

  // AI & LLM Systems
  {
    skill: "Transformer Architecture Concepts",
    category: "AI & LLM Systems",
    projectDemonstrated: "MorphoLLM: Ethereal LLM Pipeline Explorer",
    projectUrl: "https://github.com/aditisaisharma/llm-pipeline-explorer",
    concreteImplementation: "Modeled end-to-end inference flow: Query/Key/Value tensor projections, causal lower-triangular masking, SwiGLU activation, and unembedding.",
    evidenceLink: "https://github.com/aditisaisharma/llm-pipeline-explorer",
    evidenceLabel: "MorphoLLM Pipeline Architecture"
  },
  {
    skill: "Tokenization & Embeddings",
    category: "AI & LLM Systems",
    projectDemonstrated: "MorphoLLM",
    projectUrl: "https://github.com/aditisaisharma/llm-pipeline-explorer",
    concreteImplementation: "Visualized Byte-Pair Encoding subword splitting, token ID mapping, and vector lookup projections into dense embedding spaces.",
    evidenceLink: "https://github.com/aditisaisharma/llm-pipeline-explorer",
    evidenceLabel: "Token Inspection Engine"
  },
  {
    skill: "Positional Encodings (RoPE & Sinusoidal)",
    category: "AI & LLM Systems",
    projectDemonstrated: "MorphoLLM",
    projectUrl: "https://github.com/aditisaisharma/llm-pipeline-explorer",
    concreteImplementation: "Compared 2D rotary position embedding (RoPE) complex plane rotations against absolute sinusoidal frequencies and learned positional tables.",
    evidenceLink: "https://github.com/aditisaisharma/llm-pipeline-explorer",
    evidenceLabel: "RoPE vs Sinusoidal Module"
  },
  {
    skill: "Attention Mechanism & Causal Masking",
    category: "AI & LLM Systems",
    projectDemonstrated: "MorphoLLM",
    projectUrl: "https://github.com/aditisaisharma/llm-pipeline-explorer",
    concreteImplementation: "Interactive Softmax(QK^T / sqrt(d_k)) computation matrix highlighting causal zero-masking for autoregressive token safety.",
    evidenceLink: "https://github.com/aditisaisharma/llm-pipeline-explorer",
    evidenceLabel: "Attention Matrix Inspector"
  },
  {
    skill: "Sampling Strategies (Temp, Top-k, Top-p)",
    category: "AI & LLM Systems",
    projectDemonstrated: "MorphoLLM & Ochre Playground",
    projectUrl: "https://llm-playground-eta-red.vercel.app",
    concreteImplementation: "Mathematical softmax temperature scaling curves and nucleus cumulative probability cutoff threshold sliders.",
    evidenceLink: "https://llm-playground-eta-red.vercel.app",
    evidenceLabel: "Ochre Sampling Parameter Controls"
  },
  {
    skill: "Streaming LLM API Integration",
    category: "AI & LLM Systems",
    projectDemonstrated: "Ochre: LLM Playground",
    projectUrl: "https://github.com/aditisaisharma/llm-playground",
    concreteImplementation: "Integrated Groq Cloud API over HTTP fetch streams, tracking Time to First Token (TTFT) and token-per-second generation throughput.",
    evidenceLink: "https://github.com/aditisaisharma/llm-playground",
    evidenceLabel: "Streaming Token Parser Implementation"
  },

  // Software Engineering & Verification
  {
    skill: "Mutation Testing & Boundary Verification",
    category: "Software Engineering & Verification",
    projectDemonstrated: "S&AI exercism-java R58-T013",
    projectUrl: "https://github.com/S-AI-Projects/exercism-java/pull/64",
    concreteImplementation: "Engineered mutation tests intentionally altering continuation-bit and seven-bit payload boundary masks to ensure test suite rejectivity.",
    evidenceLink: "https://github.com/S-AI-Projects/exercism-java/pull/64",
    evidenceLabel: "PR #64: VLQ Boundary Mutation Suite"
  },
  {
    skill: "Automated Verification & Test Isolation",
    category: "Software Engineering & Verification",
    projectDemonstrated: "S&AI exercism-java R58-T019",
    projectUrl: "https://github.com/S-AI-Projects/exercism-java/pull/70",
    concreteImplementation: "Built isolated reference runner verifying zero-test selection and ensuring the test lifecycle does not touch learner working copies.",
    evidenceLink: "https://github.com/S-AI-Projects/exercism-java/pull/70",
    evidenceLabel: "PR #70: Isolated Reference Runner"
  },
  {
    skill: "Algorithmic Complexity & Benchmarking",
    category: "Software Engineering & Verification",
    projectDemonstrated: "S&AI exercism-java R58-T015",
    projectUrl: "https://github.com/S-AI-Projects/exercism-java/pull/66",
    concreteImplementation: "Conducted reproducible asymptotic scaling benchmarks for Luhn checksum verification across small to megabyte-scale digit strings.",
    evidenceLink: "https://github.com/S-AI-Projects/exercism-java/pull/66",
    evidenceLabel: "PR #66: Luhn Benchmark Suite"
  },
  {
    skill: "Metadata Validation & Path Traversal Security",
    category: "Software Engineering & Verification",
    projectDemonstrated: "S&AI exercism-java R58-T018",
    projectUrl: "https://github.com/S-AI-Projects/exercism-java/pull/69",
    concreteImplementation: "Implemented strict validation against malformed, nonexistent, or directory-traversal metadata path injections.",
    evidenceLink: "https://github.com/S-AI-Projects/exercism-java/pull/69",
    evidenceLabel: "PR #69: Path Validation Guard"
  },
  {
    skill: "Contract Probing & State Invariants",
    category: "Software Engineering & Verification",
    projectDemonstrated: "S&AI exercism-java R58-T020",
    projectUrl: "https://github.com/S-AI-Projects/exercism-java/pull/71",
    concreteImplementation: "Constructed comprehensive automated contract probes asserting ring buffer FIFO order, full-capacity overwrites, and state clear semantics.",
    evidenceLink: "https://github.com/S-AI-Projects/exercism-java/pull/71",
    evidenceLabel: "PR #71: Buffer Contract Verification"
  },

  // Web & Frontend
  {
    skill: "Responsive Frontend Architecture",
    category: "Web & Frontend",
    projectDemonstrated: "Ochre LLM Playground & SDC Web",
    projectUrl: "https://aditi-web.vercel.app",
    concreteImplementation: "Engineered mobile-first responsive layouts, theme tokens, fluid typography, and accessible interaction components.",
    evidenceLink: "https://github.com/aditisaisharma/aditi-web",
    evidenceLabel: "SDC Web Repository"
  },
  {
    skill: "Browser Performance & Streams API",
    category: "Web & Frontend",
    projectDemonstrated: "Ochre: LLM Playground",
    projectUrl: "https://llm-playground-eta-red.vercel.app",
    concreteImplementation: "Employed AbortController cancellation triggers, performance.now() telemetry, and chunked buffer decoding.",
    evidenceLink: "https://github.com/aditisaisharma/llm-playground",
    evidenceLabel: "Ochre Client Stream Handler"
  }
];

export const SAI_CONTRIBUTIONS: Contribution[] = [
  {
    taskId: "R58-T011",
    title: "D&D Character Canonical-Case Decisions",
    technicalProblem: "Discrepancy and ambiguity in canonical test-case handling for D&D Character generation and ability score calculations across exercise specifications.",
    myChanges: "Documented canonical test-case decisions, maintained test metadata, mapped reference behavior, and added an isolated task verification checker.",
    whyItMatters: "Ensures determinism and reproducibility for students across exercise evaluation without unexpected scoring discrepancies.",
    verificationEvidence: "Standalone task verification runner executing isolated test suite against reference implementation.",
    currentPrUrl: "https://github.com/S-AI-Projects/exercism-java/pull/62",
    currentPrNumber: 62,
    earlierPrUrl: "https://github.com/S-AI-Projects/exercism-java/pull/51",
    earlierPrNumber: 51,
    category: "Metadata & Tooling",
    impact: "Standardized canonical test mapping and deterministic score evaluations."
  },
  {
    taskId: "R58-T012",
    title: "OCR Numbers Test Metadata Mapping",
    technicalProblem: "Lack of direct traceability between upstream canonical problem specifications and JUnit test fixtures for 3x4 grid OCR digit parsing.",
    myChanges: "Documented canonical test metadata and its mapping to Java JUnit tests, added reproducibility checks, and isolated reference-test verification.",
    whyItMatters: "Bridges upstream exercise definitions with Java unit tests, preventing specification drift when canonical schemas update.",
    verificationEvidence: "Automated mapping verification confirming each 3x4 grid input case matches upstream canonical specification hash.",
    currentPrUrl: "https://github.com/S-AI-Projects/exercism-java/pull/63",
    currentPrNumber: 63,
    earlierPrUrl: "https://github.com/S-AI-Projects/exercism-java/pull/52",
    earlierPrNumber: 52,
    category: "Metadata & Tooling",
    impact: "Eliminated metadata drift between canonical JSON specs and JUnit fixtures."
  },
  {
    taskId: "R58-T013",
    title: "VLQ Seven-Bit Boundary Verification",
    technicalProblem: "Variable Length Quantity (VLQ) decoders frequently fail on seven-bit continuation boundaries or misinterpret MSB octet flag bits.",
    myChanges: "Explained the seven-bit payload boundary and continuation-bit behavior, used mutation testing, and verified rejection of an incorrect boundary implementation.",
    whyItMatters: "Prevents silent data corruption in variable-byte bitwise serialization algorithms during cross-platform data exchange.",
    verificationEvidence: "Mutation testing suite deliberately mutating continuation bit checks to assert test failure on faulty boundary implementations.",
    currentPrUrl: "https://github.com/S-AI-Projects/exercism-java/pull/64",
    currentPrNumber: 64,
    earlierPrUrl: "https://github.com/S-AI-Projects/exercism-java/pull/53",
    earlierPrNumber: 53,
    category: "Testing & Mutation",
    impact: "Proven fault rejection via mutation testing on 7-bit continuation boundaries."
  },
  {
    taskId: "R58-T014",
    title: "Connect Game Invariants",
    technicalProblem: "Ambiguous hexagonal board coordinates and winning path invariants causing fragile and unverified path-search implementations.",
    myChanges: "Clarified board dimensions and winning-direction invariants, improved reference implementation clarity, and compared behavior using isolated tests.",
    whyItMatters: "Standardizes pathfinding rules (top-to-bottom vs left-to-right) on rhombic hexagonal boards with unambiguous invariant boundaries.",
    verificationEvidence: "Matrix invariant tests asserting edge connectivity across non-square rhombic boards.",
    currentPrUrl: "https://github.com/S-AI-Projects/exercism-java/pull/65",
    currentPrNumber: 65,
    earlierPrUrl: "https://github.com/S-AI-Projects/exercism-java/pull/54",
    earlierPrNumber: 54,
    category: "Contracts & Invariants",
    impact: "Formalized hexagonal board traversal rules and boundary invariants."
  },
  {
    taskId: "R58-T015",
    title: "Luhn Algorithm Complexity and Benchmarking",
    technicalProblem: "Unmeasured performance degradation on string pre-filtering and doubling operations for large credit card / identification payloads.",
    myChanges: "Documented complexity, created reproducible scaling measurements, and recorded benchmark observations across different input sizes.",
    whyItMatters: "Identifies O(N) single-pass versus multi-pass allocation bottlenecks in validation pipelines under real-world input loads.",
    verificationEvidence: "Microbenchmark harness measuring throughput from 10 to 1,000,000 character inputs.",
    currentPrUrl: "https://github.com/S-AI-Projects/exercism-java/pull/66",
    currentPrNumber: 66,
    earlierPrUrl: "https://github.com/S-AI-Projects/exercism-java/pull/55",
    earlierPrNumber: 55,
    category: "Algorithms & Complexity",
    impact: "Empirical latency profile and memory allocation benchmarks for checksum validation."
  },
  {
    taskId: "R58-T016",
    title: "Rotational Cipher Implementation Comparison",
    technicalProblem: "Divergence between character arithmetic ((c - 'a' + shift) % 26) and table-lookup implementations in corner cases (casing, wraparound).",
    myChanges: "Compared character-code arithmetic and alphabet lookup approaches, documented trade-offs, and verified both implementations against exercise cases.",
    whyItMatters: "Demonstrates memory footprint versus compute trade-offs in fundamental cryptographic transformations.",
    verificationEvidence: "Full-alphabet invariant sweeps across all 26 shift permutations verifying zero behavioral divergence.",
    currentPrUrl: "https://github.com/S-AI-Projects/exercism-java/pull/67",
    currentPrNumber: 67,
    earlierPrUrl: "https://github.com/S-AI-Projects/exercism-java/pull/56",
    earlierPrNumber: 56,
    category: "Algorithms & Complexity",
    impact: "Rigorous trade-off matrix between algorithmic shifts and memory lookups."
  },
  {
    taskId: "R58-T017",
    title: "Raindrops and Java Modulo",
    technicalProblem: "Misconceptions regarding Java's % operator semantics on negative numbers and integer division precision in factor checks.",
    myChanges: "Explained Java modulo semantics and divisibility checks, contrasted remainder-based logic with incorrect integer-division logic, and added executable verification.",
    whyItMatters: "Clarifies arithmetic precision rules essential for sound numerical programming in Java.",
    verificationEvidence: "Executable test battery asserting factor-check equivalence between remainder testing and exact arithmetic.",
    currentPrUrl: "https://github.com/S-AI-Projects/exercism-java/pull/68",
    currentPrNumber: 68,
    earlierPrUrl: "https://github.com/S-AI-Projects/exercism-java/pull/57",
    earlierPrNumber: 57,
    category: "Algorithms & Complexity",
    impact: "Clarified operator semantics preventing subtle arithmetic defects."
  },
  {
    taskId: "R58-T018",
    title: "Largest Series Product Metadata Path Validation",
    technicalProblem: "Metadata loading routines accepted arbitrary unchecked file paths, creating vulnerability to path traversal or missing resource crashes.",
    myChanges: "Validated configured metadata paths, rejected missing or invalid paths, addressed unsafe/path-traversal cases, and added verification.",
    whyItMatters: "Hardens test harnesses against directory traversal attacks and dangling file descriptors.",
    verificationEvidence: "Path traversal test vectors confirming fail-fast rejection of unauthorized path escapes.",
    currentPrUrl: "https://github.com/S-AI-Projects/exercism-java/pull/69",
    currentPrNumber: 69,
    earlierPrUrl: "https://github.com/S-AI-Projects/exercism-java/pull/58",
    earlierPrNumber: 58,
    category: "Metadata & Tooling",
    impact: "Hardened harness filesystem operations against invalid path traversals."
  },
  {
    taskId: "R58-T019",
    title: "Run Length Encoding Isolated Reference Runner",
    technicalProblem: "Running reference verification accidentally touched or modified student starter templates in the local working tree.",
    myChanges: "Created an isolated reference runner, verified deliberate failures and zero-test selection, and ensured the test process does not modify learner starter files.",
    whyItMatters: "Maintains pristine sandbox boundaries so students never encounter dirty Git states or accidental code modifications.",
    verificationEvidence: "Pre/post git checksum check verifying zero side-effects on learner directory trees.",
    currentPrUrl: "https://github.com/S-AI-Projects/exercism-java/pull/70",
    currentPrNumber: 70,
    earlierPrUrl: "https://github.com/S-AI-Projects/exercism-java/pull/59",
    earlierPrNumber: 59,
    category: "Testing & Mutation",
    impact: "Guaranteed student sandbox purity via non-destructive test isolation."
  },
  {
    taskId: "R58-T020",
    title: "Circular Buffer Behavior and Contracts",
    technicalProblem: "Under-specified edge cases in overwrite operations when buffer capacity is reached vs empty state clear invocations.",
    myChanges: "Documented overwrite and clear behavior, created a Java contract probe, and verified buffer behavior with automated checks.",
    whyItMatters: "Enforces deterministic FIFO ring buffer semantics under overflow and reset conditions in concurrent/data-streaming environments.",
    verificationEvidence: "Automated contract probe checking sequence integrity across multiple overwrite and wrap-around cycles.",
    currentPrUrl: "https://github.com/S-AI-Projects/exercism-java/pull/71",
    currentPrNumber: 71,
    earlierPrUrl: "https://github.com/S-AI-Projects/exercism-java/pull/60",
    earlierPrNumber: 60,
    category: "Contracts & Invariants",
    impact: "Exhaustive behavioral contract validation for circular FIFO ring buffers."
  }
];

export const FLAGSHIP_PROJECTS: Project[] = [
  {
    id: "morphollm",
    title: "MorphoLLM: Ethereal LLM Pipeline Explorer",
    tagline: "Interactive educational visualization of transformer inference mechanics from tokenization to autoregressive sampling.",
    classification: "Individually owned public repository",
    isFlagship: true,
    badge: "Flagship 01 • Individual Project",
    evidenceType: "Open-source GitHub Repository",
    problem: "Transformer inference is difficult to comprehend when presented solely through dense mathematical equations (Softmax(QK^T / sqrt(d_k))) or static textbook diagrams, obscuring what actually occurs as tokens propagate through high-dimensional vector spaces.",
    motivation: "To demystify modern LLM architectures by building an ethereal, interactive digital laboratory where students and developers can inspect each discrete computational stage in real time.",
    solution: "An interactive educational visualization that decomposes the entire transformer inference pipeline into inspectable, modular visual stages — allowing users to modify inputs, examine tensor shapes, trace attention weights, and simulate autoregressive generation.",
    architecture: [
      "Input & BPE Tokenizer: Subword decomposition, vocabulary ID lookup, and token color mapping.",
      "Embedding & Positional Encoding: Embedding matrix lookup combined with Sinusoidal, Learned Absolute, or Rotary Position Embedding (RoPE) rotations.",
      "Multi-Head Causal Self-Attention: Splitting hidden states into Query, Key, and Value vectors, computing scaled dot-product attention scores, and enforcing strict causal triangular masking.",
      "Feed-Forward & Non-Linearity: Dimension expansion (hidden_dim -> 4 * hidden_dim) with SwiGLU gated activations and GELU/ReLU comparative pathways.",
      "Residual Stream & Normalization: Add & Norm bypass routing using RMSNorm and LayerNorm stability comparisons.",
      "Unembedding & Sampling: Projection back to vocabulary logits, temperature curve modulation, Top-k and Top-p nucleus filtering, and autoregressive next-token selection."
    ],
    features: [
      "Byte Pair Encoding (BPE) interactive token breakdown",
      "Dynamic token ID and embedding vector inspector",
      "Rotary Position Embedding (RoPE) 2D vector rotation visualization",
      "Sinusoidal frequency curves vs Learned absolute positional encodings",
      "Interactive multi-head causal attention heatmap with causal masking",
      "SwiGLU, GELU, and ReLU activation curve comparisons",
      "RMSNorm vs LayerNorm numerical stabilization comparisons",
      "Residual stream path routing with skip-connection inspection",
      "Logit unembedding with dynamic temperature, Top-k, and Top-p sampling",
      "Autoregressive next-token step-by-step loop simulation"
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Canvas / SVG Rendering", "Mathematical Modeling"],
    individualContribution: "Conceived, architected, and engineered the entire interactive pipeline visualization independently. Authored mathematical formulations for attention projection, RoPE rotation, and sampling distributions.",
    limitations: "Explicit Scope Boundary: MorphoLLM is an interactive educational simulation designed for intuitive visual comprehension. It does not train neural networks or run heavy multi-billion-parameter weights locally; instead, it provides exact mathematical fidelity of inference stages on educational tensor dimensions.",
    githubUrl: "https://github.com/aditisaisharma/llm-pipeline-explorer"
  },
  {
    id: "ochre",
    title: "Ochre: LLM Playground",
    tagline: "High-performance browser-based AI playground featuring real-time token streaming, telemetry, and prompt-quality heuristics.",
    classification: "Individually owned public repository",
    isFlagship: true,
    badge: "Flagship 02 • Individual Project",
    evidenceType: "Open-source GitHub Repository & Live Deployment",
    problem: "Developers frequently lack a clean, lightweight, zero-backend environment to benchmark prompt variations, evaluate token latency, and test parameter sensitivities (temperature, top-p, stop sequences) across diverse open-weights models.",
    motivation: "To provide an instantaneous, browser-native engineering console that connects directly to ultra-fast inference APIs without requiring developers to configure backend proxies or surrender their API keys to a third-party server.",
    solution: "A responsive, client-side AI playground integrating directly with the Groq Cloud API over HTTP fetch streams, offering real-time token generation streaming, Time-to-First-Token (TTFT) metrics, prompt heuristics, and granular parameter tuning.",
    architecture: [
      "Client-Direct Architecture: Direct browser-to-API communication using client-provided Groq API keys with zero intermediate backend server storage.",
      "ReadableStream Parser: Asynchronous chunk reader decoding Server-Sent Events (SSE) data buffers into smooth progressive text rendering.",
      "Lifecycle & Cancellation Controller: AbortController bindings mapped to UI controls and Escape key bindings to immediately terminate upstream inference.",
      "Telemetry Engine: High-resolution performance.now() timestamps tracking TTFT, total generation time, tokens per second, and character/word statistics.",
      "Prompt Heuristic Analyzer: Client-side heuristics evaluating prompt clarity, role framing, and token budget estimation before dispatch."
    ],
    features: [
      "Ultra-low latency streaming token generation via Groq Cloud API",
      "Dynamic model discovery & selection across leading open architectures",
      "Granular controls: Temperature, Top-p, Max Completion Tokens, System Prompts, Stop Sequences",
      "Comprehensive telemetry: Time to First Token (TTFT), tokens/sec, total duration",
      "Prompt-quality heuristic score and live token estimation",
      "Instant generation cancellation via AbortController",
      "Keyboard shortcuts for power-user speed (Command/Ctrl + Enter)",
      "Transparent client-side security model"
    ],
    technologies: ["React", "Vite", "TypeScript", "Tailwind CSS", "Groq Cloud API", "Streams API", "Web Performance API"],
    individualContribution: "Designed and built the full client application as an individual developer. Implemented the streaming chunk decoder, telemetry calculations, parameter management, and responsive celestial UI.",
    limitations: "Security & Architectural Disclosure: The application operates completely client-side. The user's Groq API key is held exclusively in browser runtime state and sent directly to Groq over HTTPS. There is deliberately no backend server to persist or log keys, requiring users to supply their own key.",
    githubUrl: "https://github.com/aditisaisharma/llm-playground",
    liveUrl: "https://llm-playground-eta-red.vercel.app"
  }
];

export const SECONDARY_PROJECTS: Project[] = [
  {
    id: "flamelens",
    title: "FlameLens",
    tagline: "Real-time wildfire monitoring and thermal anomaly tracking using NASA Earth satellite data.",
    classification: "Team hackathon project (NASA Space Apps Challenge)",
    isFlagship: false,
    badge: "NASA Space Apps Challenge",
    evidenceType: "Live Website, Team Repo & Presentation",
    problem: "Wildfire detection often suffers from fragmented reporting and delayed situational awareness, hindering rapid evacuation and resource deployment.",
    motivation: "Leveraging NASA satellite observation streams to detect active thermal anomalies and provide intuitive visual maps for emergency responders.",
    solution: "A web platform that ingests NASA Earth observation data to map fire hotspots, display intensity indices, and visualize wildfire spread risk.",
    architecture: [
      "Satellite Ingestion Interface: Consumes NASA FIRMS thermal anomaly coordinates.",
      "Interactive Geospatial Map: Renders wildfire vectors, fire radiative power (FRP), and confidence tiers.",
      "Frontend Dashboard: Clean situational awareness cards and region filtering."
    ],
    features: [
      "Interactive thermal hotspot map visualization",
      "Fire Radiative Power (FRP) and confidence metrics",
      "Geographical risk filtering and coordinate search",
      "Responsive emergency briefing layout"
    ],
    technologies: ["React", "JavaScript", "Leaflet / Mapbox", "NASA Earth Observation APIs", "Tailwind CSS"],
    individualContribution: "Served as a core frontend and visualization developer in the hackathon team. Built interactive map components, API response ingestion handlers, and responsive layout interfaces.",
    limitations: "Developed during a time-constrained 48-hour hackathon. Relies on public satellite update cycles rather than millisecond real-time sensor streams.",
    liveUrl: "https://flame-lens.vercel.app",
    githubUrl: "https://github.com/amimishra990-cpu/FlameLens",
    presentationUrl: "https://canva.link/52qgp7d50px2amo"
  },
  {
    id: "anvaya",
    title: "ANVAYA",
    tagline: "AI-assisted urban cadastral intelligence and land parcel boundary alignment.",
    classification: "Team project (Smart India Hackathon)",
    isFlagship: false,
    badge: "Smart India Hackathon",
    evidenceType: "GitHub Repository & Presentation",
    problem: "Outdated, paper-based, or distorted municipal cadastral records create intense land dispute backlogs and hinder modern urban planning.",
    motivation: "To conceptualize a high-precision digital cadastral intelligence system that aligns legacy survey maps with modern satellite imagery using computer vision.",
    solution: "An automated urban cadastral intelligence concept that analyzes land parcel maps, detects geometric parcel boundaries, and highlights overlap discrepancies.",
    architecture: [
      "Cadastral Map Digitalization: OCR and vector line extraction from legacy survey sheets.",
      "Geo-spatial Alignment Layer: Affine transformation matching ground control points with satellite imagery.",
      "Discrepancy Inspector UI: Highlighting boundary overlaps and cadastral anomalies."
    ],
    features: [
      "Automated cadastral sheet vectorization concept",
      "Satellite-to-survey overlay alignment",
      "Parcel boundary anomaly detection",
      "Urban municipal planning interface concept"
    ],
    technologies: ["Python", "Computer Vision Concepts", "React", "GIS Concepts", "Tailwind CSS"],
    individualContribution: "Contributed to UI design, technical presentation storytelling, user workflow structuring, and cadastral discrepancy visualization within the team.",
    limitations: "Conceptual hackathon architecture developed for Smart India Hackathon; municipal database integration remains a concept proposal.",
    githubUrl: "https://github.com/AbhimanRajCoder/ANVAYA",
    presentationUrl: "https://canva.link/stp4ekbm2qkwp47"
  },
  {
    id: "hinter-land",
    title: "Hinter-Land",
    tagline: "Interactive digital exploration platform built during the coNSTruct Hackathon.",
    classification: "Hackathon project (coNSTruct Hackathon)",
    isFlagship: false,
    badge: "coNSTruct Hackathon",
    evidenceType: "Live Web Application",
    problem: "Connecting travelers and researchers to lesser-known ecological and cultural heritage destinations often suffers from uninspired, static directory sites.",
    motivation: "To build a vibrant, immersive digital journey that surfaces hidden terrains, local ecological narratives, and experiential geography.",
    solution: "A dynamic web application featuring curated trails, regional highlights, and fluid visual storytelling.",
    architecture: [
      "Client-Side Journey Router: Seamless transitions between terrain narratives.",
      "Card Showcase: Visual exploration cards with responsive asset rendering.",
      "Curated Data Layer: Structured metadata of unexplored heritage locations."
    ],
    features: [
      "Immersive hero journey storytelling",
      "Curated geographic discovery sections",
      "Fast client-side navigation",
      "Mobile-optimized travel discovery cards"
    ],
    technologies: ["React", "HTML5", "CSS3 / Modern CSS", "Vercel"],
    individualContribution: "Built client-side views, navigation transitions, and visual layout systems during the hackathon.",
    limitations: "Curated dataset built specifically for hackathon judging.",
    liveUrl: "https://hinter-land.vercel.app"
  },
  {
    id: "sdc-web",
    title: "Student Developers Club Website",
    tagline: "Central community hub and event portal for campus developer events and hackathons.",
    classification: "Student Developers Club hackathon project",
    isFlagship: false,
    badge: "SDC Hackathon",
    evidenceType: "GitHub Repository & Live Deployment",
    problem: "Student developer initiatives required a unified, polished digital headquarters to announce workshops, showcase member projects, and publish hackathon timelines.",
    motivation: "To provide a modern, high-energy digital identity for the Student Developers Club that encourages peer collaboration and event registrations.",
    solution: "A responsive web portal delivering event schedules, club initiatives, speaker highlights, and direct registration channels.",
    architecture: [
      "Modular Event Sections: Dynamic schedules, speaker showcases, and FAQ accordions.",
      "Design System: Modern dark aesthetic with campus tech branding.",
      "Responsive Layout: Fluid grid adapts seamlessly across desktop, tablet, and mobile screens."
    ],
    features: [
      "Dynamic campus hackathon schedule and announcement boards",
      "Interactive team and club initiative showcases",
      "Smooth scroll transitions and responsive drawer navigation",
      "Community project gallery"
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Vercel"],
    individualContribution: "Authored and maintained the web portal as lead contributor; implemented responsive navigation, design aesthetics, and production Vercel deployment.",
    limitations: "Static front-end architecture designed for club events without an external database backend.",
    githubUrl: "https://github.com/aditisaisharma/aditi-web",
    liveUrl: "https://aditi-web.vercel.app"
  }
];

export const EDUCATION_DATA = [
  {
    institution: "Newton School of Technology, ADYPU, Pune, India",
    credential: "First-Year Undergraduate Student",
    specialization: "Computer Science & Artificial Intelligence",
    period: "Current",
    highlights: [
      "Focusing on foundational software engineering, algorithms, AI systems, and interactive tools",
      "Active participant in collegiate hackathons (NASA Space Apps, SIH, coNSTruct, SDC)",
      "Core open-source contributor to S&AI exercism-java curriculum repository"
    ]
  },
  {
    institution: "Delhi Public School, Hardwar",
    credential: "Senior Secondary Education (Class 12)",
    specialization: "Physics, Chemistry, Mathematics (PCM)",
    score: "89.6% in PCM",
    highlights: [
      "Rigorous foundation in mathematics, analytical problem solving, and sciences",
      "Elected House Captain; led house to March-Past and Sports Championships"
    ]
  },
  {
    institution: "Delhi Public School, Hardwar",
    credential: "Secondary Education (Class 10)",
    score: "96.2% | School Rank 2",
    highlights: [
      "Academic Excellence distinction with 2nd rank across the graduating school cohort",
      "Active participant in Science Projects, English Olympiads, and Model United Nations (MUNs)"
    ]
  }
];

export const FEATURED_ACHIEVEMENT: Achievement = {
  title: "Klyth Money Champion 2026",
  roleOrRank: "2ND PLACE WINNER (Rank 2)",
  organization: "Klyth in association with Newton School of Technology & Startup Ecosystem",
  scoreOrMetric: "Score: 94 / 100 | 300+ Students",
  details: "Competed in an intensive, time-limited real-life financial decision-making competition comprising 10 on-the-spot scenario-based dilemmas evaluating saving, investing, risk tolerance, and spending. All options were valid decisions; the competition algorithm evaluated participants' systemic decision-making patterns. Scored 94/100, placing in the highest tier 'Investor' classification (85–100 range) and earning 2nd Place overall among 300+ collegiate competitors.",
  category: "Competition",
  evidenceUrl: "https://drive.google.com/file/d/1Ut6G6LAUu1o7b0Gp4_54WY3eNClkSvAX/view?usp=drive_link"
};

export const OTHER_ACHIEVEMENTS: Achievement[] = [
  {
    title: "Class 10 Academic Distinction",
    roleOrRank: "School Rank 2 (96.2%)",
    organization: "Delhi Public School, Hardwar",
    details: "Achieved 2nd rank across the entire academic batch with a 96.2% aggregate score.",
    category: "Academic"
  },
  {
    title: "Class 12 PCM Academic Performance",
    roleOrRank: "89.6% in PCM",
    organization: "Delhi Public School, Hardwar",
    details: "Demonstrated strong quantitative competence in Physics, Chemistry, and Mathematics.",
    category: "Academic"
  },
  {
    title: "House Captain Leadership",
    roleOrRank: "House Captain",
    organization: "Delhi Public School, Hardwar",
    details: "Elected House Captain. Spearheaded student contingent to House Sports Championship and March-Past Championship victories.",
    category: "Leadership"
  },
  {
    title: "Olympiad & Literary Distinctions",
    roleOrRank: "Honors & Distinctions",
    organization: "School & Inter-School Competitions",
    details: "Recognized across English Olympiads, Mathematics Olympiads, Model United Nations (MUNs), Debates, Speeches, and Anchoring events.",
    category: "Academic"
  }
];
