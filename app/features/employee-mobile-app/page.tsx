import Link from "next/link";
import { CalendarDays, ClipboardList, FileText, Wallet, ReceiptText, Bell, ArrowRight } from "lucide-react";
import { CTA, Breadcrumbs, PageHero } from "@/components/site-primitives";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Employee HR App for Attendance, Leave & Payroll",
  description: "EmplyrOS is planning an employee mobile app for attendance, leave requests, employee documents, salary and payslip history, expense management and HR updates.",
  path: "/features/employee-mobile-app",
  keywords: ["employee HR mobile app India", "employee attendance and leave app", "salary payslip mobile app", "employee expense management app"],
});

const employeeFeatures = [
  { title: "Attendance", detail: "Review attendance records and use supported check-in, check-out or regularisation workflows.", Icon: CalendarDays },
  { title: "Leave management", detail: "Check leave balances, submit requests and follow approval status.", Icon: ClipboardList },
  { title: "Employee documents", detail: "Access relevant employee documents, letters and records in one place.", Icon: FileText },
  { title: "Salary & payroll history", detail: "View salary information, payslips and available payroll history.", Icon: Wallet },
  { title: "Expense management", detail: "Submit expense or reimbursement claims and track their review status.", Icon: ReceiptText },
  { title: "HR updates & help", detail: "Receive employee updates and find policy or HR helpdesk information.", Icon: Bell },
];

export default function EmployeeMobileAppPage() {
  return (
    <>
      <PageHero
        eyebrow="Employee mobile app · Coming soon"
        title={<>Everyday HR, designed for employees on the move.</>}
        description="We are planning a mobile companion for employees to manage common workplace tasks, access records and stay connected with their organisation."
        action={false}
      />
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[
            { label: "Home", href: "/" },
            { label: "Features", href: "/features" },
            { label: "Employee Mobile App" },
          ]} />
          <div className="hrms-scope-note">
            <strong>Planned for launch</strong>
            <p>The employee app is upcoming, not currently available. Final features and availability may depend on the organisation&apos;s HRMS setup and rollout.</p>
          </div>
          <div className="section-heading">
            <p className="eyebrow">One employee app · Everyday tasks</p>
            <h2>Keep essential people services within reach.</h2>
            <p>Proposed capabilities for employees to handle common requests and find the information they need.</p>
          </div>
          <div className="content-grid hrms-module-grid">
            {employeeFeatures.map(({ title, detail, Icon }) => (
              <article className="feature-block employee-app-card" key={title}>
                <span className="employee-app-icon"><Icon size={22} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{detail}</p>
                <span className="employee-app-status">Planned feature</span>
              </article>
            ))}
          </div>
          <div className="employee-app-next-step">
            <div>
              <p className="eyebrow">For organisations</p>
              <h2>Plan a connected employee experience.</h2>
              <p>Talk to the EmplyrOS team about the HRMS portal scope and the upcoming employee app.</p>
            </div>
            <Link href="/book-demo" className="button">Discuss your requirements <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
