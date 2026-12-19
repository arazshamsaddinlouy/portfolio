import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Araz Shamsaddinlouy — Senior Frontend Engineer", short_name: "Araz Portfolio",
    description: "Portfolio of Araz Shamsaddinlouy, Senior Frontend Engineer and Frontend Lead.",
    start_url: "/", display: "standalone", background_color: "#f7f8f6", theme_color: "#f7f8f6",
    icons: [{ src: "/favicon.svg", sizes: "any", type: "image/svg+xml" }] };
}
