import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CalendarDays,
  ChartNoAxesCombined,
  CircleCheck,
  Search,
  Sparkles,
  Users,
} from "lucide-react";

const metrics = [
  { label: "Team directory", value: "People", Icon: Users, tone: "violet" },
  { label: "Hiring workflow", value: "Talent", Icon: Search, tone: "mint" },
  { label: "Workforce signals", value: "Insights", Icon: ChartNoAxesCombined, tone: "blue" },
];

export function ProductShowcase() {
  return (
    <section className="product-showcase section" aria-labelledby="product-showcase-heading">
      <div className="container product-showcase-grid">
        <div className="product-showcase-copy">
          <p className="eyebrow"><Sparkles size={14} /> PEOPLE OPERATIONS, CONNECTED</p>
          <h2 id="product-showcase-heading">The work behind every hire, in one clear view.</h2>
          <p>
            Bring employee records, hiring workflows and workforce signals into a calmer,
            more connected way to manage people.
          </p>
          <div className="product-showcase-points">
            <span><CircleCheck size={16} /> One connected people workspace</span>
            <span><CircleCheck size={16} /> Clear workflows with human oversight</span>
            <span><CircleCheck size={16} /> Built to grow with your organisation</span>
          </div>
          <Link className="text-link" href="/platform">
            Explore EmplyrOS <ArrowRight size={15} />
          </Link>
        </div>

        <div className="people-dashboard" aria-label="Illustrative EmplyrOS people operations dashboard, sample data">
          <div className="people-dashboard-topbar">
            <div className="people-dashboard-brand">
              <span className="people-dashboard-mark">e</span>
              <strong>People workspace</strong>
            </div>
            <span className="people-dashboard-status"><span /> Sample workspace</span>
          </div>

          <div className="people-dashboard-layout">
            <aside className="people-dashboard-sidebar" aria-label="Dashboard sections">
              <span className="is-current"><Users size={15} /> Overview</span>
              <span><Search size={15} /> Recruitment</span>
              <span><Activity size={15} /> Team insights</span>
              <span><CalendarDays size={15} /> People calendar</span>
            </aside>

            <div className="people-dashboard-content">
              <div className="people-dashboard-heading">
                <div>
                  <span>YOUR ORGANISATION</span>
                  <h3>People at a glance</h3>
                </div>
                <span className="dashboard-avatar">HR</span>
              </div>

              <div className="people-dashboard-metrics">
                {metrics.map(({ label, value, Icon, tone }) => (
                  <div className="people-metric" key={label}>
                    <span className={`people-metric-icon ${tone}`}><Icon size={15} /></span>
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>

              <div className="people-dashboard-lower">
                <div className="people-chart-card">
                  <div className="people-chart-heading">
                    <div><strong>Team movement</strong><span>Connected people signals</span></div>
                    <span className="chart-period">This quarter</span>
                  </div>
                  <div className="people-chart">
                    <div className="chart-grid-lines"><i /><i /><i /></div>
                    <svg viewBox="0 0 420 120" preserveAspectRatio="none" aria-hidden="true">
                      <defs>
                        <linearGradient id="people-chart-fill" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="#9b8cff" stopOpacity=".34" />
                          <stop offset="100%" stopColor="#9b8cff" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path className="people-chart-area" d="M0 94 C35 88 42 79 74 83 S120 74 145 77 S184 55 215 62 S255 43 286 50 S330 33 352 40 S387 15 420 20 V120 H0 Z" />
                      <path className="people-chart-line" d="M0 94 C35 88 42 79 74 83 S120 74 145 77 S184 55 215 62 S255 43 286 50 S330 33 352 40 S387 15 420 20" />
                    </svg>
                  </div>
                  <div className="people-chart-legend"><span>Hiring</span><span>Engagement</span><span>Capability</span></div>
                </div>

                <div className="people-activity-card">
                  <div className="people-activity-heading"><strong>People workflow</strong><span>IN PROGRESS</span></div>
                  <div className="people-activity-row"><span className="activity-avatar activity-violet">AC</span><span><b>Candidate review</b><small>Hiring team · Today</small></span><i /></div>
                  <div className="people-activity-row"><span className="activity-avatar activity-mint">TM</span><span><b>New starter plan</b><small>People team · This week</small></span><CircleCheck size={15} /></div>
                  <div className="people-activity-row"><span className="activity-avatar activity-blue">WS</span><span><b>Workforce check-in</b><small>Team leads · Upcoming</small></span><i /></div>
                </div>
              </div>
              <p className="people-dashboard-caption">Illustrative interface · Sample data</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
