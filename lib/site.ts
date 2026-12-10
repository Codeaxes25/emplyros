export const site = {
  name: "EmplyrOS",
  url: "https://emplyros.in",
  email: "business@emplyr.in",
  phone: "+919899124215",
  description:
    "EmplyrOS brings HRMS workflows and people intelligence together, with scope across employee management, payroll, attendance, recruitment and the employee lifecycle.",
};

export const marketRegions = [
  {
    slug: "tamil-nadu",
    name: "Tamil Nadu",
    cities: ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli"],
    summary: "AI-assisted hiring and connected people workflows for teams across Tamil Nadu.",
  },
  {
    slug: "maharashtra",
    name: "Maharashtra",
    cities: ["Mumbai", "Pune", "Nagpur"],
    summary: "Structured recruitment and people intelligence for organisations across Maharashtra.",
  },
  {
    slug: "karnataka",
    name: "Karnataka",
    cities: ["Bengaluru", "Mysuru", "Mangaluru"],
    summary: "Recruitment, skills, and workforce context for teams across Karnataka.",
  },
  {
    slug: "telangana",
    name: "Telangana",
    cities: ["Hyderabad", "Warangal"],
    summary: "Connected hiring and people operations for growing teams across Telangana.",
  },
  {
    slug: "kerala",
    name: "Kerala",
    cities: ["Kochi", "Thiruvananthapuram", "Kozhikode"],
    summary: "People intelligence for organisations building teams across Kerala.",
  },
  {
    slug: "andhra-pradesh",
    name: "Andhra Pradesh",
    cities: ["Visakhapatnam", "Vijayawada", "Tirupati"],
    summary: "AI-assisted recruitment and people workflows for teams across Andhra Pradesh.",
  },
] as const;

export const systems = [
  {
    slug: "acquire",
    name: "Hirenza",
    label: "Available",
    short: "AI-powered recruitment and onboarding intelligence",
    accent: "#6957D9",
  },
  {
    slug: "engage",
    name: "Cultiva",
    label: "In development",
    short: "Culture, sentiment and employee retention intelligence",
    accent: "#E06A8D",
  },
  {
    slug: "grow",
    name: "Skillory",
    label: "In development",
    short: "Skills, performance and career development intelligence",
    accent: "#3A9D90",
  },
  {
    slug: "foresight",
    name: "Worklume",
    label: "In development",
    short: "Workforce strategy, planning and people analytics",
    accent: "#4E82C6",
  },
  {
    slug: "knowledge",
    name: "Knowvia",
    label: "In development",
    short: "Organisational memory and shared company knowledge",
    accent: "#D49A42",
  },
  {
    slug: "trust",
    name: "Trustora",
    label: "In development",
    short: "Governance, privacy, access control and human oversight",
    accent: "#7A6DB1",
  },
] as const;

export const solutions = [
  { slug: "startups", name: "Startups", summary: "Build hiring and people practices that scale with your team." },
  { slug: "small-businesses", name: "Small Businesses", summary: "Replace disconnected people tasks with practical intelligence." },
  { slug: "enterprises", name: "Enterprises", summary: "Create consistency, governance and visibility across organisations." },
  { slug: "hr-teams", name: "HR Teams", summary: "Give people teams a connected operating context." },
  { slug: "talent-acquisition", name: "Talent Acquisition", summary: "Move from manual screening to structured, consistent hiring." },
  { slug: "people-leaders", name: "People Leaders", summary: "Turn people signals into focused, informed decisions." },
] as const;

export const industrySolutions = [
  {
    slug: "technology-saas",
    name: "Technology & SaaS",
    summary: "Build and scale distributed product teams with consistent hiring and people workflows.",
    description: "Technology and SaaS companies often hire across specialised roles, locations and fast-changing team plans. EmplyrOS helps teams organise recruitment and workforce context without losing sight of human judgement.",
    benefits: [
      { title: "Hire for specialised skills", description: "Use role-specific criteria to keep screening focused on relevant experience, skills and evidence." },
      { title: "Coordinate distributed hiring", description: "Keep role requirements, candidate progress and interview feedback connected across teams and locations." },
      { title: "Plan for changing priorities", description: "Bring hiring needs and workforce information into a clearer operating context as the company grows." },
    ],
    keywords: ["HR software for technology companies", "SaaS HR software India", "HRMS for IT companies"],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    summary: "Coordinate hiring and people operations across plants, shifts and central teams.",
    description: "Manufacturers balance frontline and specialist hiring, multiple sites and operational workforce needs. EmplyrOS provides a more structured way to organise people workflows while keeping local teams and central HR aligned.",
    benefits: [
      { title: "Structure high-volume hiring", description: "Define consistent role requirements and evaluate applicants against job-related criteria." },
      { title: "Connect site and central teams", description: "Keep hiring progress and workforce context easier to share across plants and offices." },
      { title: "Support varied workforce needs", description: "Organise workflows for frontline, technical and corporate roles without forcing every team into one process." },
    ],
    keywords: ["HR software for manufacturing", "manufacturing HRMS India", "factory workforce management software"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    summary: "Support structured recruitment for clinical, operational and administrative teams.",
    description: "Healthcare organisations recruit across clinical and non-clinical roles where requirements, credentials and team coordination matter. EmplyrOS helps HR teams keep role criteria and hiring decisions organised, with people accountable for final decisions.",
    benefits: [
      { title: "Clarify role requirements", description: "Keep qualifications, experience and role-specific criteria visible during candidate review." },
      { title: "Coordinate across departments", description: "Create a connected view of hiring activity across clinical, care and support teams." },
      { title: "Keep decisions accountable", description: "Use structured information to support recruiter judgement rather than replace it." },
    ],
    keywords: ["healthcare HR software India", "hospital recruitment software", "HRMS for healthcare teams"],
  },
  {
    slug: "retail-ecommerce",
    name: "Retail & E-commerce",
    summary: "Manage repeatable hiring workflows across stores, fulfilment and digital teams.",
    description: "Retail and e-commerce organisations often need to recruit across locations, seasonal peaks and different job families. EmplyrOS helps teams make requirements clearer and keep candidate workflows coordinated as demand changes.",
    benefits: [
      { title: "Prepare for hiring peaks", description: "Reuse clear role criteria and keep high-volume recruitment steps organised." },
      { title: "Coordinate multi-location hiring", description: "Give central and local teams a shared view of roles, applicants and next steps." },
      { title: "Hire across diverse job families", description: "Adapt screening workflows for store, fulfilment, customer support and digital roles." },
    ],
    keywords: ["retail HR software India", "ecommerce recruitment software", "HRMS for retail companies"],
  },
  {
    slug: "financial-services",
    name: "Financial Services",
    summary: "Bring structure and reviewability to hiring across specialist financial teams.",
    description: "Financial services firms hire for specialist, customer-facing and operational roles that can involve distinct requirements. EmplyrOS helps teams organise consistent, role-relevant evaluation and keep people responsible for hiring decisions.",
    benefits: [
      { title: "Make role criteria explicit", description: "Align reviewers on relevant skills, experience and responsibilities before screening begins." },
      { title: "Keep reviews consistent", description: "Organise candidate evidence and feedback in a repeatable workflow across teams." },
      { title: "Support accountable decisions", description: "Help hiring teams review structured information while preserving human oversight." },
    ],
    keywords: ["financial services HR software", "bank recruitment software India", "HRMS for finance companies"],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    summary: "Match consulting, agency and services teams with the talent and skills they need.",
    description: "Professional services organisations depend on people with the right expertise, client-facing skills and delivery experience. EmplyrOS helps recruiters and people teams organise role requirements and candidate evaluation as client and project needs evolve.",
    benefits: [
      { title: "Define capability by role", description: "Bring required expertise, delivery experience and communication skills into clear criteria." },
      { title: "Coordinate hiring with demand", description: "Keep hiring priorities connected to changing client work and team capacity." },
      { title: "Review evidence consistently", description: "Give interviewers a shared structure for discussing role-related candidate evidence." },
    ],
    keywords: ["professional services HR software", "consulting recruitment software India", "HRMS for service companies"],
  },
] as const;

export const professionSolutions = [
  {
    slug: "hr-teams",
    name: "HR Teams",
    summary: "Connect day-to-day people workflows and make team priorities easier to coordinate.",
    description: "HR teams manage requests and decisions across recruitment, onboarding and employee operations. EmplyrOS helps teams bring people workflows into a clearer shared context, starting with the processes that matter most.",
    benefits: [
      { title: "Reduce fragmented workflows", description: "Keep role requirements, candidate progress and hiring feedback easier to find and coordinate." },
      { title: "Create repeatable processes", description: "Use clear steps and criteria to help teams follow consistent practices across roles." },
      { title: "Keep people at the centre", description: "Use software to organise information while HR professionals retain control of decisions." },
    ],
    keywords: ["HR software for HR teams", "HR team workflow software India", "people operations platform"],
  },
  {
    slug: "talent-acquisition",
    name: "Talent Acquisition",
    summary: "Move from scattered screening to structured, collaborative hiring decisions.",
    description: "Talent acquisition teams coordinate job requirements, candidate reviews and interviewer feedback across multiple open roles. EmplyrOS helps recruiters structure those steps so the team can focus on relevant evidence and timely decisions.",
    benefits: [
      { title: "Start with a clear role rubric", description: "Translate job requirements into editable, role-related screening criteria." },
      { title: "Keep candidate reviews connected", description: "Coordinate outreach, interview stages and feedback in a consistent workflow." },
      { title: "Shortlist with context", description: "Compare evidence against role needs while keeping hiring decisions with your team." },
    ],
    keywords: ["talent acquisition software India", "AI recruitment software for recruiters", "candidate screening platform"],
  },
  {
    slug: "people-leaders",
    name: "People Leaders",
    summary: "Give people leaders clearer context for workforce and organisational decisions.",
    description: "People leaders need a reliable view of hiring priorities and team needs to guide organisational growth. EmplyrOS helps bring people information together so leaders can ask better questions and make informed, human-led decisions.",
    benefits: [
      { title: "See priorities more clearly", description: "Connect hiring activity and people workflows to the organisation's current needs." },
      { title: "Align teams around evidence", description: "Give stakeholders shared context for discussing talent and workforce decisions." },
      { title: "Support responsible growth", description: "Use structured information to inform decisions without presenting software as a substitute for leadership." },
    ],
    keywords: ["people leadership software", "people intelligence for HR leaders", "workforce planning for people leaders"],
  },
  {
    slug: "founders",
    name: "Founders & Business Owners",
    summary: "Build practical people processes early and scale them as the business grows.",
    description: "Founders and business owners often balance hiring with many other priorities. EmplyrOS helps make recruitment steps clearer and more repeatable, without requiring teams to begin with a complex HR transformation.",
    benefits: [
      { title: "Clarify each hire", description: "Agree on role needs and evaluation criteria before the hiring process gets busy." },
      { title: "Share hiring responsibilities", description: "Keep interviewers and decision-makers aligned on progress and candidate feedback." },
      { title: "Build processes that can grow", description: "Start with focused workflows that can support more roles and teams over time." },
    ],
    keywords: ["HR software for founders India", "startup hiring software", "HRMS for business owners"],
  },
  {
    slug: "operations-managers",
    name: "Operations Managers",
    summary: "Coordinate workforce requirements and hiring hand-offs across operational teams.",
    description: "Operations managers work close to changing capacity and delivery needs, while hiring involves multiple stakeholders. EmplyrOS helps connect role requirements and recruitment progress so teams can coordinate next steps with HR.",
    benefits: [
      { title: "Describe frontline role needs", description: "Help hiring teams understand the practical responsibilities and skills needed on the ground." },
      { title: "Improve hiring hand-offs", description: "Keep managers and recruiters aligned on review steps, feedback and ownership." },
      { title: "Coordinate across locations", description: "Use consistent information to support hiring across teams, sites and shifts." },
    ],
    keywords: ["workforce software for operations managers", "operations hiring software India", "frontline workforce HRMS"],
  },
  {
    slug: "recruitment-agencies",
    name: "Recruitment Agencies",
    summary: "Keep role requirements and candidate evaluation structured across client searches.",
    description: "Recruitment agencies manage multiple searches and client expectations at once. EmplyrOS helps recruiters organise role criteria and candidate evidence so progress and recommendations are easier to discuss with clients.",
    benefits: [
      { title: "Capture client requirements", description: "Turn a brief into clear, role-specific criteria recruiters can use during screening." },
      { title: "Keep candidate reviews focused", description: "Organise experience and skills against the needs of each search." },
      { title: "Communicate recommendations clearly", description: "Share structured, job-related context to support client conversations and decisions." },
    ],
    keywords: ["recruitment agency software India", "recruiter candidate screening platform", "staffing agency HR software"],
  },
] as const;

export const useCases = [
  { slug: "ai-recruitment", name: "AI Recruitment", summary: "Build a faster, more consistent recruitment process." },
  { slug: "resume-screening", name: "Resume Screening", summary: "Structure candidate information and compare relevant skills." },
  { slug: "employee-retention", name: "Employee Retention", summary: "Understand the signals that can indicate attrition risk." },
  { slug: "employee-engagement", name: "Employee Engagement", summary: "Bring employee sentiment and feedback into one context." },
  { slug: "workforce-planning", name: "Workforce Planning", summary: "Connect workforce needs with business priorities." },
  { slug: "people-analytics", name: "People Analytics", summary: "Create clarity from fragmented people information." },
  { slug: "skills-intelligence", name: "Skills Intelligence", summary: "Understand capability across roles, teams and programmes." },
  { slug: "organisational-knowledge", name: "Organisational Knowledge", summary: "Preserve decisions, policies and institutional memory." },
] as const;
