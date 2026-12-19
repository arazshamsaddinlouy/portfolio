import { permanentRedirect } from "next/navigation";
// All legacy and unknown page paths route back to the single-page portfolio.
export default function LegacyPage() { permanentRedirect("/"); }
