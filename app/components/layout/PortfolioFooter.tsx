import { profile } from "../../data/portfolio";

export default function PortfolioFooter() {
  return (
    <footer className="footer shell">
      <p>© 2026 {profile.name}</p>
      <p>Designed with intent. Built for speed.</p>
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}
