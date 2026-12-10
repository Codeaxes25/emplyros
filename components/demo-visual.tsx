import { HeroScene } from "@/components/hero-scene";

export function DemoVisual() {
  return (
    <aside className="demo-visual">
      <HeroScene ambient />
      <div className="demo-visual-content">
        <p className="demo-visual-kicker">EmplyrOS <span>·</span> THE COMPANY BRAIN</p>
        <h2>Bring your people strategy into focus.</h2>
        <p>See how connected intelligence can support the decisions that matter to your organisation.</p>
        <div className="demo-visual-tag">HUMAN-LED <i /> AI-ASSISTED <i /> INDIA-READY</div>
      </div>
      <div className="demo-visual-orbit" aria-hidden="true"><span /><span /><span /></div>
    </aside>
  );
}
