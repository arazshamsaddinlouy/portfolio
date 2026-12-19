import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Araz Shamsaddinlouy — Senior Frontend Engineer", short_name: "Araz Portfolio",
    description: "Portfolio of Araz Shamsaddinlouy, Senior Frontend Engineer and Frontend Lead.",
    start_url: "/", display: "standalone", background_color: "#0a0f19", theme_color: "#0a0f19",
    icons: [{ src: "/favicon.svg", sizes: "any", type: "image/svg+xml" }] };
}
