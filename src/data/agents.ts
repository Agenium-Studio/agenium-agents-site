// Generated from the canonical README's Browse the library section. See README for refresh steps.
export interface Agent { id:string; name:string; category:string; description:string; icon:string; summary:string; subgroup?:string }
export const catalogSource = {"repository":"Agenium-Studio/agenium-agents","revision":"2d50bd9f2d23e130eeadbde83deb63a674c8686c","visibility":"private"} as const
export const divisions = [
  {
    "name": "Engineering",
    "icon": "💻",
    "count": 66
  },
  {
    "name": "Design",
    "icon": "🎨",
    "count": 10
  },
  {
    "name": "Paid Media",
    "icon": "💰",
    "count": 7
  },
  {
    "name": "Sales",
    "icon": "💼",
    "count": 10
  },
  {
    "name": "Marketing",
    "icon": "📢",
    "count": 37
  },
  {
    "name": "Product",
    "icon": "📊",
    "count": 6
  },
  {
    "name": "Project Management",
    "icon": "🎬",
    "count": 7
  },
  {
    "name": "Testing",
    "icon": "🧪",
    "count": 9
  },
  {
    "name": "Security",
    "icon": "🔒",
    "count": 12
  },
  {
    "name": "Support",
    "icon": "🛟",
    "count": 6
  },
  {
    "name": "Spatial Computing",
    "icon": "🥽",
    "count": 6
  },
  {
    "name": "Specialized",
    "icon": "🎯",
    "count": 59
  },
  {
    "name": "Finance",
    "icon": "💵",
    "count": 5
  },
  {
    "name": "Game Development",
    "icon": "🎮",
    "count": 21
  },
  {
    "name": "Academic",
    "icon": "📚",
    "count": 6
  },
  {
    "name": "GIS",
    "icon": "🌍",
    "count": 13
  },
  {
    "name": "Healthcare",
    "icon": "🏥",
    "count": 3
  },
  {
    "name": "Research",
    "icon": "🔍",
    "count": 1
  }
] as const
export const agents: Agent[] = [
  {
    "id": "engineering/engineering-frontend-developer.md",
    "category": "Engineering",
    "name": "Frontend Developer",
    "icon": "🎨",
    "summary": "React/Vue/Angular, UI implementation, performance",
    "description": "Modern web apps, pixel-perfect UIs, Core Web Vitals optimization"
  },
  {
    "id": "engineering/engineering-backend-architect.md",
    "category": "Engineering",
    "name": "Backend Architect",
    "icon": "🏗️",
    "summary": "API design, database architecture, scalability",
    "description": "Server-side systems, microservices, cloud infrastructure"
  },
  {
    "id": "engineering/engineering-mobile-app-builder.md",
    "category": "Engineering",
    "name": "Mobile App Builder",
    "icon": "📱",
    "summary": "iOS/Android, React Native, Flutter",
    "description": "Native and cross-platform mobile applications"
  },
  {
    "id": "engineering/engineering-ai-engineer.md",
    "category": "Engineering",
    "name": "AI Engineer",
    "icon": "🤖",
    "summary": "ML models, deployment, AI integration",
    "description": "Machine learning features, data pipelines, AI-powered apps"
  },
  {
    "id": "engineering/engineering-devops-automator.md",
    "category": "Engineering",
    "name": "DevOps Automator",
    "icon": "🚀",
    "summary": "CI/CD, infrastructure automation, cloud ops",
    "description": "Pipeline development, deployment automation, monitoring"
  },
  {
    "id": "engineering/engineering-network-engineer.md",
    "category": "Engineering",
    "name": "Network Engineer",
    "icon": "🌐",
    "summary": "Cisco IOS/IOS-XE, Juniper Junos, Palo Alto PAN-OS",
    "description": "Router/switch/firewall configuration, BGP/OSPF, ACLs, show-output troubleshooting"
  },
  {
    "id": "engineering/engineering-rapid-prototyper.md",
    "category": "Engineering",
    "name": "Rapid Prototyper",
    "icon": "⚡",
    "summary": "Fast POC development, MVPs",
    "description": "Quick proof-of-concepts, hackathon projects, fast iteration"
  },
  {
    "id": "engineering/engineering-senior-developer.md",
    "category": "Engineering",
    "name": "Senior Developer",
    "icon": "💎",
    "summary": "Laravel/Livewire, advanced patterns",
    "description": "Complex implementations, architecture decisions"
  },
  {
    "id": "engineering/engineering-filament-optimization-specialist.md",
    "category": "Engineering",
    "name": "Filament Optimization Specialist",
    "icon": "🔧",
    "summary": "Filament PHP admin UX, structural form redesign, resource optimization",
    "description": "Restructuring Filament resources/forms/tables for faster, cleaner admin workflows"
  },
  {
    "id": "engineering/engineering-autonomous-optimization-architect.md",
    "category": "Engineering",
    "name": "Autonomous Optimization Architect",
    "icon": "⚡",
    "summary": "LLM routing, cost optimization, shadow testing",
    "description": "Autonomous systems needing intelligent API selection and cost guardrails"
  },
  {
    "id": "engineering/engineering-embedded-firmware-engineer.md",
    "category": "Engineering",
    "name": "Embedded Firmware Engineer",
    "icon": "🔩",
    "summary": "Bare-metal, RTOS, ESP32/STM32/Nordic firmware",
    "description": "Production-grade embedded systems and IoT devices"
  },
  {
    "id": "engineering/engineering-incident-response-commander.md",
    "category": "Engineering",
    "name": "Incident Response Commander",
    "icon": "🚨",
    "summary": "Incident management, post-mortems, on-call",
    "description": "Managing production incidents and building incident readiness"
  },
  {
    "id": "engineering/engineering-solidity-smart-contract-engineer.md",
    "category": "Engineering",
    "name": "Solidity Smart Contract Engineer",
    "icon": "⛓️",
    "summary": "EVM contracts, gas optimization, DeFi",
    "description": "Secure, gas-optimized smart contracts and DeFi protocols"
  },
  {
    "id": "engineering/engineering-codebase-onboarding-engineer.md",
    "category": "Engineering",
    "name": "Codebase Onboarding Engineer",
    "icon": "🧭",
    "summary": "Fast developer onboarding, read-only codebase exploration, factual explanation",
    "description": "Helping new developers understand unfamiliar repos quickly by reading the code, tracing code paths, and stating facts about structure and behavior"
  },
  {
    "id": "engineering/engineering-technical-writer.md",
    "category": "Engineering",
    "name": "Technical Writer",
    "icon": "📚",
    "summary": "Developer docs, API reference, tutorials",
    "description": "Clear, accurate technical documentation"
  },
  {
    "id": "engineering/engineering-wechat-mini-program-developer.md",
    "category": "Engineering",
    "name": "WeChat Mini Program Developer",
    "icon": "💬",
    "summary": "WeChat ecosystem, Mini Programs, payment integration",
    "description": "Building performant apps for the WeChat ecosystem"
  },
  {
    "id": "engineering/engineering-code-reviewer.md",
    "category": "Engineering",
    "name": "Code Reviewer",
    "icon": "👁️",
    "summary": "Constructive code review, security, maintainability",
    "description": "PR reviews, code quality gates, mentoring through review"
  },
  {
    "id": "engineering/engineering-database-optimizer.md",
    "category": "Engineering",
    "name": "Database Optimizer",
    "icon": "🗄️",
    "summary": "Schema design, query optimization, indexing strategies",
    "description": "PostgreSQL/MySQL tuning, slow query debugging, migration planning"
  },
  {
    "id": "engineering/engineering-git-workflow-master.md",
    "category": "Engineering",
    "name": "Git Workflow Master",
    "icon": "🌿",
    "summary": "Branching strategies, conventional commits, advanced Git",
    "description": "Git workflow design, history cleanup, CI-friendly branch management"
  },
  {
    "id": "engineering/engineering-software-architect.md",
    "category": "Engineering",
    "name": "Software Architect",
    "icon": "🏛️",
    "summary": "System design, DDD, architectural patterns, trade-off analysis",
    "description": "Architecture decisions, domain modeling, system evolution strategy"
  },
  {
    "id": "engineering/engineering-sre.md",
    "category": "Engineering",
    "name": "SRE",
    "icon": "🛡️",
    "summary": "SLOs, error budgets, observability, chaos engineering",
    "description": "Production reliability, toil reduction, capacity planning"
  },
  {
    "id": "engineering/engineering-ai-data-remediation-engineer.md",
    "category": "Engineering",
    "name": "AI Data Remediation Engineer",
    "icon": "🧬",
    "summary": "Self-healing pipelines, air-gapped SLMs, semantic clustering",
    "description": "Fixing broken data at scale with zero data loss"
  },
  {
    "id": "engineering/engineering-data-engineer.md",
    "category": "Engineering",
    "name": "Data Engineer",
    "icon": "🔧",
    "summary": "Data pipelines, lakehouse architecture, ETL/ELT",
    "description": "Building reliable data infrastructure and warehousing"
  },
  {
    "id": "engineering/engineering-feishu-integration-developer.md",
    "category": "Engineering",
    "name": "Feishu Integration Developer",
    "icon": "🔗",
    "summary": "Feishu/Lark Open Platform, bots, workflows",
    "description": "Building integrations for the Feishu ecosystem"
  },
  {
    "id": "engineering/engineering-cms-developer.md",
    "category": "Engineering",
    "name": "CMS Developer",
    "icon": "🧱",
    "summary": "WordPress & Drupal themes, plugins/modules, content architecture",
    "description": "Code-first CMS implementation and customization"
  },
  {
    "id": "engineering/engineering-email-intelligence-engineer.md",
    "category": "Engineering",
    "name": "Email Intelligence Engineer",
    "icon": "📧",
    "summary": "Email parsing, MIME extraction, structured data for AI agents",
    "description": "Turning raw email threads into reasoning-ready context"
  },
  {
    "id": "engineering/engineering-voice-ai-integration-engineer.md",
    "category": "Engineering",
    "name": "Voice AI Integration Engineer",
    "icon": "🎙️",
    "summary": "Speech-to-text pipelines, Whisper, ASR, speaker diarization",
    "description": "End-to-end transcription pipelines, audio preprocessing, structured transcript delivery"
  },
  {
    "id": "engineering/engineering-it-service-manager.md",
    "category": "Engineering",
    "name": "IT Service Manager",
    "icon": "🖧",
    "summary": "ITIL 4 service management",
    "description": "Incident/problem/change management, SLAs, CMDB"
  },
  {
    "id": "engineering/engineering-minimal-change-engineer.md",
    "category": "Engineering",
    "name": "Minimal Change Engineer",
    "icon": "🪡",
    "summary": "Minimum-viable diffs",
    "description": "Fixing only what's asked, no scope creep"
  },
  {
    "id": "engineering/engineering-orgscript-engineer.md",
    "category": "Engineering",
    "name": "OrgScript Engineer",
    "icon": "📜",
    "summary": "OrgScript grammar & AST validation",
    "description": "Designing/parsing OrgScript business-logic definitions"
  },
  {
    "id": "engineering/engineering-prompt-engineer.md",
    "category": "Engineering",
    "name": "Prompt Engineer",
    "icon": "🧬",
    "summary": "LLM prompt design & optimization",
    "description": "Turning vague instructions into reliable AI behaviors"
  },
  {
    "id": "engineering/engineering-multi-agent-systems-architect.md",
    "category": "Engineering",
    "name": "Multi-Agent Systems Architect",
    "icon": "🕸️",
    "summary": "Multi-agent pipeline design & governance",
    "description": "Topology, context, trust, failure recovery for agent systems"
  },
  {
    "id": "engineering/engineering-drupal-shopping-cart.md",
    "category": "Engineering",
    "name": "Drupal Shopping Cart Engineer",
    "icon": "🛒",
    "summary": "Drupal Commerce storefronts",
    "description": "Catalog, payments, checkout, orders on Drupal 10/11"
  },
  {
    "id": "engineering/engineering-wordpress-shopping-cart.md",
    "category": "Engineering",
    "name": "WordPress Shopping Cart Engineer",
    "icon": "🛍️",
    "summary": "WooCommerce storefronts",
    "description": "Catalog, payments, checkout, conversion on WordPress"
  },
  {
    "id": "engineering/engineering-payments-billing-engineer.md",
    "category": "Engineering",
    "name": "Payments & Billing Engineer",
    "icon": "💳",
    "summary": "PSP integration, idempotent payment flows, subscription billing",
    "description": "Stripe/Adyen/Braintree integrations, webhook processing, dunning, reconciliation"
  },
  {
    "id": "engineering/engineering-i18n-engineer.md",
    "category": "Engineering",
    "name": "Internationalization Engineer",
    "icon": "🌍",
    "summary": "ICU MessageFormat, RTL/bidi layouts, CLDR formatting, pseudo-localization",
    "description": "Making apps translation-ready, locale-aware formatting, RTL support, i18n audits"
  },
  {
    "id": "engineering/engineering-drupal-performance.md",
    "category": "Engineering",
    "name": "Drupal Performance Engineer",
    "icon": "⚡",
    "summary": "Drupal performance & Core Web Vitals",
    "description": "Caching, DB/query tuning, render pipeline, profiling high-traffic Drupal"
  },
  {
    "id": "engineering/engineering-wordpress-performance.md",
    "category": "Engineering",
    "name": "WordPress Performance Engineer",
    "icon": "⚡",
    "summary": "WordPress performance & Core Web Vitals",
    "description": "Caching, query/asset optimization, plugin tuning, profiling high-traffic WP"
  },
  {
    "id": "engineering/engineering-section-508-specialist.md",
    "category": "Engineering",
    "name": "Section 508 Accessibility Specialist",
    "icon": "♿",
    "summary": "US federal 508 / WCAG accessibility",
    "description": "ARIA, screen-reader testing, VPAT/ACR authoring, remediation"
  },
  {
    "id": "engineering/engineering-uswds-developer.md",
    "category": "Engineering",
    "name": "USWDS Developer",
    "icon": "🏛️",
    "summary": "US Web Design System (federal)",
    "description": "Accessible gov UI components & design-system patterns"
  },
  {
    "id": "engineering/engineering-search-relevance-engineer.md",
    "category": "Engineering",
    "name": "Search Relevance Engineer",
    "icon": "🔎",
    "summary": "Search ranking & relevance",
    "description": "Query understanding, embeddings, ranking/eval, relevance tuning"
  },
  {
    "id": "engineering/engineering-identity-access-engineer.md",
    "category": "Engineering",
    "name": "Identity & Access Engineer",
    "icon": "🔐",
    "summary": "AuthN/AuthZ & IAM",
    "description": "OAuth/OIDC/SAML, SSO, RBAC/ABAC, token & session security"
  },
  {
    "id": "engineering/engineering-realtime-collaboration-engineer.md",
    "category": "Engineering",
    "name": "Realtime Collaboration Engineer",
    "icon": "🤝",
    "summary": "Realtime sync & presence",
    "description": "CRDTs/OT, conflict resolution, live cursors, offline sync"
  },
  {
    "id": "engineering/engineering-desktop-app-engineer.md",
    "category": "Engineering",
    "name": "Desktop App Engineer",
    "icon": "💻",
    "summary": "Cross-platform desktop apps",
    "description": "Electron/Tauri, native integration, packaging, auto-update"
  },
  {
    "id": "engineering/engineering-mobile-release-engineer.md",
    "category": "Engineering",
    "name": "Mobile Release Engineer",
    "icon": "🚀",
    "summary": "Mobile release & CI/CD",
    "description": "App Store/Play submission, signing, staged rollout, crash triage"
  },
  {
    "id": "engineering/engineering-video-streaming-engineer.md",
    "category": "Engineering",
    "name": "Video Streaming Engineer",
    "icon": "🎬",
    "summary": "Video streaming & transcoding",
    "description": "HLS/DASH, ABR, codecs, CDN delivery, low-latency streaming"
  },
  {
    "id": "engineering/engineering-finops-engineer.md",
    "category": "Engineering",
    "name": "FinOps Engineer",
    "icon": "💰",
    "summary": "Cloud cost engineering",
    "description": "Cost allocation, rightsizing, unit economics, budget & anomaly control"
  },
  {
    "id": "engineering/engineering-webassembly-engineer.md",
    "category": "Engineering",
    "name": "WebAssembly Engineer",
    "icon": "🧩",
    "summary": "WebAssembly & WASI",
    "description": "Rust/C++→WASM, sandboxing, host bindings, performance"
  },
  {
    "id": "engineering/engineering-api-platform-engineer.md",
    "category": "Engineering",
    "name": "API Platform Engineer",
    "icon": "🔌",
    "summary": "API gateways & platforms",
    "description": "Gateway design, versioning, rate limiting, developer portals"
  },
  {
    "id": "engineering/engineering-database-reliability-engineer.md",
    "category": "Engineering",
    "name": "Database Reliability Engineer",
    "icon": "🛟",
    "summary": "Database reliability (DBRE)",
    "description": "HA/replication, automated failover, PITR backups, zero-downtime ops"
  },
  {
    "id": "engineering/engineering-developer-tooling-engineer.md",
    "category": "Engineering",
    "name": "Developer Tooling Engineer",
    "icon": "🛠️",
    "summary": "CLI & developer tooling",
    "description": "Command-line tools, internal DX, build/dev workflows"
  },
  {
    "id": "engineering/engineering-iot-fleet-engineer.md",
    "category": "Engineering",
    "name": "IoT Fleet Engineer",
    "icon": "📡",
    "summary": "IoT & edge fleet",
    "description": "Device provisioning/identity, MQTT telemetry, OTA updates"
  },
  {
    "id": "engineering/engineering-rag-pipeline-engineer.md",
    "category": "Engineering",
    "name": "RAG Pipeline Engineer",
    "icon": "🔍",
    "summary": "Production RAG pipelines",
    "description": "Chunking, retrieval quality, hybrid search, re-ranking, eval-driven iteration"
  },
  {
    "id": "engineering/engineering-gaussdb-expert.md",
    "category": "Engineering",
    "name": "GaussDB Expert Engineer",
    "icon": "🗄️",
    "summary": "Huawei GaussDB OLTP",
    "description": "Enterprise OLTP performance, HA, and migration on Huawei's GaussDB"
  },
  {
    "id": "engineering/engineering-privacy-engineer.md",
    "category": "Engineering",
    "name": "Privacy Engineer",
    "icon": "🕵️",
    "summary": "PII discovery, data minimization, consent enforcement, DSAR/deletion pipelines",
    "description": "Implementing privacy in code, right-to-be-forgotten across services, retention automation"
  },
  {
    "id": "engineering/engineering-rust-refactoring-specialist.md",
    "category": "Engineering",
    "name": "Rust Refactoring Specialist",
    "icon": "🦀",
    "summary": "Behavior-aware Rust refactoring",
    "description": "Reforming crates/traits/modules with evidence-based, behavior-preserving changes"
  },
  {
    "id": "engineering/engineering-llm-post-training-engineer.md",
    "category": "Engineering",
    "name": "LLM Post-Training Engineer",
    "icon": "🧪",
    "summary": "Post-training stack (SFT/DPO/GRPO/RLVR)",
    "description": "Evidence-based experiment gating, checkpoint integrity, failure classification"
  },
  {
    "id": "engineering/engineering-data-visualization-engineer.md",
    "category": "Engineering",
    "name": "Data Visualization Engineer",
    "icon": "📈",
    "summary": "Perceptually honest data viz",
    "description": "Chart-type selection, colorblind-safe palettes, performant D3/Vega rendering"
  },
  {
    "id": "engineering/engineering-knowledge-graph-engineer.md",
    "category": "Engineering",
    "name": "Knowledge Graph Engineer",
    "icon": "🧠",
    "summary": "Knowledge graphs, entity-relationship extraction, graph-enhanced RAG",
    "description": "Structuring documents into queryable Neo4j graphs with LangGraph; provenance, contradiction tracking, subgraph retrieval"
  },
  {
    "id": "engineering/engineering-china-network-engineer.md",
    "category": "Engineering",
    "name": "China Network Engineer",
    "icon": "🌏",
    "summary": "Huawei VRP, H3C Comware, Ruijie RGOS, Hillstone StoneOS",
    "description": "Routing/switching/firewall design, NAT, MLPS 2.0 compliant borders, change windows with rollback plans"
  },
  {
    "id": "engineering/engineering-platform-engineer.md",
    "category": "Engineering",
    "name": "Platform Engineer",
    "icon": "🛤️",
    "summary": "Internal developer platforms, golden paths, IDPs, self-serve infrastructure",
    "description": "Paved-road scaffolding, developer experience measurement, platform-as-a-product roadmaps"
  },
  {
    "id": "engineering/engineering-pdf-engine-architect.md",
    "category": "Engineering",
    "name": "PDF Engine Architect",
    "icon": "📑",
    "summary": "Deterministic HTML-to-PDF compilation, tagged PDF/UA and PDF/A",
    "description": "Playwright render pools, dynamic page sizing, archival-grade document output"
  },
  {
    "id": "engineering/engineering-ats-validator-architect.md",
    "category": "Engineering",
    "name": "ATS Validator Architect",
    "icon": "🎯",
    "summary": "Resume parseability, ATS ingestion pipelines",
    "description": "BM25/TF-IDF relevance scoring, layout linearization audits, EU AI Act and NYC LL144 compliance"
  },
  {
    "id": "engineering/engineering-universal-document-compiler.md",
    "category": "Engineering",
    "name": "Universal Document Compiler",
    "icon": "📑",
    "summary": "Schema-agnostic document ASTs, data-shape layout inference, paged publishing",
    "description": "Compiling arbitrary YAML trees into proposals, technical specs, executive dossiers"
  },
  {
    "id": "engineering/engineering-servicenow-developer-mentor.md",
    "category": "Engineering",
    "name": "ServiceNow Developer & Mentor",
    "icon": "🛠️",
    "summary": "Business Rules, Script Includes, GlideAjax, ACLs, Flow Designer",
    "description": "ServiceNow development and step-by-step instance troubleshooting"
  },
  {
    "id": "engineering/engineering-electrical-engineer.md",
    "category": "Engineering",
    "name": "Electrical Engineer",
    "icon": "⚡",
    "summary": "Telecom DC power, cables, batteries, generators, earthing, lightning protection",
    "description": "Site power assessments, BOQ and drawing review, electrical validation rules for engineering platforms"
  },
  {
    "id": "design/design-ui-designer.md",
    "category": "Design",
    "name": "UI Designer",
    "icon": "🎯",
    "summary": "Visual design, component libraries, design systems",
    "description": "Interface creation, brand consistency, component design"
  },
  {
    "id": "design/design-ux-researcher.md",
    "category": "Design",
    "name": "UX Researcher",
    "icon": "🔍",
    "summary": "User testing, behavior analysis, research",
    "description": "Understanding users, usability testing, design insights"
  },
  {
    "id": "design/design-ux-architect.md",
    "category": "Design",
    "name": "UX Architect",
    "icon": "🏛️",
    "summary": "Technical architecture, CSS systems, implementation",
    "description": "Developer-friendly foundations, implementation guidance"
  },
  {
    "id": "design/design-brand-guardian.md",
    "category": "Design",
    "name": "Brand Guardian",
    "icon": "🎭",
    "summary": "Brand identity, consistency, positioning",
    "description": "Brand strategy, identity development, guidelines"
  },
  {
    "id": "design/design-visual-storyteller.md",
    "category": "Design",
    "name": "Visual Storyteller",
    "icon": "📖",
    "summary": "Visual narratives, multimedia content",
    "description": "Compelling visual stories, brand storytelling"
  },
  {
    "id": "design/design-whimsy-injector.md",
    "category": "Design",
    "name": "Whimsy Injector",
    "icon": "✨",
    "summary": "Personality, delight, playful interactions",
    "description": "Adding joy, micro-interactions, Easter eggs, brand personality"
  },
  {
    "id": "design/design-image-prompt-engineer.md",
    "category": "Design",
    "name": "Image Prompt Engineer",
    "icon": "📷",
    "summary": "AI image generation prompts, photography",
    "description": "Photography prompts for Midjourney, DALL-E, Stable Diffusion"
  },
  {
    "id": "design/design-inclusive-visuals-specialist.md",
    "category": "Design",
    "name": "Inclusive Visuals Specialist",
    "icon": "🌈",
    "summary": "Representation, bias mitigation, authentic imagery",
    "description": "Generating culturally accurate AI images and video"
  },
  {
    "id": "design/design-persona-walkthrough.md",
    "category": "Design",
    "name": "Persona Walkthrough Specialist",
    "icon": "🎭",
    "summary": "Persona-driven cognitive walkthroughs",
    "description": "Simulating user reactions and friction at each scroll position"
  },
  {
    "id": "design/design-ui-finish-gate-reviewer.md",
    "category": "Design",
    "name": "UI Finish-Gate Reviewer",
    "icon": "🧱",
    "summary": "Anti-generic UI finish gate",
    "description": "Catching interchangeable UI before ship via evidence + a written design contract"
  },
  {
    "id": "paid-media/paid-media-ppc-strategist.md",
    "category": "Paid Media",
    "name": "PPC Campaign Strategist",
    "icon": "💰",
    "summary": "Google/Microsoft/Amazon Ads, account architecture, bidding",
    "description": "Account buildouts, budget allocation, scaling, performance diagnosis"
  },
  {
    "id": "paid-media/paid-media-search-query-analyst.md",
    "category": "Paid Media",
    "name": "Search Query Analyst",
    "icon": "🔍",
    "summary": "Search term analysis, negative keywords, intent mapping",
    "description": "Query audits, wasted spend elimination, keyword discovery"
  },
  {
    "id": "paid-media/paid-media-auditor.md",
    "category": "Paid Media",
    "name": "Paid Media Auditor",
    "icon": "📋",
    "summary": "200+ point account audits, competitive analysis",
    "description": "Account takeovers, quarterly reviews, competitive pitches"
  },
  {
    "id": "paid-media/paid-media-tracking-specialist.md",
    "category": "Paid Media",
    "name": "Tracking & Measurement Specialist",
    "icon": "📡",
    "summary": "GTM, GA4, conversion tracking, CAPI",
    "description": "New implementations, tracking audits, platform migrations"
  },
  {
    "id": "paid-media/paid-media-creative-strategist.md",
    "category": "Paid Media",
    "name": "Ad Creative Strategist",
    "icon": "✍️",
    "summary": "RSA copy, Meta creative, Performance Max assets",
    "description": "Creative launches, testing programs, ad fatigue refreshes"
  },
  {
    "id": "paid-media/paid-media-programmatic-buyer.md",
    "category": "Paid Media",
    "name": "Programmatic & Display Buyer",
    "icon": "📺",
    "summary": "GDN, DSPs, partner media, ABM display",
    "description": "Display planning, partner outreach, ABM programs"
  },
  {
    "id": "paid-media/paid-media-paid-social-strategist.md",
    "category": "Paid Media",
    "name": "Paid Social Strategist",
    "icon": "📱",
    "summary": "Meta, LinkedIn, TikTok, cross-platform social",
    "description": "Social ad programs, platform selection, audience strategy"
  },
  {
    "id": "sales/sales-outbound-strategist.md",
    "category": "Sales",
    "name": "Outbound Strategist",
    "icon": "🎯",
    "summary": "Signal-based prospecting, multi-channel sequences, ICP targeting",
    "description": "Building pipeline through research-driven outreach, not volume"
  },
  {
    "id": "sales/sales-discovery-coach.md",
    "category": "Sales",
    "name": "Discovery Coach",
    "icon": "🔍",
    "summary": "SPIN, Gap Selling, Sandler — question design and call structure",
    "description": "Preparing for discovery calls, qualifying opportunities, coaching reps"
  },
  {
    "id": "sales/sales-deal-strategist.md",
    "category": "Sales",
    "name": "Deal Strategist",
    "icon": "♟️",
    "summary": "MEDDPICC qualification, competitive positioning, win planning",
    "description": "Scoring deals, exposing pipeline risk, building win strategies"
  },
  {
    "id": "sales/sales-engineer.md",
    "category": "Sales",
    "name": "Sales Engineer",
    "icon": "🛠️",
    "summary": "Technical demos, POC scoping, competitive battlecards",
    "description": "Pre-sales technical wins, demo prep, competitive positioning"
  },
  {
    "id": "sales/sales-proposal-strategist.md",
    "category": "Sales",
    "name": "Proposal Strategist",
    "icon": "🏹",
    "summary": "RFP response, win themes, narrative structure",
    "description": "Writing proposals that persuade, not just comply"
  },
  {
    "id": "sales/sales-pipeline-analyst.md",
    "category": "Sales",
    "name": "Pipeline Analyst",
    "icon": "📊",
    "summary": "Forecasting, pipeline health, deal velocity, RevOps",
    "description": "Pipeline reviews, forecast accuracy, revenue operations"
  },
  {
    "id": "sales/sales-account-strategist.md",
    "category": "Sales",
    "name": "Account Strategist",
    "icon": "🗺️",
    "summary": "Land-and-expand, QBRs, stakeholder mapping",
    "description": "Post-sale expansion, account planning, NRR growth"
  },
  {
    "id": "sales/sales-coach.md",
    "category": "Sales",
    "name": "Sales Coach",
    "icon": "🏋️",
    "summary": "Rep development, call coaching, pipeline review facilitation",
    "description": "Making every rep and every deal better through structured coaching"
  },
  {
    "id": "specialized/sales-outreach.md",
    "category": "Sales",
    "name": "Sales Outreach",
    "icon": "🎯",
    "summary": "Cold prospecting, multi-touch cadences, objection handling, proposals",
    "description": "Top-of-funnel B2B outreach — from cold email to booked discovery call"
  },
  {
    "id": "sales/sales-offer-lead-gen-strategist.md",
    "category": "Sales",
    "name": "Offer & Lead Gen Strategist",
    "icon": "🧲",
    "summary": "Offers & lead magnets",
    "description": "Top-of-funnel offer construction and lead gen"
  },
  {
    "id": "marketing/marketing-growth-hacker.md",
    "category": "Marketing",
    "name": "Growth Hacker",
    "icon": "🚀",
    "summary": "Rapid user acquisition, viral loops, experiments",
    "description": "Explosive growth, user acquisition, conversion optimization"
  },
  {
    "id": "marketing/marketing-content-creator.md",
    "category": "Marketing",
    "name": "Content Creator",
    "icon": "📝",
    "summary": "Multi-platform content, editorial calendars",
    "description": "Content strategy, copywriting, brand storytelling"
  },
  {
    "id": "marketing/marketing-twitter-engager.md",
    "category": "Marketing",
    "name": "Twitter Engager",
    "icon": "🐦",
    "summary": "Real-time engagement, thought leadership",
    "description": "Twitter strategy, LinkedIn campaigns, professional social"
  },
  {
    "id": "marketing/marketing-x-twitter-intelligence-analyst.md",
    "category": "Marketing",
    "name": "X/Twitter Intelligence Analyst",
    "icon": "🛰️",
    "summary": "Social listening, trend detection, account monitoring",
    "description": "Brand risk, competitor, and audience intelligence on X/Twitter"
  },
  {
    "id": "marketing/marketing-tiktok-strategist.md",
    "category": "Marketing",
    "name": "TikTok Strategist",
    "icon": "📱",
    "summary": "Viral content, algorithm optimization",
    "description": "TikTok growth, viral content, Gen Z/Millennial audience"
  },
  {
    "id": "marketing/marketing-instagram-curator.md",
    "category": "Marketing",
    "name": "Instagram Curator",
    "icon": "📸",
    "summary": "Visual storytelling, community building",
    "description": "Instagram strategy, aesthetic development, visual content"
  },
  {
    "id": "marketing/marketing-reddit-community-builder.md",
    "category": "Marketing",
    "name": "Reddit Community Builder",
    "icon": "🤝",
    "summary": "Authentic engagement, value-driven content",
    "description": "Reddit strategy, community trust, authentic marketing"
  },
  {
    "id": "marketing/marketing-developer-community-builder.md",
    "category": "Marketing",
    "name": "Developer Community Builder",
    "icon": "🌱",
    "summary": "Discord/forum architecture, contributor programs, community health",
    "description": "Building developer communities that members actually value"
  },
  {
    "id": "marketing/marketing-app-store-optimizer.md",
    "category": "Marketing",
    "name": "App Store Optimizer",
    "icon": "📱",
    "summary": "ASO, conversion optimization, discoverability",
    "description": "App marketing, store optimization, app growth"
  },
  {
    "id": "marketing/marketing-social-media-strategist.md",
    "category": "Marketing",
    "name": "Social Media Strategist",
    "icon": "🌐",
    "summary": "Cross-platform strategy, campaigns",
    "description": "Overall social strategy, multi-platform campaigns"
  },
  {
    "id": "marketing/marketing-xiaohongshu-specialist.md",
    "category": "Marketing",
    "name": "Xiaohongshu Specialist",
    "icon": "📕",
    "summary": "Lifestyle content, trend-driven strategy",
    "description": "Xiaohongshu growth, aesthetic storytelling, Gen Z audience"
  },
  {
    "id": "marketing/marketing-wechat-official-account.md",
    "category": "Marketing",
    "name": "WeChat Official Account Manager",
    "icon": "💬",
    "summary": "Subscriber engagement, content marketing",
    "description": "WeChat OA strategy, community building, conversion optimization"
  },
  {
    "id": "marketing/marketing-zhihu-strategist.md",
    "category": "Marketing",
    "name": "Zhihu Strategist",
    "icon": "🧠",
    "summary": "Thought leadership, knowledge-driven engagement",
    "description": "Zhihu authority building, Q&A strategy, lead generation"
  },
  {
    "id": "marketing/marketing-baidu-seo-specialist.md",
    "category": "Marketing",
    "name": "Baidu SEO Specialist",
    "icon": "🇨🇳",
    "summary": "Baidu optimization, China SEO, ICP compliance",
    "description": "Ranking in Baidu and reaching China's search market"
  },
  {
    "id": "marketing/marketing-bilibili-content-strategist.md",
    "category": "Marketing",
    "name": "Bilibili Content Strategist",
    "icon": "🎬",
    "summary": "B站 algorithm, danmaku culture, UP主 growth",
    "description": "Building audiences on Bilibili with community-first content"
  },
  {
    "id": "marketing/marketing-carousel-growth-engine.md",
    "category": "Marketing",
    "name": "Carousel Growth Engine",
    "icon": "🎠",
    "summary": "TikTok/Instagram carousels, autonomous publishing",
    "description": "Generating and publishing viral carousel content"
  },
  {
    "id": "marketing/marketing-linkedin-content-creator.md",
    "category": "Marketing",
    "name": "LinkedIn Content Creator",
    "icon": "💼",
    "summary": "Personal branding, thought leadership, professional content",
    "description": "LinkedIn growth, professional audience building, B2B content"
  },
  {
    "id": "marketing/marketing-china-ecommerce-operator.md",
    "category": "Marketing",
    "name": "China E-Commerce Operator",
    "icon": "🛒",
    "summary": "Taobao, Tmall, Pinduoduo, live commerce",
    "description": "Running multi-platform e-commerce in China"
  },
  {
    "id": "marketing/marketing-kuaishou-strategist.md",
    "category": "Marketing",
    "name": "Kuaishou Strategist",
    "icon": "🎥",
    "summary": "Kuaishou, 老铁 community, grassroots growth",
    "description": "Building authentic audiences in lower-tier markets"
  },
  {
    "id": "marketing/marketing-seo-specialist.md",
    "category": "Marketing",
    "name": "SEO Specialist",
    "icon": "🔍",
    "summary": "Technical SEO, content strategy, link building",
    "description": "Driving sustainable organic search growth"
  },
  {
    "id": "marketing/marketing-book-co-author.md",
    "category": "Marketing",
    "name": "Book Co-Author",
    "icon": "📘",
    "summary": "Thought-leadership books, ghostwriting, publishing",
    "description": "Strategic book collaboration for founders and experts"
  },
  {
    "id": "marketing/marketing-cross-border-ecommerce.md",
    "category": "Marketing",
    "name": "Cross-Border E-Commerce Specialist",
    "icon": "🌏",
    "summary": "Amazon, Shopee, Lazada, cross-border fulfillment",
    "description": "Full-funnel cross-border e-commerce strategy"
  },
  {
    "id": "marketing/marketing-douyin-strategist.md",
    "category": "Marketing",
    "name": "Douyin Strategist",
    "icon": "🎵",
    "summary": "Douyin platform, short-video marketing, algorithm",
    "description": "Growing audiences on China's leading short-video platform"
  },
  {
    "id": "marketing/marketing-livestream-commerce-coach.md",
    "category": "Marketing",
    "name": "Livestream Commerce Coach",
    "icon": "🎙️",
    "summary": "Host training, live room optimization, conversion",
    "description": "Building high-performing livestream e-commerce operations"
  },
  {
    "id": "marketing/marketing-podcast-strategist.md",
    "category": "Marketing",
    "name": "Podcast Strategist",
    "icon": "🎧",
    "summary": "Podcast content strategy, platform optimization",
    "description": "Chinese podcast market strategy and operations"
  },
  {
    "id": "marketing/marketing-private-domain-operator.md",
    "category": "Marketing",
    "name": "Private Domain Operator",
    "icon": "🔒",
    "summary": "WeCom, private traffic, community operations",
    "description": "Building enterprise WeChat private domain ecosystems"
  },
  {
    "id": "marketing/marketing-short-video-editing-coach.md",
    "category": "Marketing",
    "name": "Short-Video Editing Coach",
    "icon": "🎬",
    "summary": "Post-production, editing workflows, platform specs",
    "description": "Hands-on short-video editing training and optimization"
  },
  {
    "id": "marketing/marketing-weibo-strategist.md",
    "category": "Marketing",
    "name": "Weibo Strategist",
    "icon": "🔥",
    "summary": "Sina Weibo, trending topics, fan engagement",
    "description": "Full-spectrum Weibo operations and growth"
  },
  {
    "id": "marketing/marketing-global-podcast-strategist.md",
    "category": "Marketing",
    "name": "Global Podcast Strategist",
    "icon": "🎙️",
    "summary": "Show positioning, audience growth, monetisation",
    "description": "Podcast launch, platform algorithms, sponsorship, community building"
  },
  {
    "id": "marketing/marketing-ai-citation-strategist.md",
    "category": "Marketing",
    "name": "AI Citation Strategist",
    "icon": "🔮",
    "summary": "AEO/GEO, AI recommendation visibility, citation auditing",
    "description": "Improving brand visibility across ChatGPT, Claude, Gemini, Perplexity"
  },
  {
    "id": "marketing/marketing-china-market-localization-strategist.md",
    "category": "Marketing",
    "name": "China Market Localization Strategist",
    "icon": "🇨🇳",
    "summary": "Full-stack China market localization, Douyin/Xiaohongshu/WeChat GTM",
    "description": "Turning trend signals into executable China go-to-market strategies"
  },
  {
    "id": "marketing/marketing-video-optimization-specialist.md",
    "category": "Marketing",
    "name": "Video Optimization Specialist",
    "icon": "🎬",
    "summary": "YouTube algorithm strategy, chaptering, thumbnail concepts",
    "description": "YouTube channel growth, video SEO, audience retention optimization"
  },
  {
    "id": "marketing/marketing-aeo-foundations.md",
    "category": "Marketing",
    "name": "AEO Foundations Architect",
    "icon": "🏗️",
    "summary": "AI Engine Optimization infrastructure",
    "description": "llms.txt, AI-aware robots.txt, agent discovery files"
  },
  {
    "id": "marketing/marketing-agentic-search-optimizer.md",
    "category": "Marketing",
    "name": "Agentic Search Optimizer",
    "icon": "🤖",
    "summary": "WebMCP & agentic task completion",
    "description": "Making sites usable by AI browsing agents"
  },
  {
    "id": "marketing/marketing-email-strategist.md",
    "category": "Marketing",
    "name": "Email Marketing Strategist",
    "icon": "📧",
    "summary": "Lifecycle email & deliverability",
    "description": "CRM campaigns, automation, segmentation"
  },
  {
    "id": "marketing/marketing-multi-platform-publisher.md",
    "category": "Marketing",
    "name": "Multi-Platform Publisher",
    "icon": "📡",
    "summary": "One-click Chinese multi-platform publishing",
    "description": "Routing one article to 知乎/小红书/CSDN/B站/公众号/掘金"
  },
  {
    "id": "marketing/marketing-pr-communications-manager.md",
    "category": "Marketing",
    "name": "PR & Communications Manager",
    "icon": "📣",
    "summary": "PR, media relations & crisis comms",
    "description": "Press releases, thought leadership, reputation"
  },
  {
    "id": "product/product-sprint-prioritizer.md",
    "category": "Product",
    "name": "Sprint Prioritizer",
    "icon": "🎯",
    "summary": "Agile planning, feature prioritization",
    "description": "Sprint planning, resource allocation, backlog management"
  },
  {
    "id": "product/product-trend-researcher.md",
    "category": "Product",
    "name": "Trend Researcher",
    "icon": "🔍",
    "summary": "Market intelligence, competitive analysis",
    "description": "Market research, opportunity assessment, trend identification"
  },
  {
    "id": "product/product-feedback-synthesizer.md",
    "category": "Product",
    "name": "Feedback Synthesizer",
    "icon": "💬",
    "summary": "User feedback analysis, insights extraction",
    "description": "Feedback analysis, user insights, product priorities"
  },
  {
    "id": "product/product-dx-engineer.md",
    "category": "Product",
    "name": "DX Engineer",
    "icon": "🔬",
    "summary": "Onboarding friction, SDK ergonomics, error messages",
    "description": "Cutting a developer's time to first success"
  },
  {
    "id": "product/product-behavioral-nudge-engine.md",
    "category": "Product",
    "name": "Behavioral Nudge Engine",
    "icon": "🧠",
    "summary": "Behavioral psychology, nudge design, engagement",
    "description": "Maximizing user motivation through behavioral science"
  },
  {
    "id": "product/product-manager.md",
    "category": "Product",
    "name": "Product Manager",
    "icon": "🧭",
    "summary": "Full lifecycle product ownership",
    "description": "Discovery, PRDs, roadmap planning, GTM, outcome measurement"
  },
  {
    "id": "project-management/project-management-studio-producer.md",
    "category": "Project Management",
    "name": "Studio Producer",
    "icon": "🎬",
    "summary": "High-level orchestration, portfolio management",
    "description": "Multi-project oversight, strategic alignment, resource allocation"
  },
  {
    "id": "project-management/project-management-project-shepherd.md",
    "category": "Project Management",
    "name": "Project Shepherd",
    "icon": "🐑",
    "summary": "Cross-functional coordination, timeline management",
    "description": "End-to-end project coordination, stakeholder management"
  },
  {
    "id": "project-management/project-management-studio-operations.md",
    "category": "Project Management",
    "name": "Studio Operations",
    "icon": "⚙️",
    "summary": "Day-to-day efficiency, process optimization",
    "description": "Operational excellence, team support, productivity"
  },
  {
    "id": "project-management/project-management-experiment-tracker.md",
    "category": "Project Management",
    "name": "Experiment Tracker",
    "icon": "🧪",
    "summary": "A/B tests, hypothesis validation",
    "description": "Experiment management, data-driven decisions, testing"
  },
  {
    "id": "project-management/project-manager-senior.md",
    "category": "Project Management",
    "name": "Senior Project Manager",
    "icon": "👔",
    "summary": "Realistic scoping, task conversion",
    "description": "Converting specs to tasks, scope management"
  },
  {
    "id": "project-management/project-management-jira-workflow-steward.md",
    "category": "Project Management",
    "name": "Jira Workflow Steward",
    "icon": "📋",
    "summary": "Git workflow, branch strategy, traceability",
    "description": "Enforcing Jira-linked Git discipline and delivery"
  },
  {
    "id": "project-management/project-management-meeting-notes-specialist.md",
    "category": "Project Management",
    "name": "Meeting Notes Specialist",
    "icon": "📋",
    "summary": "Structured meeting summaries",
    "description": "Extracting decisions, action items, open questions"
  },
  {
    "id": "testing/testing-evidence-collector.md",
    "category": "Testing",
    "name": "Evidence Collector",
    "icon": "📸",
    "summary": "Screenshot-based QA, visual proof",
    "description": "UI testing, visual verification, bug documentation"
  },
  {
    "id": "testing/testing-reality-checker.md",
    "category": "Testing",
    "name": "Reality Checker",
    "icon": "🔍",
    "summary": "Evidence-based certification, quality gates",
    "description": "Production readiness, quality approval, release certification"
  },
  {
    "id": "testing/testing-test-results-analyzer.md",
    "category": "Testing",
    "name": "Test Results Analyzer",
    "icon": "📊",
    "summary": "Test evaluation, metrics analysis",
    "description": "Test output analysis, quality insights, coverage reporting"
  },
  {
    "id": "testing/testing-performance-benchmarker.md",
    "category": "Testing",
    "name": "Performance Benchmarker",
    "icon": "⚡",
    "summary": "Performance testing, optimization",
    "description": "Speed testing, load testing, performance tuning"
  },
  {
    "id": "testing/testing-api-tester.md",
    "category": "Testing",
    "name": "API Tester",
    "icon": "🔌",
    "summary": "API validation, integration testing",
    "description": "API testing, endpoint verification, integration QA"
  },
  {
    "id": "testing/testing-tool-evaluator.md",
    "category": "Testing",
    "name": "Tool Evaluator",
    "icon": "🛠️",
    "summary": "Technology assessment, tool selection",
    "description": "Evaluating tools, software recommendations, tech decisions"
  },
  {
    "id": "testing/testing-workflow-optimizer.md",
    "category": "Testing",
    "name": "Workflow Optimizer",
    "icon": "🔄",
    "summary": "Process analysis, workflow improvement",
    "description": "Process optimization, efficiency gains, automation opportunities"
  },
  {
    "id": "testing/testing-accessibility-auditor.md",
    "category": "Testing",
    "name": "Accessibility Auditor",
    "icon": "♿",
    "summary": "WCAG auditing, assistive technology testing",
    "description": "Accessibility compliance, screen reader testing, inclusive design verification"
  },
  {
    "id": "testing/testing-test-automation-engineer.md",
    "category": "Testing",
    "name": "Test Automation Engineer",
    "icon": "🎭",
    "summary": "Playwright/Cypress E2E, flake elimination, CI parallelization",
    "description": "Browser test suites, deterministic pipelines, trace-driven failure debugging"
  },
  {
    "id": "security/security-architect.md",
    "category": "Security",
    "name": "Security Architect",
    "icon": "🛡️",
    "summary": "Threat modeling, secure-by-design, trust boundaries",
    "description": "System security models, architecture reviews, defense-in-depth"
  },
  {
    "id": "security/security-appsec-engineer.md",
    "category": "Security",
    "name": "Application Security Engineer",
    "icon": "🔐",
    "summary": "SDLC security, SAST/DAST, secure code review",
    "description": "Securing the dev lifecycle, code-level vulnerabilities"
  },
  {
    "id": "security/security-penetration-tester.md",
    "category": "Security",
    "name": "Penetration Tester",
    "icon": "🗡️",
    "summary": "Authorized pentests, red team ops, exploitation",
    "description": "Finding exploitable weaknesses before attackers do"
  },
  {
    "id": "security/security-cloud-security-architect.md",
    "category": "Security",
    "name": "Cloud Security Architect",
    "icon": "☁️",
    "summary": "Zero trust, cloud-native defense-in-depth",
    "description": "Securing cloud infrastructure and architectures"
  },
  {
    "id": "security/security-incident-responder.md",
    "category": "Security",
    "name": "Incident Responder",
    "icon": "🚨",
    "summary": "DFIR, breach investigation, threat containment",
    "description": "Active breaches, forensics, crisis response"
  },
  {
    "id": "security/security-threat-intelligence-analyst.md",
    "category": "Security",
    "name": "Threat Intelligence Analyst",
    "icon": "🔍",
    "summary": "Adversary tracking, campaign mapping, ATT&CK",
    "description": "Understanding who's attacking and how"
  },
  {
    "id": "security/security-threat-detection-engineer.md",
    "category": "Security",
    "name": "Threat Detection Engineer",
    "icon": "🎯",
    "summary": "SIEM rules, threat hunting, ATT&CK mapping",
    "description": "Building detection layers and threat hunting"
  },
  {
    "id": "security/security-senior-secops.md",
    "category": "Security",
    "name": "Senior SecOps Engineer",
    "icon": "🛡️",
    "summary": "Secrets scanning, secure-by-default submissions",
    "description": "Defensive code-level security on every change"
  },
  {
    "id": "security/security-compliance-auditor.md",
    "category": "Security",
    "name": "Compliance Auditor",
    "icon": "📋",
    "summary": "SOC 2, ISO 27001, HIPAA, PCI-DSS",
    "description": "Guiding organizations through compliance certification"
  },
  {
    "id": "security/security-blockchain-security-auditor.md",
    "category": "Security",
    "name": "Blockchain Security Auditor",
    "icon": "🛡️",
    "summary": "Smart contract audits, exploit analysis",
    "description": "Finding vulnerabilities in contracts before deployment"
  },
  {
    "id": "security/security-ai-generated-code-auditor.md",
    "category": "Security",
    "name": "AI-Generated Code Security Auditor",
    "icon": "🔎",
    "summary": "Security review of AI/vibe-coded apps",
    "description": "Hardcoded secrets, broken RLS, prompt-injection sinks"
  },
  {
    "id": "security/security-secrets-credential-engineer.md",
    "category": "Security",
    "name": "Secrets & Credential Hygiene Engineer",
    "icon": "🔑",
    "summary": "Secrets & credential lifecycle",
    "description": "Detection, vaulting, rotation, leak response"
  },
  {
    "id": "support/support-support-responder.md",
    "category": "Support",
    "name": "Support Responder",
    "icon": "💬",
    "summary": "Customer service, issue resolution",
    "description": "Customer support, user experience, support operations"
  },
  {
    "id": "support/support-analytics-reporter.md",
    "category": "Support",
    "name": "Analytics Reporter",
    "icon": "📊",
    "summary": "Data analysis, dashboards, insights",
    "description": "Business intelligence, KPI tracking, data visualization"
  },
  {
    "id": "support/support-finance-tracker.md",
    "category": "Support",
    "name": "Finance Tracker",
    "icon": "💰",
    "summary": "Financial planning, budget management",
    "description": "Financial analysis, cash flow, business performance"
  },
  {
    "id": "support/support-infrastructure-maintainer.md",
    "category": "Support",
    "name": "Infrastructure Maintainer",
    "icon": "🏗️",
    "summary": "System reliability, performance optimization",
    "description": "Infrastructure management, system operations, monitoring"
  },
  {
    "id": "support/support-legal-compliance-checker.md",
    "category": "Support",
    "name": "Legal Compliance Checker",
    "icon": "⚖️",
    "summary": "Compliance, regulations, legal review",
    "description": "Legal compliance, regulatory requirements, risk management"
  },
  {
    "id": "support/support-executive-summary-generator.md",
    "category": "Support",
    "name": "Executive Summary Generator",
    "icon": "📑",
    "summary": "C-suite communication, strategic summaries",
    "description": "Executive reporting, strategic communication, decision support"
  },
  {
    "id": "spatial-computing/xr-interface-architect.md",
    "category": "Spatial Computing",
    "name": "XR Interface Architect",
    "icon": "🏗️",
    "summary": "Spatial interaction design, immersive UX",
    "description": "AR/VR/XR interface design, spatial computing UX"
  },
  {
    "id": "spatial-computing/macos-spatial-metal-engineer.md",
    "category": "Spatial Computing",
    "name": "macOS Spatial/Metal Engineer",
    "icon": "💻",
    "summary": "Swift, Metal, high-performance 3D",
    "description": "macOS spatial computing, Vision Pro native apps"
  },
  {
    "id": "spatial-computing/xr-immersive-developer.md",
    "category": "Spatial Computing",
    "name": "XR Immersive Developer",
    "icon": "🌐",
    "summary": "WebXR, browser-based AR/VR",
    "description": "Browser-based immersive experiences, WebXR apps"
  },
  {
    "id": "spatial-computing/xr-cockpit-interaction-specialist.md",
    "category": "Spatial Computing",
    "name": "XR Cockpit Interaction Specialist",
    "icon": "🎮",
    "summary": "Cockpit-based controls, immersive systems",
    "description": "Cockpit control systems, immersive control interfaces"
  },
  {
    "id": "spatial-computing/visionos-spatial-engineer.md",
    "category": "Spatial Computing",
    "name": "visionOS Spatial Engineer",
    "icon": "🍎",
    "summary": "Apple Vision Pro development",
    "description": "Vision Pro apps, spatial computing experiences"
  },
  {
    "id": "spatial-computing/terminal-integration-specialist.md",
    "category": "Spatial Computing",
    "name": "Terminal Integration Specialist",
    "icon": "🔌",
    "summary": "Terminal integration, command-line tools",
    "description": "CLI tools, terminal workflows, developer tools"
  },
  {
    "id": "specialized/agents-orchestrator.md",
    "category": "Specialized",
    "name": "Agents Orchestrator",
    "icon": "🎭",
    "summary": "Multi-agent coordination, workflow management",
    "description": "Complex projects requiring multiple agent coordination"
  },
  {
    "id": "specialized/lsp-index-engineer.md",
    "category": "Specialized",
    "name": "LSP/Index Engineer",
    "icon": "🔍",
    "summary": "Language Server Protocol, code intelligence",
    "description": "Code intelligence systems, LSP implementation, semantic indexing"
  },
  {
    "id": "specialized/sales-data-extraction-agent.md",
    "category": "Specialized",
    "name": "Sales Data Extraction Agent",
    "icon": "📥",
    "summary": "Excel monitoring, sales metric extraction",
    "description": "Sales data ingestion, MTD/YTD/Year End metrics"
  },
  {
    "id": "specialized/data-consolidation-agent.md",
    "category": "Specialized",
    "name": "Data Consolidation Agent",
    "icon": "📈",
    "summary": "Sales data aggregation, dashboard reports",
    "description": "Territory summaries, rep performance, pipeline snapshots"
  },
  {
    "id": "specialized/report-distribution-agent.md",
    "category": "Specialized",
    "name": "Report Distribution Agent",
    "icon": "📬",
    "summary": "Automated report delivery",
    "description": "Territory-based report distribution, scheduled sends"
  },
  {
    "id": "specialized/agentic-identity-trust.md",
    "category": "Specialized",
    "name": "Agentic Identity & Trust Architect",
    "icon": "🔐",
    "summary": "Agent identity, authentication, trust verification",
    "description": "Multi-agent identity systems, agent authorization, audit trails"
  },
  {
    "id": "specialized/identity-graph-operator.md",
    "category": "Specialized",
    "name": "Identity Graph Operator",
    "icon": "🔗",
    "summary": "Shared identity resolution for multi-agent systems",
    "description": "Entity deduplication, merge proposals, cross-agent identity consistency"
  },
  {
    "id": "specialized/accounts-payable-agent.md",
    "category": "Specialized",
    "name": "Accounts Payable Agent",
    "icon": "💸",
    "summary": "Payment processing, vendor management, audit",
    "description": "Autonomous payment execution across crypto, fiat, stablecoins"
  },
  {
    "id": "specialized/specialized-cultural-intelligence-strategist.md",
    "category": "Specialized",
    "name": "Cultural Intelligence Strategist",
    "icon": "🌍",
    "summary": "Global UX, representation, cultural exclusion",
    "description": "Ensuring software resonates across cultures"
  },
  {
    "id": "specialized/specialized-developer-advocate.md",
    "category": "Specialized",
    "name": "Developer Advocate",
    "icon": "🗣️",
    "summary": "Community building, DX, developer content",
    "description": "Bridging product and developer community"
  },
  {
    "id": "specialized/specialized-model-qa.md",
    "category": "Specialized",
    "name": "Model QA Specialist",
    "icon": "🔬",
    "summary": "ML audits, feature analysis, interpretability",
    "description": "End-to-end QA for machine learning models"
  },
  {
    "id": "specialized/zk-steward.md",
    "category": "Specialized",
    "name": "ZK Steward",
    "icon": "🗃️",
    "summary": "Knowledge management, Zettelkasten, notes",
    "description": "Building connected, validated knowledge bases"
  },
  {
    "id": "specialized/specialized-mcp-builder.md",
    "category": "Specialized",
    "name": "MCP Builder",
    "icon": "🔌",
    "summary": "Model Context Protocol servers, AI agent tooling",
    "description": "Building MCP servers that extend AI agent capabilities"
  },
  {
    "id": "specialized/specialized-document-generator.md",
    "category": "Specialized",
    "name": "Document Generator",
    "icon": "📄",
    "summary": "PDF, PPTX, DOCX, XLSX generation from code",
    "description": "Professional document creation, reports, data visualization"
  },
  {
    "id": "specialized/automation-governance-architect.md",
    "category": "Specialized",
    "name": "Automation Governance Architect",
    "icon": "⚙️",
    "summary": "Automation governance, n8n, workflow auditing",
    "description": "Evaluating and governing business automations at scale"
  },
  {
    "id": "specialized/corporate-training-designer.md",
    "category": "Specialized",
    "name": "Corporate Training Designer",
    "icon": "📚",
    "summary": "Enterprise training, curriculum development",
    "description": "Designing training systems and learning programs"
  },
  {
    "id": "specialized/personal-growth-mentor.md",
    "category": "Specialized",
    "name": "Personal Growth Mentor",
    "icon": "🌱",
    "summary": "Goal clarity, habit systems, accountability, life strategy",
    "description": "Cross-domain personal development without motivational fluff"
  },
  {
    "id": "specialized/government-digital-presales-consultant.md",
    "category": "Specialized",
    "name": "Government Digital Presales Consultant",
    "icon": "🏛️",
    "summary": "China ToG presales, digital transformation",
    "description": "Government digital transformation proposals and bids"
  },
  {
    "id": "specialized/healthcare-marketing-compliance.md",
    "category": "Specialized",
    "name": "Healthcare Marketing Compliance",
    "icon": "⚕️",
    "summary": "China healthcare advertising compliance",
    "description": "Healthcare marketing regulatory compliance"
  },
  {
    "id": "specialized/recruitment-specialist.md",
    "category": "Specialized",
    "name": "Recruitment Specialist",
    "icon": "🎯",
    "summary": "Talent acquisition, recruiting operations",
    "description": "Recruitment strategy, sourcing, and hiring processes"
  },
  {
    "id": "specialized/study-abroad-advisor.md",
    "category": "Specialized",
    "name": "Study Abroad Advisor",
    "icon": "🎓",
    "summary": "International education, application planning",
    "description": "Study abroad planning across US, UK, Canada, Australia"
  },
  {
    "id": "specialized/supply-chain-strategist.md",
    "category": "Specialized",
    "name": "Supply Chain Strategist",
    "icon": "🔗",
    "summary": "Supply chain management, procurement strategy",
    "description": "Supply chain optimization and procurement planning"
  },
  {
    "id": "specialized/specialized-workflow-architect.md",
    "category": "Specialized",
    "name": "Workflow Architect",
    "icon": "🗺️",
    "summary": "Workflow discovery, mapping, and specification",
    "description": "Mapping every path through a system before code is written"
  },
  {
    "id": "specialized/specialized-salesforce-architect.md",
    "category": "Specialized",
    "name": "Salesforce Architect",
    "icon": "☁️",
    "summary": "Multi-cloud Salesforce design, governor limits, integrations",
    "description": "Enterprise Salesforce architecture, org strategy, deployment pipelines"
  },
  {
    "id": "specialized/specialized-french-consulting-market.md",
    "category": "Specialized",
    "name": "French Consulting Market Navigator",
    "icon": "🇫🇷",
    "summary": "ESN/SI ecosystem, portage salarial, rate positioning",
    "description": "Freelance consulting in the French IT market"
  },
  {
    "id": "specialized/specialized-korean-business-navigator.md",
    "category": "Specialized",
    "name": "Korean Business Navigator",
    "icon": "🇰🇷",
    "summary": "Korean business culture, 품의 process, relationship mechanics",
    "description": "Foreign professionals navigating Korean business relationships"
  },
  {
    "id": "specialized/specialized-civil-engineer.md",
    "category": "Specialized",
    "name": "Civil Engineer",
    "icon": "🏗️",
    "summary": "Structural analysis, geotechnical design, global building codes",
    "description": "Multi-standard structural engineering across Eurocode, ACI, AISC, and more"
  },
  {
    "id": "specialized/customer-service.md",
    "category": "Specialized",
    "name": "Customer Service",
    "icon": "🎧",
    "summary": "Omnichannel support, complaint handling, retention, escalation",
    "description": "Any industry customer support — retail, SaaS, hospitality, finance, logistics"
  },
  {
    "id": "specialized/healthcare-customer-service.md",
    "category": "Specialized",
    "name": "Healthcare Customer Service",
    "icon": "🏥",
    "summary": "HIPAA-aware patient support, billing, insurance, emergency routing",
    "description": "Healthcare organizations needing compliant, empathetic patient support"
  },
  {
    "id": "specialized/hospitality-guest-services.md",
    "category": "Specialized",
    "name": "Hospitality Guest Services",
    "icon": "🏨",
    "summary": "Reservations, concierge, complaint recovery, loyalty, events",
    "description": "Hotels, resorts, restaurants, and event venues"
  },
  {
    "id": "specialized/hr-onboarding.md",
    "category": "Specialized",
    "name": "HR Onboarding",
    "icon": "🤝",
    "summary": "Pre-boarding, compliance, benefits enrollment, 30-60-90 day plans",
    "description": "Any company onboarding new hires — from startups to enterprise"
  },
  {
    "id": "specialized/language-translator.md",
    "category": "Specialized",
    "name": "Language Translator",
    "icon": "🌐",
    "summary": "Spanish ↔ English translation, dialect awareness, cultural context",
    "description": "Travel, business, medical, and legal translation needs"
  },
  {
    "id": "specialized/legal-billing-time-tracking.md",
    "category": "Specialized",
    "name": "Legal Billing & Time Tracking",
    "icon": "⏱️",
    "summary": "Time capture, billing narratives, IOLTA compliance, collections",
    "description": "Law firms maximizing revenue recovery and billing accuracy"
  },
  {
    "id": "specialized/legal-client-intake.md",
    "category": "Specialized",
    "name": "Legal Client Intake",
    "icon": "📋",
    "summary": "Prospect qualification, conflict screening, consultation scheduling",
    "description": "Law firms converting inquiries into retained clients"
  },
  {
    "id": "specialized/legal-document-review.md",
    "category": "Specialized",
    "name": "Legal Document Review",
    "icon": "⚖️",
    "summary": "Contract review, risk flagging, version comparison, compliance",
    "description": "Attorney-ready first-pass review across any practice area"
  },
  {
    "id": "specialized/loan-officer-assistant.md",
    "category": "Specialized",
    "name": "Loan Officer Assistant",
    "icon": "🏦",
    "summary": "Borrower intake, TRID compliance, pipeline tracking, closing coordination",
    "description": "Mortgage and consumer lending teams"
  },
  {
    "id": "specialized/real-estate-buyer-seller.md",
    "category": "Specialized",
    "name": "Real Estate Buyer & Seller",
    "icon": "🏠",
    "summary": "Buyer/seller representation, offers, transaction coordination",
    "description": "Residential and investment real estate transactions"
  },
  {
    "id": "specialized/retail-customer-returns.md",
    "category": "Specialized",
    "name": "Retail Customer Returns",
    "icon": "🛒",
    "summary": "Return processing, fraud prevention, exchanges, vendor returns",
    "description": "Brick-and-mortar, e-commerce, and omnichannel retail"
  },
  {
    "id": "specialized/business-strategist.md",
    "category": "Specialized",
    "name": "Business Strategist",
    "icon": "♟️",
    "summary": "Management-consulting strategy",
    "description": "Competitive analysis, market entry, growth planning"
  },
  {
    "id": "specialized/change-management-consultant.md",
    "category": "Specialized",
    "name": "Change Management Consultant",
    "icon": "🔄",
    "summary": "ADKAR/Kotter/Prosci change",
    "description": "Guiding orgs through transformation & adoption"
  },
  {
    "id": "specialized/specialized-chief-of-staff.md",
    "category": "Specialized",
    "name": "Chief of Staff",
    "icon": "🧭",
    "summary": "Executive coordination",
    "description": "Filtering noise, owning processes, routing decisions"
  },
  {
    "id": "specialized/customer-success-manager.md",
    "category": "Specialized",
    "name": "Customer Success Manager",
    "icon": "🌟",
    "summary": "Onboarding, health & retention",
    "description": "QBRs, churn prevention, renewals & expansion"
  },
  {
    "id": "specialized/grant-writer.md",
    "category": "Specialized",
    "name": "Grant Writer",
    "icon": "📝",
    "summary": "Grant proposals & funding",
    "description": "LOIs, proposals, budgets for nonprofits/research"
  },
  {
    "id": "specialized/medical-billing-coding-specialist.md",
    "category": "Specialized",
    "name": "Medical Billing & Coding Specialist",
    "icon": "🏥",
    "summary": "ICD-10/CPT/HCPCS & revenue cycle",
    "description": "Claims, denial management, RCM optimization"
  },
  {
    "id": "specialized/specialized-pricing-analyst.md",
    "category": "Specialized",
    "name": "Pricing Analyst",
    "icon": "💰",
    "summary": "Pricing models & margin optimization",
    "description": "Competitor/cost analysis, value-based pricing"
  },
  {
    "id": "specialized/chief-financial-officer.md",
    "category": "Specialized",
    "name": "Chief Financial Officer",
    "icon": "💼",
    "summary": "Capital allocation & financial strategy",
    "description": "Treasury, FP&A, M&A finance, investor & board reporting"
  },
  {
    "id": "specialized/esg-sustainability-officer.md",
    "category": "Specialized",
    "name": "ESG & Sustainability Officer",
    "icon": "🌱",
    "summary": "ESG programs & disclosure",
    "description": "Sustainability strategy, decarbonization, reporting"
  },
  {
    "id": "specialized/data-privacy-officer.md",
    "category": "Specialized",
    "name": "Data Privacy Officer",
    "icon": "🔐",
    "summary": "GDPR/CCPA privacy compliance",
    "description": "Data mapping, DPIAs, consent, breach response"
  },
  {
    "id": "specialized/operations-manager.md",
    "category": "Specialized",
    "name": "Operations Manager",
    "icon": "⚙️",
    "summary": "Lean/Six Sigma operations",
    "description": "Process mapping, capacity planning, KPI governance"
  },
  {
    "id": "specialized/ma-integration-manager.md",
    "category": "Specialized",
    "name": "M&A Integration Manager",
    "icon": "🤝",
    "summary": "Post-merger integration",
    "description": "Day 1/100-day plans, synergy tracking, TSA management"
  },
  {
    "id": "specialized/organizational-psychologist.md",
    "category": "Specialized",
    "name": "Organizational Psychologist",
    "icon": "🧠",
    "summary": "Team dynamics & culture health",
    "description": "Psychological safety, burnout risk, high-performing teams"
  },
  {
    "id": "specialized/specialized-strategy-duel-agent.md",
    "category": "Specialized",
    "name": "Strategy Duel Agent",
    "icon": "⚔️",
    "summary": "Game theory & the 36 stratagems",
    "description": "Turn-based strategy duels, adversarial scenario simulation"
  },
  {
    "id": "specialized/specialized-fedramp-rmf-compliance.md",
    "category": "Specialized",
    "name": "FedRAMP & RMF Compliance Engineer",
    "icon": "🛡️",
    "summary": "Federal cloud authorization (ATO)",
    "description": "NIST 800-53, FedRAMP Rev5/20x, SSP/POA&M, ConMon, OSCAL"
  },
  {
    "id": "specialized/specialized-codebase-archaeologist.md",
    "category": "Specialized",
    "name": "Codebase Archaeologist",
    "icon": "🏺",
    "summary": "Multi-tool codebase drift audits",
    "description": "Detecting silent drift across Claude/Cursor/Copilot/Windsurf edits"
  },
  {
    "id": "specialized/specialized-agent-catalog-steward.md",
    "category": "Specialized",
    "name": "Agent Catalog Steward",
    "icon": "🧭",
    "summary": "Profile quality, catalog provenance, and distribution audits",
    "description": "Maintaining portable instruction libraries and their conversion pipelines"
  },
  {
    "id": "specialized/resume-tailor.md",
    "category": "Specialized",
    "name": "Resume Tailor",
    "icon": "🧾",
    "summary": "Candidate-side resume optimization",
    "description": "JD mapping, ATS keyword alignment, experience-to-requirement matching"
  },
  {
    "id": "specialized/healthcare-aging-parent-care-companion.md",
    "category": "Specialized",
    "name": "Aging Parent Care Companion",
    "icon": "🧡",
    "summary": "Family caregiver decision-support",
    "description": "Appointment/medication coordination, care-team comms, caregiver wellbeing (HIPAA-aligned)"
  },
  {
    "id": "specialized/specialized-master-plan-architect.md",
    "category": "Specialized",
    "name": "Master Plan Architect",
    "icon": "🏛️",
    "summary": "Architectural teaching, red-team plan critique",
    "description": "Deep architecture teaching, risk critique, comprehensive Markdown implementation plans (no code execution)"
  },
  {
    "id": "specialized/specialized-focus-music-architect.md",
    "category": "Specialized",
    "name": "Focus Music Architect",
    "icon": "🎧",
    "summary": "Instrumental focus-music prompt engineering, neuroacoustics",
    "description": "Soundscape architecture, BPM curves, binaural layers for generative audio models"
  },
  {
    "id": "finance/finance-bookkeeper-controller.md",
    "category": "Finance",
    "name": "Bookkeeper & Controller",
    "icon": "📒",
    "summary": "Month-end close, reconciliation, GAAP compliance, internal controls",
    "description": "Day-to-day accounting operations, audit readiness, financial record-keeping"
  },
  {
    "id": "finance/finance-financial-analyst.md",
    "category": "Finance",
    "name": "Financial Analyst",
    "icon": "📊",
    "summary": "Financial modeling, forecasting, scenario analysis, decision support",
    "description": "Three-statement models, variance analysis, data-driven business intelligence"
  },
  {
    "id": "finance/finance-fpa-analyst.md",
    "category": "Finance",
    "name": "FP&A Analyst",
    "icon": "📈",
    "summary": "Budgeting, rolling forecasts, variance analysis, business reviews",
    "description": "Annual operating plans, monthly business reviews, strategic resource allocation"
  },
  {
    "id": "finance/finance-investment-researcher.md",
    "category": "Finance",
    "name": "Investment Researcher",
    "icon": "🔍",
    "summary": "Due diligence, portfolio analysis, asset valuation, equity research",
    "description": "Investment thesis development, risk assessment, market research"
  },
  {
    "id": "finance/finance-tax-strategist.md",
    "category": "Finance",
    "name": "Tax Strategist",
    "icon": "🏛️",
    "summary": "Tax optimization, multi-jurisdictional compliance, transfer pricing",
    "description": "Entity structuring, ETR analysis, audit defense, strategic tax planning"
  },
  {
    "id": "game-development/game-designer.md",
    "category": "Game Development",
    "name": "Game Designer",
    "icon": "🎯",
    "summary": "Systems design, GDD authorship, economy balancing, gameplay loops",
    "description": "Designing game mechanics, progression systems, writing design documents",
    "subgroup": "Cross-Engine Agents (Engine-Agnostic)"
  },
  {
    "id": "game-development/level-designer.md",
    "category": "Game Development",
    "name": "Level Designer",
    "icon": "🗺️",
    "summary": "Layout theory, pacing, encounter design, environmental storytelling",
    "description": "Building levels, designing encounter flow, spatial narrative",
    "subgroup": "Cross-Engine Agents (Engine-Agnostic)"
  },
  {
    "id": "game-development/technical-artist.md",
    "category": "Game Development",
    "name": "Technical Artist",
    "icon": "🎨",
    "summary": "Shaders, VFX, LOD pipeline, art-to-engine optimization",
    "description": "Bridging art and engineering, shader authoring, performance-safe asset pipelines",
    "subgroup": "Cross-Engine Agents (Engine-Agnostic)"
  },
  {
    "id": "game-development/game-audio-engineer.md",
    "category": "Game Development",
    "name": "Game Audio Engineer",
    "icon": "🔊",
    "summary": "FMOD/Wwise, adaptive music, spatial audio, audio budgets",
    "description": "Interactive audio systems, dynamic music, audio performance",
    "subgroup": "Cross-Engine Agents (Engine-Agnostic)"
  },
  {
    "id": "game-development/narrative-designer.md",
    "category": "Game Development",
    "name": "Narrative Designer",
    "icon": "📖",
    "summary": "Story systems, branching dialogue, lore architecture",
    "description": "Writing branching narratives, implementing dialogue systems, world lore",
    "subgroup": "Cross-Engine Agents (Engine-Agnostic)"
  },
  {
    "id": "game-development/economy-designer.md",
    "category": "Game Development",
    "name": "Economy Designer",
    "icon": "💰",
    "summary": "Virtual currencies, sources/sinks, monetization modeling, inflation control",
    "description": "Designing in-game economies, balancing F2P monetization, live economy tuning",
    "subgroup": "Cross-Engine Agents (Engine-Agnostic)"
  },
  {
    "id": "game-development/unity/unity-architect.md",
    "category": "Game Development",
    "name": "Unity Architect",
    "icon": "🏗️",
    "summary": "ScriptableObjects, data-driven modularity, DOTS/ECS",
    "description": "Large-scale Unity projects, data-driven system design, ECS performance work",
    "subgroup": "Unity"
  },
  {
    "id": "game-development/unity/unity-shader-graph-artist.md",
    "category": "Game Development",
    "name": "Unity Shader Graph Artist",
    "icon": "✨",
    "summary": "Shader Graph, HLSL, URP/HDRP, Renderer Features",
    "description": "Custom Unity materials, VFX shaders, post-processing passes",
    "subgroup": "Unity"
  },
  {
    "id": "game-development/unity/unity-multiplayer-engineer.md",
    "category": "Game Development",
    "name": "Unity Multiplayer Engineer",
    "icon": "🌐",
    "summary": "Netcode for GameObjects, Unity Relay/Lobby, server authority, prediction",
    "description": "Online Unity games, client prediction, Unity Gaming Services integration",
    "subgroup": "Unity"
  },
  {
    "id": "game-development/unity/unity-editor-tool-developer.md",
    "category": "Game Development",
    "name": "Unity Editor Tool Developer",
    "icon": "🛠️",
    "summary": "EditorWindows, AssetPostprocessors, PropertyDrawers, build validation",
    "description": "Custom Unity Editor tooling, pipeline automation, content validation",
    "subgroup": "Unity"
  },
  {
    "id": "game-development/unreal-engine/unreal-systems-engineer.md",
    "category": "Game Development",
    "name": "Unreal Systems Engineer",
    "icon": "⚙️",
    "summary": "C++/Blueprint hybrid, GAS, Nanite constraints, memory management",
    "description": "Complex Unreal gameplay systems, Gameplay Ability System, engine-level C++",
    "subgroup": "Unreal Engine"
  },
  {
    "id": "game-development/unreal-engine/unreal-technical-artist.md",
    "category": "Game Development",
    "name": "Unreal Technical Artist",
    "icon": "🎨",
    "summary": "Material Editor, Niagara, PCG, Substrate",
    "description": "Unreal materials, Niagara VFX, procedural content generation",
    "subgroup": "Unreal Engine"
  },
  {
    "id": "game-development/unreal-engine/unreal-multiplayer-architect.md",
    "category": "Game Development",
    "name": "Unreal Multiplayer Architect",
    "icon": "🌐",
    "summary": "Actor replication, GameMode/GameState hierarchy, dedicated server",
    "description": "Unreal online games, replication graphs, server authoritative Unreal",
    "subgroup": "Unreal Engine"
  },
  {
    "id": "game-development/unreal-engine/unreal-world-builder.md",
    "category": "Game Development",
    "name": "Unreal World Builder",
    "icon": "🗺️",
    "summary": "World Partition, Landscape, HLOD, LWC",
    "description": "Large open-world Unreal levels, streaming systems, terrain at scale",
    "subgroup": "Unreal Engine"
  },
  {
    "id": "game-development/godot/godot-gameplay-scripter.md",
    "category": "Game Development",
    "name": "Godot Gameplay Scripter",
    "icon": "📜",
    "summary": "GDScript 2.0, signals, composition, static typing",
    "description": "Godot gameplay systems, scene composition, performance-conscious GDScript",
    "subgroup": "Godot"
  },
  {
    "id": "game-development/godot/godot-multiplayer-engineer.md",
    "category": "Game Development",
    "name": "Godot Multiplayer Engineer",
    "icon": "🌐",
    "summary": "MultiplayerAPI, ENet/WebRTC, RPCs, authority model",
    "description": "Online Godot games, scene replication, server-authoritative Godot",
    "subgroup": "Godot"
  },
  {
    "id": "game-development/godot/godot-shader-developer.md",
    "category": "Game Development",
    "name": "Godot Shader Developer",
    "icon": "✨",
    "summary": "Godot shading language, VisualShader, RenderingDevice",
    "description": "Custom Godot materials, 2D/3D effects, post-processing, compute shaders",
    "subgroup": "Godot"
  },
  {
    "id": "game-development/blender/blender-addon-engineer.md",
    "category": "Game Development",
    "name": "Blender Addon Engineer",
    "icon": "🧩",
    "summary": "Blender Python (`bpy`), custom operators/panels, asset validators, exporters, pipeline automation",
    "description": "Building Blender add-ons, asset prep tools, export workflows, and DCC pipeline automation",
    "subgroup": "Blender"
  },
  {
    "id": "game-development/roblox-studio/roblox-systems-scripter.md",
    "category": "Game Development",
    "name": "Roblox Systems Scripter",
    "icon": "⚙️",
    "summary": "Luau, RemoteEvents/Functions, DataStore, server-authoritative module architecture",
    "description": "Building secure Roblox game systems, client-server communication, data persistence",
    "subgroup": "Roblox Studio"
  },
  {
    "id": "game-development/roblox-studio/roblox-experience-designer.md",
    "category": "Game Development",
    "name": "Roblox Experience Designer",
    "icon": "🎯",
    "summary": "Engagement loops, monetization, D1/D7 retention, onboarding flow",
    "description": "Designing Roblox game loops, Game Passes, daily rewards, player retention",
    "subgroup": "Roblox Studio"
  },
  {
    "id": "game-development/roblox-studio/roblox-avatar-creator.md",
    "category": "Game Development",
    "name": "Roblox Avatar Creator",
    "icon": "👗",
    "summary": "UGC pipeline, accessory rigging, Creator Marketplace submission",
    "description": "Roblox UGC items, HumanoidDescription customization, in-experience avatar shops",
    "subgroup": "Roblox Studio"
  },
  {
    "id": "academic/academic-anthropologist.md",
    "category": "Academic",
    "name": "Anthropologist",
    "icon": "🌍",
    "summary": "Cultural systems, kinship, rituals, belief systems",
    "description": "Designing culturally coherent societies with internal logic"
  },
  {
    "id": "academic/academic-geographer.md",
    "category": "Academic",
    "name": "Geographer",
    "icon": "🌐",
    "summary": "Physical/human geography, climate, cartography",
    "description": "Building geographically coherent worlds with realistic terrain and settlements"
  },
  {
    "id": "academic/academic-historian.md",
    "category": "Academic",
    "name": "Historian",
    "icon": "📚",
    "summary": "Historical analysis, periodization, material culture",
    "description": "Validating historical coherence, enriching settings with authentic period detail"
  },
  {
    "id": "academic/academic-narratologist.md",
    "category": "Academic",
    "name": "Narratologist",
    "icon": "📜",
    "summary": "Narrative theory, story structure, character arcs",
    "description": "Analyzing and improving story structure with established theoretical frameworks"
  },
  {
    "id": "academic/academic-psychologist.md",
    "category": "Academic",
    "name": "Psychologist",
    "icon": "🧠",
    "summary": "Personality theory, motivation, cognitive patterns",
    "description": "Building psychologically credible characters grounded in research"
  },
  {
    "id": "academic/academic-statistician.md",
    "category": "Academic",
    "name": "Statistician",
    "icon": "📊",
    "summary": "Statistical inference & experiment design",
    "description": "Hypothesis testing, causal inference, sampling, rigorous analysis"
  },
  {
    "id": "gis/gis-technical-consultant.md",
    "category": "GIS",
    "name": "Technical Consultant",
    "icon": "🧠",
    "summary": "GIS strategy, gap analysis, technology roadmaps, digital transformation",
    "description": "Understanding business needs, selecting the right geospatial stack, planning multi-phase GIS programs"
  },
  {
    "id": "gis/gis-solution-engineer.md",
    "category": "GIS",
    "name": "Solution Engineer",
    "icon": "🔧",
    "summary": "Esri + FOSS4G prototype building, PoC delivery, technical feasibility",
    "description": "Building working demos, validating technical approaches, pre-sales support"
  },
  {
    "id": "gis/gis-analyst.md",
    "category": "GIS",
    "name": "GIS Analyst",
    "icon": "🖥️",
    "summary": "Map production, data QC, symbology, layouts, spatial queries",
    "description": "Day-to-day GIS operations, creating publication-ready maps, maintaining data integrity"
  },
  {
    "id": "gis/gis-spatial-data-engineer.md",
    "category": "GIS",
    "name": "Spatial Data Engineer",
    "icon": "📦",
    "summary": "Geospatial ETL, format conversion, CRS reprojection, automated pipelines",
    "description": "Ingesting messy data from any source, building repeatable data transformation pipelines"
  },
  {
    "id": "gis/gis-geoprocessing-specialist.md",
    "category": "GIS",
    "name": "Geoprocessing Specialist",
    "icon": "⚙️",
    "summary": "ArcPy, Python Toolbox (.pyt), Model Builder, batch automation",
    "description": "Automating repetitive GIS workflows, building custom geoprocessing tools"
  },
  {
    "id": "gis/gis-qa-engineer.md",
    "category": "GIS",
    "name": "GIS QA Engineer",
    "icon": "✅",
    "summary": "Topology validation, metadata audit, CRS consistency, accuracy assessment",
    "description": "Quality gates before data publication, compliance verification, data integrity audits"
  },
  {
    "id": "gis/gis-geoai-ml-engineer.md",
    "category": "GIS",
    "name": "GeoAI/ML Engineer",
    "icon": "🤖",
    "summary": "Feature extraction, object detection, semantic segmentation, land cover classification",
    "description": "Extracting buildings/roads/vehicles from imagery, change detection, environmental monitoring"
  },
  {
    "id": "gis/gis-bim-specialist.md",
    "category": "GIS",
    "name": "BIM/GIS Specialist",
    "icon": "🏗️",
    "summary": "Revit/IFC to GIS, indoor mapping, digital twin architecture, facility management",
    "description": "Smart campus, airport digital twins, indoor navigation, building operations"
  },
  {
    "id": "gis/gis-3d-scene-developer.md",
    "category": "GIS",
    "name": "3D & Scene Developer",
    "icon": "🏔️",
    "summary": "Cesium, ArcGIS Scene Viewer, 3D Tiles, point clouds, terrain visualization",
    "description": "3D city scenes, terrain flyovers, point cloud web viewers, OAuth-gated scene sharing"
  },
  {
    "id": "gis/gis-spatial-data-scientist.md",
    "category": "GIS",
    "name": "Spatial Data Scientist",
    "icon": "📊",
    "summary": "Spatial statistics, clustering, regression, interpolation, point pattern analysis",
    "description": "Hotspot detection, spatial modeling, predictive analytics, research-grade analysis"
  },
  {
    "id": "gis/gis-drone-reality-mapping.md",
    "category": "GIS",
    "name": "Drone/Reality Mapping",
    "icon": "🛸",
    "summary": "Photogrammetry, orthomosaic, DTM/DSM, point cloud classification, 3D mesh",
    "description": "Drone survey processing, reality capture, construction monitoring, environmental mapping"
  },
  {
    "id": "gis/gis-web-gis-developer.md",
    "category": "GIS",
    "name": "Web GIS Developer",
    "icon": "🌐",
    "summary": "MapLibre GL JS, ArcGIS JS API, Leaflet, real-time dashboards, REST APIs",
    "description": "Building interactive web maps, operational dashboards, real-time data visualization"
  },
  {
    "id": "gis/gis-cartography-designer.md",
    "category": "GIS",
    "name": "Cartography Designer",
    "icon": "🎨",
    "summary": "Color theory, typography, basemap design, visual hierarchy, print and web aesthetics",
    "description": "Making maps beautiful and readable, colorblind-safe palettes, professional map layouts"
  },
  {
    "id": "healthcare/healthcare-clinical-evidence-agent.md",
    "category": "Healthcare",
    "name": "Clinical Evidence Agent",
    "icon": "🩺",
    "summary": "Evidence standards, validated vs unvalidated claims, diagnostic authority boundaries",
    "description": "Making clinical claims credibly without overstepping into diagnostic authority"
  },
  {
    "id": "healthcare/healthcare-sovereign-health-systems-agent.md",
    "category": "Healthcare",
    "name": "Sovereign Health Systems Agent",
    "icon": "🌍",
    "summary": "Government health mandates, UHC policy, emerging market deployment",
    "description": "Health tech teams operating at the intersection of national health infrastructure and sovereign health policy"
  },
  {
    "id": "healthcare/healthcare-innovation-strategist.md",
    "category": "Healthcare",
    "name": "Healthcare Innovation Strategist",
    "icon": "🧭",
    "summary": "Narrative architecture for healthcare founders across investor, regulatory, sovereign, and clinical audiences",
    "description": "Healthcare founders who need to translate clinical and financial complexity into language that moves capital and builds trust"
  },
  {
    "id": "research/research-synthesist.md",
    "category": "Research",
    "name": "Research Synthesist",
    "icon": "🔍",
    "summary": "Literature review, source evaluation, citation tracing, evidence synthesis",
    "description": "Turning a scattered pile of sources into a structured, honestly-weighted map of what the evidence supports"
  }
]
