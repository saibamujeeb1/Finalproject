// ============================================================
// HIREFLOW — app.js
// All data, state, and shared utilities
// ============================================================

const JOBS_DATA = [
  // ── IT / Engineering ──────────────────────────────────────
  { id: 1,  title: "Senior Frontend Developer",       company: "NovaTech Solutions",    location: "San Francisco, CA", salary: "$120k–$150k", category: "IT",        type: "Full-time",  logo: "NT", description: "Build world-class user interfaces with React, TypeScript, and modern CSS. You'll collaborate with product and design to ship high-quality features used by millions.", requirements: ["5+ years React experience","TypeScript proficiency","Experience with design systems","Strong CSS/animation skills","GraphQL knowledge preferred"], posted: "2 days ago", featured: true  },
  { id: 2,  title: "Backend Engineer (Node.js)",       company: "CloudStack Inc.",       location: "Austin, TX",        salary: "$110k–$135k", category: "IT",        type: "Full-time",  logo: "CS", description: "Design and scale backend APIs powering a fast-growing SaaS platform. Work with distributed systems, microservices, and cloud infrastructure.", requirements: ["4+ years Node.js","PostgreSQL & Redis","Docker & Kubernetes","REST & GraphQL APIs","AWS experience"], posted: "1 day ago",  featured: true  },
  { id: 3,  title: "DevOps Engineer",                  company: "Infinity Systems",      location: "Remote",            salary: "$105k–$130k", category: "IT",        type: "Full-time",  logo: "IS", description: "Own our CI/CD pipelines and cloud infrastructure. Drive reliability, automation, and security across the engineering org.", requirements: ["Terraform & Ansible","AWS/GCP/Azure","Docker & Kubernetes","CI/CD pipelines","Security best practices"], posted: "3 days ago", featured: false },
  { id: 4,  title: "Machine Learning Engineer",        company: "Synapse AI",            location: "New York, NY",      salary: "$140k–$180k", category: "IT",        type: "Full-time",  logo: "SA", description: "Train and deploy production ML models for our recommendation engine and NLP products. Python, PyTorch, and MLOps are your playground.", requirements: ["Python & PyTorch/TensorFlow","MLOps & model serving","Statistics & linear algebra","Data pipeline experience","Publication record a plus"], posted: "5 days ago", featured: true  },
  { id: 5,  title: "iOS Developer",                    company: "AppVault Studio",       location: "Los Angeles, CA",   salary: "$100k–$125k", category: "IT",        type: "Full-time",  logo: "AV", description: "Craft beautiful native iOS apps loved by millions of users worldwide. You care deeply about performance, animations, and delightful UX.", requirements: ["Swift & SwiftUI","Combine framework","App Store publishing","Accessibility standards","Unit & UI testing"], posted: "1 week ago",  featured: false },
  { id: 6,  title: "Android Developer",                company: "Pixel Forge",           location: "Seattle, WA",       salary: "$95k–$120k",  category: "IT",        type: "Full-time",  logo: "PF", description: "Build feature-rich Android apps with Kotlin and Jetpack Compose. Work on everything from architecture to animations.", requirements: ["Kotlin & Jetpack Compose","MVVM/Clean Architecture","Google Play publishing","Coroutines & Flow","Material Design 3"], posted: "4 days ago", featured: false },
  { id: 7,  title: "Full Stack Developer",             company: "BridgeLogic",           location: "Chicago, IL",       salary: "$90k–$115k",  category: "IT",        type: "Contract",   logo: "BL", description: "Be the end-to-end engineer for a B2B fintech product. You'll own features from database schema to pixel-perfect UI.", requirements: ["React + Node.js","PostgreSQL","REST API design","Git & agile workflow","TypeScript"], posted: "2 days ago", featured: false },
  { id: 8,  title: "Cybersecurity Analyst",            company: "ShieldNet Corp",        location: "Washington, D.C.",  salary: "$95k–$120k",  category: "IT",        type: "Full-time",  logo: "SN", description: "Protect critical infrastructure by monitoring, detecting, and responding to security threats across a large enterprise environment.", requirements: ["SIEM tools (Splunk/QRadar)","Incident response","Network forensics","CISSP or CEH preferred","Python scripting"], posted: "6 days ago", featured: false },
  { id: 9,  title: "Data Engineer",                    company: "Dataplex Labs",         location: "Boston, MA",        salary: "$110k–$140k", category: "IT",        type: "Full-time",  logo: "DL", description: "Build robust data pipelines and warehousing solutions that power analytics and AI products at scale.", requirements: ["Apache Spark & Kafka","dbt & Airflow","Snowflake or BigQuery","Python & SQL","Data modeling expertise"], posted: "3 days ago", featured: false },
  { id: 10, title: "Cloud Architect",                  company: "Stratosphere Tech",     location: "Remote",            salary: "$145k–$175k", category: "IT",        type: "Full-time",  logo: "ST", description: "Lead the architectural design of enterprise cloud solutions on AWS and Azure. You'll guide both technical and business stakeholders.", requirements: ["AWS Solutions Architect","Multi-cloud strategy","Security & compliance","Cost optimization","Team leadership"], posted: "1 week ago",  featured: true  },
  { id: 11, title: "QA Automation Engineer",           company: "TestCraft Co.",         location: "Denver, CO",        salary: "$80k–$100k",  category: "IT",        type: "Full-time",  logo: "TC", description: "Build and maintain a robust automated test suite across web, mobile, and API layers to ensure bulletproof software releases.", requirements: ["Selenium & Cypress","Playwright experience","REST API testing","CI integration","BDD/TDD mindset"], posted: "4 days ago", featured: false },
  { id: 12, title: "Blockchain Developer",             company: "ChainForge",            location: "Miami, FL",         salary: "$120k–$160k", category: "IT",        type: "Contract",   logo: "CF", description: "Build smart contracts and decentralized applications on Ethereum and Solana. Experience with DeFi protocols is a major plus.", requirements: ["Solidity & Rust","Web3.js / Ethers.js","Smart contract auditing","DeFi protocol knowledge","React frontend"], posted: "5 days ago", featured: false },

  // ── Design ────────────────────────────────────────────────
  { id: 13, title: "Senior UI/UX Designer",            company: "Designly Studio",       location: "New York, NY",      salary: "$95k–$120k",  category: "Design",    type: "Full-time",  logo: "DS", description: "Shape the visual identity and user experience for a suite of consumer apps. You think in systems, prototypes, and user journeys.", requirements: ["Figma & FigJam mastery","User research methods","Design system creation","Prototyping & usability testing","Motion design a plus"], posted: "2 days ago", featured: true  },
  { id: 14, title: "Product Designer",                  company: "Apex Digital",          location: "Remote",            salary: "$90k–$110k",  category: "Design",    type: "Full-time",  logo: "AD", description: "Own end-to-end product design for a B2B SaaS tool with 50k+ users. Collaborate closely with engineering and customer success.", requirements: ["End-to-end product design","Data-informed decisions","Component libraries","Stakeholder presentation","4+ years experience"], posted: "1 day ago",  featured: false },
  { id: 15, title: "Brand Identity Designer",           company: "Morph Creative",        location: "Austin, TX",        salary: "$75k–$95k",   category: "Design",    type: "Full-time",  logo: "MC", description: "Create powerful brand identities for a portfolio of startup clients. From logo marks to full brand guidelines, you set the visual tone.", requirements: ["Adobe Illustrator & Photoshop","Brand strategy","Typography expertise","Print & digital deliverables","Portfolio of brand work"], posted: "3 days ago", featured: false },
  { id: 16, title: "Motion Graphics Designer",          company: "FrameRate Media",       location: "Los Angeles, CA",   salary: "$80k–$100k",  category: "Design",    type: "Full-time",  logo: "FM", description: "Produce stunning motion graphics and animated explainers for top-tier clients. After Effects and Cinema 4D are your daily tools.", requirements: ["Adobe After Effects","Cinema 4D","Storyboarding","Colour grading","2D & 3D animation"], posted: "6 days ago", featured: false },
  { id: 17, title: "3D Artist / Visualizer",            company: "RenderBox",             location: "Chicago, IL",       salary: "$70k–$90k",   category: "Design",    type: "Contract",   logo: "RB", description: "Create photorealistic 3D renders and product visualizations for e-commerce and architectural clients.", requirements: ["Blender or Cinema 4D","Lighting & rendering","Texturing & shading","Client communication","Portfolio required"], posted: "1 week ago",  featured: false },
  { id: 18, title: "UX Researcher",                     company: "Humanify Labs",         location: "San Francisco, CA", salary: "$100k–$125k", category: "Design",    type: "Full-time",  logo: "HL", description: "Plan and execute qualitative and quantitative user research to drive product strategy. Turn insights into actionable design direction.", requirements: ["Usability testing","Survey design","Competitive analysis","Research synthesis","Stakeholder reporting"], posted: "2 days ago", featured: false },
  { id: 19, title: "Graphic Designer",                  company: "BoldPixel Agency",      location: "Remote",            salary: "$55k–$75k",   category: "Design",    type: "Full-time",  logo: "BP", description: "Design beautiful marketing materials, social assets, and digital ads for a growing portfolio of clients across industries.", requirements: ["Adobe Creative Suite","Social media formats","Layout & composition","Fast turnaround","Print production"], posted: "4 days ago", featured: false },
  { id: 20, title: "Interaction Designer",              company: "Cursor Labs",           location: "Boston, MA",        salary: "$85k–$105k",  category: "Design",    type: "Full-time",  logo: "CL", description: "Design precise micro-interactions and complex UI flows for a data-heavy enterprise dashboard product.", requirements: ["Figma advanced prototyping","Interaction principles","Accessibility (WCAG)","Developer handoff","Systems thinking"], posted: "5 days ago", featured: false },

  // ── Marketing ─────────────────────────────────────────────
  { id: 21, title: "Growth Marketing Manager",          company: "ScaleUp Ventures",      location: "New York, NY",      salary: "$90k–$115k",  category: "Marketing", type: "Full-time",  logo: "SU", description: "Own the full funnel from acquisition to retention for a Series B SaaS company. Data-driven experiments and rapid iteration are your superpower.", requirements: ["Paid ads (Google/Meta)","Email marketing","A/B testing","SQL & analytics","Conversion optimization"], posted: "1 day ago",  featured: true  },
  { id: 22, title: "SEO Specialist",                    company: "RankForge",             location: "Remote",            salary: "$60k–$80k",   category: "Marketing", type: "Full-time",  logo: "RF", description: "Drive organic traffic growth through technical SEO, content strategy, and link building for a portfolio of niche websites.", requirements: ["Technical SEO","Keyword research (Ahrefs/SEMrush)","Content strategy","Link building","Google Search Console"], posted: "3 days ago", featured: false },
  { id: 23, title: "Content Marketing Lead",            company: "Inkwell Media",         location: "Remote",            salary: "$70k–$90k",   category: "Marketing", type: "Full-time",  logo: "IM", description: "Build and lead a content engine that generates demand for a B2B software company. From editorial calendar to thought leadership, you own it all.", requirements: ["B2B content strategy","SEO-driven writing","Team management","Marketing automation","Analytics & reporting"], posted: "2 days ago", featured: false },
  { id: 24, title: "Social Media Manager",              company: "Buzz Digital",          location: "Miami, FL",         salary: "$55k–$70k",   category: "Marketing", type: "Full-time",  logo: "BD", description: "Build vibrant communities on Instagram, TikTok, LinkedIn, and X for a fast-growing DTC brand. Creative instincts meet analytical precision.", requirements: ["Multi-platform strategy","Content creation & scheduling","Community management","Influencer partnerships","Analytics reporting"], posted: "5 days ago", featured: false },
  { id: 25, title: "Email Marketing Specialist",        company: "Mailerbox Co.",         location: "Austin, TX",        salary: "$60k–$78k",   category: "Marketing", type: "Full-time",  logo: "MX", description: "Design, write, and optimize email campaigns that drive revenue for an e-commerce brand with a 500k subscriber list.", requirements: ["Klaviyo or HubSpot","Segmentation & automation","Copywriting","A/B testing","Revenue attribution"], posted: "4 days ago", featured: false },
  { id: 26, title: "Performance Marketing Analyst",     company: "AdPulse Agency",        location: "Chicago, IL",       salary: "$65k–$85k",   category: "Marketing", type: "Full-time",  logo: "AP", description: "Manage and optimize paid media budgets across Google, Meta, and TikTok for a diverse client portfolio. ROAS is your north star.", requirements: ["Google Ads certified","Meta Ads Manager","Attribution modelling","Excel / Google Sheets","Client reporting"], posted: "6 days ago", featured: false },
  { id: 27, title: "Brand Strategist",                  company: "Narrative Studio",      location: "Los Angeles, CA",   salary: "$80k–$100k",  category: "Marketing", type: "Full-time",  logo: "NS", description: "Define and evolve brand positioning for consumer tech companies. You turn business challenges into compelling brand narratives.", requirements: ["Brand positioning frameworks","Consumer research","Competitive analysis","Presentation skills","Agency or startup experience"], posted: "1 week ago",  featured: false },
  { id: 28, title: "Demand Generation Manager",        company: "PipelineX",             location: "Remote",            salary: "$95k–$120k",  category: "Marketing", type: "Full-time",  logo: "PX", description: "Build the pipeline engine for an enterprise SaaS company. You'll orchestrate campaigns across inbound, outbound, events, and ABM.", requirements: ["HubSpot / Marketo","ABM strategy","SalesForce CRM","Webinars & events","Marketing ops"], posted: "2 days ago", featured: true  },

  // ── Writing ───────────────────────────────────────────────
  { id: 29, title: "Senior Technical Writer",           company: "DocuForge",             location: "Remote",            salary: "$80k–$100k",  category: "Writing",   type: "Full-time",  logo: "DF", description: "Create best-in-class developer documentation, API references, and user guides for a developer-tools startup. You make complex things simple.", requirements: ["Developer docs experience","API documentation","Markdown & docs-as-code","Interviewing engineers","Docs site tooling (Docusaurus, Mintlify)"], posted: "3 days ago", featured: true  },
  { id: 30, title: "Copywriter",                        company: "Wordsmith Agency",      location: "New York, NY",      salary: "$65k–$85k",   category: "Writing",   type: "Full-time",  logo: "WA", description: "Write compelling copy across ads, landing pages, email, and brand campaigns for an eclectic mix of B2C clients. Voice and wit matter here.", requirements: ["Advertising copywriting","Landing page CRO","Brand voice development","Concepting with designers","Portfolio of work"], posted: "1 day ago",  featured: false },
  { id: 31, title: "Content Writer (SaaS)",             company: "BlogPro Inc.",          location: "Remote",            salary: "$50k–$65k",   category: "Writing",   type: "Full-time",  logo: "BI", description: "Produce high-quality long-form blog content, case studies, and white papers for a growing SaaS content marketing operation.", requirements: ["SaaS content writing","SEO best practices","Research & sourcing","CMS proficiency","2+ years experience"], posted: "4 days ago", featured: false },
  { id: 32, title: "UX Writer",                         company: "ClearPath Design",      location: "San Francisco, CA", salary: "$90k–$115k",  category: "Writing",   type: "Full-time",  logo: "CP", description: "Write microcopy and UI strings for a complex fintech product. You ensure every word in the product earns its place.", requirements: ["UX writing portfolio","Figma collaboration","Conversational design","Accessibility language","User research literacy"], posted: "2 days ago", featured: false },
  { id: 33, title: "Scriptwriter / Video Producer",     company: "Lens & Letter Co.",     location: "Remote",            salary: "$60k–$78k",   category: "Writing",   type: "Contract",   logo: "LL", description: "Write scripts for explainer videos, YouTube content, and branded documentaries. You think visually and write with rhythm.", requirements: ["Video scriptwriting","Storyboard literacy","Interviewing skills","Client briefs","Deadline-driven pace"], posted: "5 days ago", featured: false },
  { id: 34, title: "Grant Writer",                      company: "ImpactFirst Nonprofit", location: "Washington, D.C.",  salary: "$60k–$75k",   category: "Writing",   type: "Full-time",  logo: "IF", description: "Research and write compelling grant proposals to secure funding for education and health equity programs.", requirements: ["Grant writing portfolio","Nonprofit sector knowledge","Research skills","Attention to detail","Deadline management"], posted: "1 week ago",  featured: false },
  { id: 35, title: "Editorial Director",                company: "Beacon Publishing",     location: "Boston, MA",        salary: "$100k–$125k", category: "Writing",   type: "Full-time",  logo: "BC", description: "Lead an editorial team producing thought-leadership content across digital and print channels for a major publishing brand.", requirements: ["Editorial leadership","Content strategy","Managing editors","Editorial calendar","Publishing tools"], posted: "6 days ago", featured: false },
  { id: 36, title: "Social Media Copywriter",           company: "Hype Creative",         location: "Remote",            salary: "$50k–$65k",   category: "Writing",   type: "Full-time",  logo: "HC", description: "Write snappy, on-brand copy for social media posts, stories, and ad creatives across multiple brand accounts.", requirements: ["Social copy experience","Platform-specific tone","Trend awareness","Fast iteration","Content scheduling tools"], posted: "3 days ago", featured: false },

  // ── Business ──────────────────────────────────────────────
  { id: 37, title: "Product Manager",                   company: "Launchpad Labs",        location: "San Francisco, CA", salary: "$125k–$155k", category: "Business",  type: "Full-time",  logo: "LP", description: "Drive roadmap and strategy for a core product with 200k+ daily active users. You synthesize data, customer insights, and business goals into a clear vision.", requirements: ["Product roadmapping","Stakeholder alignment","Data analysis (SQL)","Agile/Scrum","B2C or B2B SaaS experience"], posted: "1 day ago",  featured: true  },
  { id: 38, title: "Business Analyst",                  company: "Meridian Consulting",   location: "Chicago, IL",       salary: "$75k–$95k",   category: "Business",  type: "Full-time",  logo: "MR", description: "Analyze business processes and data to drive strategic decisions for Fortune 500 clients. You turn numbers into narratives.", requirements: ["Business process analysis","SQL & Excel","Requirements gathering","Stakeholder workshops","Presentation skills"], posted: "2 days ago", featured: false },
  { id: 39, title: "Operations Manager",                company: "FlowWorks",             location: "Austin, TX",        salary: "$80k–$100k",  category: "Business",  type: "Full-time",  logo: "FW", description: "Build and optimize the operational backbone of a 200-person company. Processes, vendors, facilities, and cross-functional coordination are your domain.", requirements: ["Operations experience","Process improvement","Vendor management","Budget oversight","Cross-functional leadership"], posted: "3 days ago", featured: false },
  { id: 40, title: "Financial Analyst",                 company: "Summit Capital",        location: "New York, NY",      salary: "$85k–$110k",  category: "Business",  type: "Full-time",  logo: "SC", description: "Model financial performance, conduct valuations, and support deal execution for a boutique investment firm.", requirements: ["Financial modeling (DCF, LBO)","Excel & PowerPoint","Accounting fundamentals","CFA progress preferred","Analytical mindset"], posted: "4 days ago", featured: false },
  { id: 41, title: "HR Business Partner",               company: "PeopleFirst Inc.",      location: "Remote",            salary: "$85k–$105k",  category: "Business",  type: "Full-time",  logo: "PE", description: "Partner with senior leadership to build a high-performance culture. You'll lead talent strategy, performance management, and organizational design.", requirements: ["HRBP experience","Talent management","Labor law knowledge","Coaching & facilitation","HRIS systems"], posted: "5 days ago", featured: false },
  { id: 42, title: "Strategy Consultant",               company: "Vantage Advisory",      location: "Boston, MA",        salary: "$110k–$140k", category: "Business",  type: "Full-time",  logo: "VA", description: "Advise C-suite clients on growth strategy, market entry, and organizational transformation. High-impact projects, fast learning curve.", requirements: ["Management consulting","Market analysis","Executive communication","MBA preferred","Problem structuring"], posted: "1 week ago",  featured: false },
  { id: 43, title: "Account Executive (SaaS)",          company: "CloseLoop CRM",         location: "Remote",            salary: "$70k + OTE $130k", category: "Business", type: "Full-time", logo: "CX", description: "Own a patch of SMB & mid-market accounts and close deals for a fast-growing sales CRM. High energy, high reward.", requirements: ["SaaS sales experience","CRM proficiency","Demo & discovery calls","Quota attainment history","Prospecting skills"], posted: "2 days ago", featured: false },
  { id: 44, title: "Customer Success Manager",          company: "RetainIQ",              location: "Denver, CO",        salary: "$70k–$90k",   category: "Business",  type: "Full-time",  logo: "RI", description: "Manage a portfolio of 50+ SaaS accounts, driving adoption, retention, and expansion revenue. Your customers love you.", requirements: ["CSM experience","Account management","Product training","Renewal negotiation","Churn risk management"], posted: "3 days ago", featured: false },
  { id: 45, title: "Supply Chain Analyst",              company: "GlobalFlow Logistics",  location: "Houston, TX",       salary: "$65k–$85k",   category: "Business",  type: "Full-time",  logo: "GL", description: "Optimize inventory, forecasting, and supplier relationships for a global manufacturing company with complex supply networks.", requirements: ["Supply chain fundamentals","ERP systems (SAP)","Demand forecasting","Excel & Power BI","Lean / Six Sigma preferred"], posted: "6 days ago", featured: false },
  { id: 46, title: "Project Manager (PMP)",             company: "Construct & Co.",       location: "Los Angeles, CA",   salary: "$80k–$105k",  category: "Business",  type: "Full-time",  logo: "CC", description: "Lead cross-functional projects from inception to delivery for a mid-size construction and real-estate development company.", requirements: ["PMP certification","MS Project or Smartsheet","Budget tracking","Risk management","Stakeholder communication"], posted: "4 days ago", featured: false },
  { id: 47, title: "Chief of Staff",                    company: "Orion Technologies",    location: "San Francisco, CA", salary: "$120k–$150k", category: "Business",  type: "Full-time",  logo: "OT", description: "Serve as a force-multiplier for the CEO: own strategic initiatives, executive communications, and cross-company alignment.", requirements: ["Executive experience","Exceptional communication","Data analysis","High autonomy","Startup environment preferred"], posted: "5 days ago", featured: false },
  { id: 48, title: "Legal Counsel (Tech)",              company: "LexBridge",             location: "New York, NY",      salary: "$130k–$165k", category: "Business",  type: "Full-time",  logo: "LB", description: "In-house counsel for a Series C tech startup. Cover commercial contracts, privacy law, employment, and IP.", requirements: ["JD & bar admission","Tech contracts","Privacy (GDPR/CCPA)","IP law basics","Startup pace"], posted: "1 week ago",  featured: false },
  { id: 49, title: "Partnerships Manager",              company: "Nexus Growth Co.",      location: "Remote",            salary: "$85k–$110k",  category: "Business",  type: "Full-time",  logo: "NG", description: "Identify, negotiate, and manage strategic partnerships that drive distribution and revenue for a high-growth marketplace.", requirements: ["Partnership development","Contract negotiation","Cross-functional coordination","CRM usage","Relationship management"], posted: "2 days ago", featured: false },
  { id: 50, title: "Venture Capital Analyst",           company: "Frontier Fund",         location: "New York, NY",      salary: "$90k–$115k",  category: "Business",  type: "Full-time",  logo: "FF", description: "Source and evaluate investment opportunities in early-stage tech startups. Conduct due diligence, build models, and support portfolio companies.", requirements: ["Financial modeling","Startup ecosystem knowledge","Investment thesis development","Deal sourcing","MBA or relevant experience"], posted: "3 days ago", featured: true  },
  // Bonus jobs
  { id: 51, title: "React Native Developer",            company: "MobileFirst Labs",      location: "Remote",            salary: "$95k–$120k",  category: "IT",        type: "Full-time",  logo: "MF", description: "Build cross-platform mobile apps with React Native for iOS and Android. Work on a consumer app with 1M+ users.", requirements: ["React Native","Redux or Zustand","Native modules","App store deployment","Performance optimization"], posted: "1 day ago",  featured: false },
  { id: 52, title: "Illustrator / Visual Artist",       company: "Canvas Collective",     location: "Remote",            salary: "$55k–$75k",   category: "Design",    type: "Contract",   logo: "CV", description: "Create original illustrations for editorial, brand, and publishing clients. Your distinctive style sets you apart.", requirements: ["Digital illustration","Procreate or Adobe Illustrator","Style versatility","Client briefs","Deadline adherence"], posted: "5 days ago", featured: false },
  { id: 53, title: "Podcast Producer / Editor",         company: "SoundCraft Studios",    location: "Remote",            salary: "$50k–$68k",   category: "Writing",   type: "Full-time",  logo: "SS", description: "Produce, edit, and publish podcast episodes for a network of B2B and consumer shows. Audio storytelling is your craft.", requirements: ["Audio editing (Adobe Audition/Descript)","Podcast production","Show notes writing","Guest coordination","Distribution platforms"], posted: "4 days ago", featured: false },
  { id: 54, title: "PR & Communications Manager",       company: "Amplify PR",            location: "Los Angeles, CA",   salary: "$75k–$95k",   category: "Marketing", type: "Full-time",  logo: "AM", description: "Drive media coverage and executive thought leadership for a portfolio of tech and lifestyle brands. Relationships with top-tier journalists are your edge.", requirements: ["Media relations","Press releases","Crisis communications","Executive profiling","Measurement & reporting"], posted: "6 days ago", featured: false },
  { id: 55, title: "Data Scientist",                    company: "Insight Analytics Co.", location: "Seattle, WA",       salary: "$125k–$155k", category: "IT",        type: "Full-time",  logo: "IA", description: "Turn raw data into revenue-generating insights for a fast-growing e-commerce platform. Python, statistics, and storytelling are your toolkit.", requirements: ["Python (pandas, scikit-learn)","Statistical modeling","SQL","Data visualization","Business acumen"], posted: "1 day ago",  featured: true  },
];

// ── Shared state ────────────────────────────────────────────
const STATE = {
  jobs: [],
  savedJobs: new Set(),
  appliedJobs: new Set(),
};

// ── Bootstrap ───────────────────────────────────────────────
function initState() {
  // Load from localStorage
  const stored = localStorage.getItem("hireflow_jobs");
  const saved  = localStorage.getItem("hireflow_saved");
  const applied = localStorage.getItem("hireflow_applied");

  STATE.jobs = stored ? JSON.parse(stored) : [...JOBS_DATA];
  STATE.savedJobs   = saved   ? new Set(JSON.parse(saved))   : new Set();
  STATE.appliedJobs = applied ? new Set(JSON.parse(applied)) : new Set();
}

function persistJobs()    { localStorage.setItem("hireflow_jobs",    JSON.stringify(STATE.jobs)); }
function persistSaved()   { localStorage.setItem("hireflow_saved",   JSON.stringify([...STATE.savedJobs])); }
function persistApplied() { localStorage.setItem("hireflow_applied", JSON.stringify([...STATE.appliedJobs])); }

// ── Helpers ─────────────────────────────────────────────────
function getJobById(id) { return STATE.jobs.find(j => j.id === Number(id)); }

function toggleSave(id) {
  id = Number(id);
  if (STATE.savedJobs.has(id)) STATE.savedJobs.delete(id);
  else STATE.savedJobs.add(id);
  persistSaved();
}

function applyToJob(id) {
  id = Number(id);
  STATE.appliedJobs.add(id);
  persistApplied();
}

function addJob(jobData) {
  const id = STATE.jobs.length ? Math.max(...STATE.jobs.map(j => j.id)) + 1 : 1;
  const job = { id, ...jobData, posted: "Just now", featured: false, logo: jobData.company.slice(0,2).toUpperCase(), description: jobData.description || "See full details on the job listing page.", requirements: jobData.requirements || [] };
  STATE.jobs.unshift(job);
  persistJobs();
  return job;
}

function deleteJob(id) {
  STATE.jobs = STATE.jobs.filter(j => j.id !== Number(id));
  persistJobs();
}

function updateJob(id, updates) {
  const idx = STATE.jobs.findIndex(j => j.id === Number(id));
  if (idx > -1) { STATE.jobs[idx] = { ...STATE.jobs[idx], ...updates }; persistJobs(); }
}

// ── Filter helpers ───────────────────────────────────────────
function filterJobs({ search = "", category = "All", salary = "All" } = {}) {
  return STATE.jobs.filter(j => {
    const matchSearch = !search || j.title.toLowerCase().includes(search.toLowerCase()) || j.company.toLowerCase().includes(search.toLowerCase()) || j.location.toLowerCase().includes(search.toLowerCase());
    const matchCat    = category === "All" || j.category === category;
    const matchSalary = salary === "All" || salaryInRange(j.salary, salary);
    return matchSearch && matchCat && matchSalary;
  });
}

function salaryInRange(salaryStr, range) {
  const nums = salaryStr.replace(/[^0-9–]/g, "").split("–").map(n => parseInt(n.replace(/k/, "")) * 1000);
  const avg = nums.reduce((a, b) => a + b, 0) / nums.length;
  if (range === "0-60000")   return avg < 60000;
  if (range === "60000-100000") return avg >= 60000 && avg < 100000;
  if (range === "100000+")   return avg >= 100000;
  return true;
}

// ── AI Suggestions ───────────────────────────────────────────
const SKILL_MAP = {
  "JavaScript":  ["IT"],
  "Python":      ["IT"],
  "React":       ["IT"],
  "Node.js":     ["IT"],
  "Figma":       ["Design"],
  "Illustration":["Design"],
  "Photoshop":   ["Design"],
  "SEO":         ["Marketing"],
  "Paid Ads":    ["Marketing"],
  "Copywriting": ["Writing", "Marketing"],
  "Content Writing": ["Writing", "Marketing"],
  "Excel":       ["Business"],
  "SQL":         ["IT", "Business"],
  "Strategy":    ["Business"],
  "Sales":       ["Business"],
  "Finance":     ["Business"],
};

function suggestJobs(skill) {
  const cats = SKILL_MAP[skill] || ["IT"];
  return STATE.jobs.filter(j => cats.includes(j.category)).slice(0, 4);
}

// ── Dark mode ────────────────────────────────────────────────
function initDarkMode() {
  const stored = localStorage.getItem("hireflow_dark");
  if (stored === "true") document.documentElement.classList.add("dark");
  updateDarkToggle();
}

function toggleDarkMode() {
  document.documentElement.classList.toggle("dark");
  const isDark = document.documentElement.classList.contains("dark");
  localStorage.setItem("hireflow_dark", isDark);
  updateDarkToggle();
}

function updateDarkToggle() {
  const btn = document.getElementById("darkToggle");
  if (!btn) return;
  const isDark = document.documentElement.classList.contains("dark");
  btn.innerHTML = isDark
    ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
    : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
}

// ── Job card HTML builder ────────────────────────────────────
function buildJobCard(job, compact = false) {
  const isSaved   = STATE.savedJobs.has(job.id);
  const isApplied = STATE.appliedJobs.has(job.id);
  const catColor  = { IT: "#2563EB", Design: "#7C3AED", Marketing: "#EA580C", Writing: "#059669", Business: "#0891B2" }[job.category] || "#2563EB";

  return `
  <div class="job-card ${job.featured ? "featured" : ""}" data-id="${job.id}">
    <div class="card-header">
      <div class="company-logo" style="background:${catColor}22;color:${catColor}">${job.logo}</div>
      <div class="card-meta">
        <span class="job-type">${job.type}</span>
        <button class="save-btn ${isSaved ? "saved" : ""}" onclick="handleSave(${job.id}, this)" title="${isSaved ? "Unsave" : "Save"}">
          <svg viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
        </button>
      </div>
    </div>
    <h3 class="job-title"><a href="job.html?id=${job.id}">${job.title}</a></h3>
    <p class="company-name">${job.company}</p>
    <div class="job-tags">
      <span class="tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>${job.location}</span>
      <span class="tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>${job.salary}</span>
    </div>
    ${compact ? "" : `<p class="job-desc">${job.description?.substring(0, 100)}…</p>`}
    <div class="card-footer">
      <span class="category-tag" style="background:${catColor}18;color:${catColor}">${job.category}</span>
      <div class="card-actions">
        <span class="posted-time">${job.posted}</span>
        ${isApplied
          ? `<button class="btn btn-applied" disabled>✓ Applied</button>`
          : `<a href="job.html?id=${job.id}" class="btn btn-primary">View Job</a>`}
      </div>
    </div>
  </div>`;
}

// ── Nav active state ─────────────────────────────────────────
function markActiveNav() {
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach(a => {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });
}

// ── Toast ────────────────────────────────────────────────────
function showToast(msg, type = "success") {
  let toast = document.getElementById("toast");
  if (!toast) { toast = document.createElement("div"); toast.id = "toast"; document.body.appendChild(toast); }
  toast.textContent = msg;
  toast.className = `toast toast-${type} show`;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove("show"), 3000);
}

// ── Global save handler (used by cards) ─────────────────────
function handleSave(id, btn) {
  toggleSave(id);
  const isSaved = STATE.savedJobs.has(Number(id));
  btn.classList.toggle("saved", isSaved);
  btn.querySelector("svg").setAttribute("fill", isSaved ? "currentColor" : "none");
  showToast(isSaved ? "Job saved!" : "Removed from saved");
}

// ── Init on every page ───────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  initState();
  initDarkMode();
  markActiveNav();

  const darkBtn = document.getElementById("darkToggle");
  if (darkBtn) darkBtn.addEventListener("click", toggleDarkMode);

  // Mobile nav
  const burger = document.getElementById("burger");
  const navMenu = document.getElementById("navMenu");
  if (burger && navMenu) {
    burger.addEventListener("click", () => {
      navMenu.classList.toggle("open");
      burger.classList.toggle("open");
    });
  }
});
