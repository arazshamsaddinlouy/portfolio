import { metrics } from "../../data/portfolio";

export default function ImpactSection() {
  return (
    <section className="impact-wrap shell" aria-label="Selected engineering impact">
      <div className="impact-copy">
        <span className="kicker">IN NUMBERS</span>
        <strong>Built for scale.<br /><em>Measured in impact.</em></strong>
      </div>
      <div className="impact-metrics">
        {metrics.map((metric) => (
          <div className="impact-stat" key={metric.value}>
            <strong>{metric.value}</strong>
            <span>{metric.lines.join(" ")}</span>
          </div>
        ))}
      </div>
      <div className="impact-context">Plus 3s+ faster loading, a bundle reduced below 3 MB and ~1,000 automated tests on Dealy.</div>
    </section>
  );
}
