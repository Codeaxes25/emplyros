import Link from "next/link";
import {
  ArrowRight,
  Bell,
  CalendarDays,
  ClipboardList,
  FileText,
  ReceiptText,
  Wallet,
} from "lucide-react";

const employeeAppFeatures = [
  { label: "Attendance", Icon: CalendarDays },
  { label: "Leave requests", Icon: ClipboardList },
  { label: "Documents", Icon: FileText },
  { label: "Salary & payslips", Icon: Wallet },
  { label: "Expenses", Icon: ReceiptText },
  { label: "HR updates", Icon: Bell },
];

export function EmployeeMobileAppTeaser() {
  return (
    <section className="section employee-mobile-teaser" aria-labelledby="employee-mobile-heading">
      <div className="container employee-mobile-layout">
        <div className="employee-mobile-copy">
          <p className="eyebrow">EMPLOYEE MOBILE APP · COMING SOON</p>
          <h2 id="employee-mobile-heading">Everyday HR, wherever work happens.</h2>
          <p>
            We are planning a mobile app so employees can manage common HR tasks,
            view key records and stay connected with their organisation.
          </p>
          <Link href="/features/employee-mobile-app" className="text-link">
            Explore the upcoming employee app <ArrowRight size={15} />
          </Link>
        </div>
        <div className="employee-mobile-feature-grid">
          {employeeAppFeatures.map(({ label, Icon }) => (
            <div className="employee-mobile-feature" key={label}>
              <span><Icon size={18} aria-hidden="true" /></span>
              <strong>{label}</strong>
            </div>
          ))}
          <p>Planned employee self-service features</p>
        </div>
      </div>
    </section>
  );
}
