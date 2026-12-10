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

export const blogArticles = [
  {
    slug: "what-is-people-intelligence",
    title: "What Is People Intelligence?",
    summary: "A practical definition of people intelligence and how it differs from simply collecting HR data.",
    intro: "People intelligence is the careful use of relevant workforce and organisational context to help people make better-informed decisions. It connects information to a real question, while keeping interpretation and accountability visible.",
    sections: [
      { heading: "Start with a decision, not a dashboard", body: "A useful people insight begins with a question: where is hiring getting stuck, what capability does a team need, or which employee process needs attention? The question helps determine which information is relevant and what should remain out of scope." },
      { heading: "Connect context responsibly", body: "A headcount figure, survey response or skills profile rarely explains itself. Teams need definitions, timing, ownership and the surrounding organisational context to interpret information carefully." },
      { heading: "Keep people accountable", body: "Analysis can inform a conversation, but it should not silently become an instruction. Make the evidence, limitations and decision owner clear, especially when an action could affect an employee or candidate." },
    ],
  },
  {
    slug: "how-ai-is-transforming-recruitment-in-india",
    title: "How AI Is Transforming Recruitment in India",
    summary: "Where AI-assisted hiring can support recruiters, and the checks that keep hiring decisions accountable.",
    intro: "Recruitment teams in India work across varied role types, locations and applicant volumes. AI-assisted tools can help organise repetitive steps, but useful adoption starts by identifying the workflow and keeping human review at the centre.",
    sections: [
      { heading: "Focus automation on repeatable work", body: "Drafting role content, organising candidate information and coordinating stages are possible areas to assess. Teams should confirm that the tool fits the actual process and does not add another disconnected step." },
      { heading: "Use job-related criteria", body: "Define relevant skills and experience before screening. Review whether the criteria are necessary for the role and whether the system presents evidence in a way recruiters can inspect." },
      { heading: "Measure quality, not just speed", body: "Consider consistency, candidate communication, recruiter workload and review quality alongside time. Keep a route for recruiters to question outputs and make the final progression decision." },
    ],
  },
  {
    slug: "ai-resume-screening-how-it-works",
    title: "AI Resume Screening: How It Works",
    summary: "Understand parsing, role matching and recruiter review in a responsible resume-screening workflow.",
    intro: "Resume-screening software typically extracts information from application documents and organises it against role criteria. The result is a starting point for human review, not a complete account of a candidate's ability.",
    sections: [
      { heading: "Prepare clear role criteria", body: "Separate essential qualifications from preferences and write criteria in job-related terms. Criteria that are vague or unrelated to the work can make screening less useful." },
      { heading: "Treat extracted information as fallible", body: "Resume formats, language and career histories vary. Recruiters should be able to inspect source information, correct extraction errors and consider relevant context not captured by a structured field." },
      { heading: "Keep review and communication human", body: "Use the organised view to support consistent discussion. Provide appropriate candidate communication, retain human ownership of progression and periodically check the process for unfair outcomes." },
    ],
  },
  {
    slug: "traditional-hr-software-vs-people-intelligence",
    title: "Traditional HR Software vs People Intelligence",
    summary: "Compare operational record-keeping with a context-led approach to people decisions.",
    intro: "HR software can record transactions and support administrative workflows. People intelligence builds on relevant information by connecting it to the questions, context and decisions that teams need to handle.",
    sections: [
      { heading: "Systems of record are foundational", body: "Accurate employee records, payroll data and leave processes are essential operational capabilities. A people-intelligence layer does not remove the need for reliable source systems." },
      { heading: "Context connects separate workflows", body: "When appropriate information is connected, teams can spend less time reconstructing context across tools. The purpose is to support a specific process, not to collect every available data point." },
      { heading: "Choose based on the work", body: "Assess data quality, integration needs, user roles, security and the decisions being supported. Product labels alone do not establish that a platform is right for an organisation." },
    ],
  },
  {
    slug: "how-indian-startups-can-improve-hiring",
    title: "How Indian Startups Can Improve Hiring",
    summary: "A focused hiring framework for founders and small teams balancing speed with consistent evaluation.",
    intro: "Startups often need to hire while responsibilities and priorities are changing. A small amount of process clarity can help founders and interviewers coordinate without making every role feel identical.",
    sections: [
      { heading: "Write down the reason for the role", body: "Connect the role to a business need, expected responsibilities and the outcomes the new hire will own. This makes prioritisation and candidate conversations more concrete." },
      { heading: "Agree on essential criteria early", body: "Identify the skills and evidence that matter before reviewing applications. Invite interviewers to assess distinct areas rather than asking everyone to make an unstructured overall judgement." },
      { heading: "Make the candidate journey clear", body: "Set expectations for stages, owners and follow-up. After each hire, review where coordination worked and what should change for the next search." },
    ],
  },
  {
    slug: "the-future-of-talent-acquisition-in-india",
    title: "The Future of Talent Acquisition in India",
    summary: "How connected workflows, structured evaluation and candidate experience can shape modern recruiting.",
    intro: "Talent acquisition continues to evolve as teams adopt new tools and compete for specialised skills. Sustainable progress depends on combining efficient coordination with clear criteria and respectful candidate experiences.",
    sections: [
      { heading: "Recruitment is a connected journey", body: "Role planning, sourcing, assessment, interview scheduling and onboarding hand-offs affect one another. Teams benefit from understanding where information is repeated or lost between stages." },
      { heading: "Technology should make review clearer", body: "Automation can support administrative work and organise evidence, but recruiters need visibility into how information is presented and the ability to challenge an output." },
      { heading: "Candidate trust is part of process quality", body: "Communicate stages and expectations, protect personal information and make timely follow-up part of the hiring workflow—not an afterthought." },
    ],
  },
  {
    slug: "reducing-employee-attrition-with-people-analytics",
    title: "Reducing Employee Attrition with People Analytics",
    summary: "Use workforce information to ask better retention questions without turning signals into individual predictions.",
    intro: "People analytics can help organisations examine workforce patterns and decide where to learn more. Attrition is influenced by many factors, so analysis should support thoughtful inquiry rather than label individuals or promise predictions.",
    sections: [
      { heading: "Define the question and measure", body: "Clarify what attrition measure is being examined, the time period and which employee groups are in scope. Inconsistent definitions make comparisons difficult." },
      { heading: "Interpret patterns with context", body: "Organisational changes, role mix and data coverage can influence a pattern. A relationship in the data does not by itself explain why an employee may leave." },
      { heading: "Use findings to improve support", body: "Discuss team-level themes with appropriate leaders, protect privacy and decide on supportive actions. Avoid treating a model score as a conclusion about an employee's intentions." },
    ],
  },
  {
    slug: "understanding-workforce-intelligence",
    title: "Understanding Workforce Intelligence",
    summary: "A guide to connecting capacity, skills and organisational priorities for better planning conversations.",
    intro: "Workforce intelligence brings relevant information about people, roles and capability into planning discussions. Its value depends on clear assumptions and a link to the business question being considered.",
    sections: [
      { heading: "Look beyond headcount", body: "Capacity and workforce needs can involve skills, locations, timing, role design and operational constraints. Headcount alone may not describe the capability needed to deliver a plan." },
      { heading: "Make assumptions visible", body: "Planning scenarios should show their time horizon, data sources and assumptions. This allows leaders to compare options and understand what could change the result." },
      { heading: "Revisit plans as conditions change", body: "Workforce plans are not static forecasts. Assign owners to review them as business priorities, availability and organisational context evolve." },
    ],
  },
  {
    slug: "why-employee-engagement-matters",
    title: "Why Employee Engagement Matters",
    summary: "Build a respectful feedback loop that connects employee listening to context and visible follow-up.",
    intro: "Employee engagement work is most credible when people understand why feedback is being requested and what the organisation will do with it. Listening without follow-up can weaken trust.",
    sections: [
      { heading: "Ask with purpose", body: "Choose questions that relate to a real decision or improvement area. Explain who will review responses, how they will be handled and whether participation is optional." },
      { heading: "Read themes carefully", body: "Feedback may reflect different experiences across teams and roles. Consider participation, timing and context before interpreting a pattern." },
      { heading: "Close the loop", body: "Share what was heard, what will change and what cannot change right now. Give owners and timelines where possible, then revisit progress." },
    ],
  },
  {
    slug: "how-ai-can-help-hr-teams-decide",
    title: "How AI Can Help HR Teams Decide",
    summary: "Practical boundaries for using AI to organise information while preserving HR judgement and accountability.",
    intro: "AI can help HR teams sort information, find relevant material and prepare routine workflow steps. It should not obscure the evidence or replace the accountable person who interprets a sensitive people issue.",
    sections: [
      { heading: "Choose an appropriate task", body: "Start with a bounded workflow and assess whether AI is needed. Administrative support and retrieval are different from making a recommendation about an employee." },
      { heading: "Keep sources and limitations visible", body: "Users need to understand where information came from, what may be missing and when a result needs correction or escalation." },
      { heading: "Establish human review", body: "Set clear owners, approval points and ways to challenge outputs. Review the process over time, including access, quality and potential unequal effects." },
    ],
  },
  {
    slug: "what-is-skills-intelligence",
    title: "What Is Skills Intelligence?",
    summary: "How organisations can make skills information useful for roles, development and workforce planning.",
    intro: "Skills intelligence is a structured view of capabilities and how they relate to work. It helps people discuss current strengths and development needs when the information is relevant, current and understandable.",
    sections: [
      { heading: "Build a shared skills vocabulary", body: "Define skills in a way employees and managers can recognise, and distinguish between a skill, a proficiency level and evidence of experience." },
      { heading: "Connect skills to real work", body: "Relate capability to role expectations, projects and learning opportunities. A profile that is never used in a conversation can quickly become outdated." },
      { heading: "Let people review their information", body: "Provide clear ownership and correction paths. Skills data should support development and planning conversations, not be treated as a complete measure of a person's potential." },
    ],
  },
  {
    slug: "building-a-data-driven-hr-strategy",
    title: "Building a Data-Driven HR Strategy",
    summary: "A grounded approach to selecting HR measures and connecting them to organisational priorities.",
    intro: "A data-informed HR strategy begins with priorities and good definitions. Collecting more metrics is not enough; teams need to know which decisions the measures are intended to support.",
    sections: [
      { heading: "Connect measures to priorities", body: "Identify the organisational outcome and the people process that contributes to it. Choose measures that illuminate the process rather than those that are simply easy to count." },
      { heading: "Build trust in the information", body: "Clarify definitions, data owners, update frequency and limitations. Ensure that access and use are appropriate for the information involved." },
      { heading: "Use review to improve action", body: "Bring measures into a regular discussion with decision owners. Record interpretations and actions, and update the strategy when assumptions or priorities change." },
    ],
  },
] as const;
