export const hrmsModules = [
  {
    name: "Employee Management",
    description: "Maintain employee records and connect key information throughout the employment lifecycle.",
    features: [
      "Employee profiles and employee ID generation",
      "Department, designation and reporting manager",
      "Joining date, salary details and employment status",
      "Document management, offer letters and appointment letters",
      "Employee directory and organisation chart",
    ],
  },
  {
    name: "Payroll & Salary Management",
    description: "Organise monthly payroll inputs, approvals and employee salary records.",
    features: [
      "Monthly salary processing and salary structure",
      "CTC breakup, payslip generation and download",
      "Bonus, incentives, arrears and reimbursements",
      "PF, ESI, Professional Tax and TDS calculations, as applicable",
      "Payroll register and bank transfer file",
    ],
  },
  {
    name: "Attendance & Leave Management",
    description: "Bring attendance records, leave requests and manager decisions into a connected workflow.",
    features: [
      "Check-in/check-out and attendance records",
      "Work-from-home and attendance regularisation requests",
      "Leave balances, applications and manager approvals",
      "Holiday calendar and weekly offs",
      "Late marks, overtime and attendance reports",
    ],
  },
  {
    name: "Recruitment & Hiring",
    description: "Coordinate job openings and candidate progress from application through joining.",
    features: [
      "Job openings, job descriptions and candidate database",
      "Resume upload and interview scheduling",
      "Interview feedback and candidate pipeline",
      "Applied → Interview → Selected → Offer → Joined stages",
      "Offer letter generation, joining tracker and recruitment reports",
    ],
  },
  {
    name: "Onboarding & Offboarding",
    description: "Coordinate joining tasks, access and exit clearances across the teams involved.",
    features: [
      "Digital joining forms and document collection",
      "Offer acceptance and joining checklist",
      "IT assets and access allocation tracker",
      "Probation and confirmation reminders",
      "Resignation, notice period, exit checklist, full-and-final tracker and relieving letter",
    ],
  },
  {
    name: "Performance Management",
    description: "Support clear goal setting and structured review cycles for employees and managers.",
    features: [
      "Employee goals and KPIs",
      "Quarterly and annual appraisal forms",
      "Manager feedback and review cycles",
      "Performance improvement plans",
      "Promotion and increment recommendations",
    ],
  },
  {
    name: "Training & Development",
    description: "Keep learning plans, training completion and employee capabilities easier to track.",
    features: [
      "Employee training calendar and completion tracker",
      "Skills and certification records",
      "Policy acknowledgements",
      "Learning resources",
    ],
  },
  {
    name: "Asset Management",
    description: "Track employee assets from allocation and return through exit clearance.",
    features: [
      "Laptop, ID card and other asset allocation",
      "Asset issue and return records",
      "Employee-wise asset register",
      "Asset clearance checklist during employee exit",
    ],
  },
  {
    name: "HR Analytics & Reports",
    description: "Bring core workforce and operations reporting into a more accessible view.",
    features: [
      "Total headcount and department-wise employee reports",
      "Monthly payroll cost and salary reports",
      "Attrition and employee turnover",
      "Leave and attendance summaries and employee leave reports",
      "Recruitment funnel, time-to-hire and pending onboarding or compliance tasks",
    ],
  },
  {
    name: "HR Helpdesk & Policy Hub",
    description: "Give employees a clearer route to HR support, company policies and handbook information.",
    features: [
      "HR queries and support tickets",
      "Employee handbook and HR policies",
      "Ticket ownership, status and response tracking",
      "Policy information linked to employee questions",
    ],
  },
] as const;
