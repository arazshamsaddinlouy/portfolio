import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Araz Shamsaddinlouy — Senior Frontend Engineer",
    short_name: "Araz Portfolio",
    description:
      "Portfolio of Araz Shamsaddinlouy, Senior Frontend Engineer.",
    start_url: "/",
    display: "standalone",
    background_color: "#1b1e1f",
    theme_color: "#1b1e1f",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
