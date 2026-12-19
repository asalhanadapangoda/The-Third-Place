export default function manifest() {
  return {
    name: "The Third Place — Coffee Shop & Community Space",
    short_name: "The Third Place",
    description:
      "Not Home. Not Work. Just Right. Specialty coffee shop, podcast studio, coworking, and community space at Bay X, TRACE Expert City, Colombo 10.",
    start_url: "/",
    display: "standalone",
    background_color: "#F1EBDE",
    theme_color: "#1E5D54",
    icons: [
      {
        src: "/icons/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
