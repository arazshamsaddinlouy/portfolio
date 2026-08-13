import { signals } from "../../data/portfolio";

export default function SignalRail() {
  return (
    <section className="signal-rail" aria-label="Professional highlights">
      <div className="signal-track">
        {[...signals, ...signals].map((signal, index) => (
          <article
            className="signal-card"
            key={`${signal.label}-${index}`}
            aria-hidden={index >= signals.length}
          >
            <span className="signal-pulse" />
            <div>
              <small>{signal.label}</small>
              <strong>{signal.value}</strong>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
