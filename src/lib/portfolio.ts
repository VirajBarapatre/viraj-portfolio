export const site = new URL(
  import.meta.env?.VITE_SITE_URL || "https://viraj-portfolio-three.vercel.app",
).origin;
export const slugs = [
  "nifty-market-pipeline",
  "agentic-rag",
  "dynamic-pricing",
  "aml-sentinel",
  "ask-my-portfolio",
  "campuseye",
] as const;
export function metadata(
  path: string,
  title: string,
  description: string,
  type: "ProfilePage" | "CreativeWork",
) {
  const url = site + path;
  const image =
    site + (path === "/" ? "/share.jpg" : "/work/" + path.split("/").pop() + "-share.jpg");
  const person = {
    "@type": "Person",
    name: "Viraj Barapatre",
    url: site,
    image: site + "/portrait.jpg",
    jobTitle: "AI & Data Engineer",
    sameAs: ["https://github.com/VirajBarapatre", "https://www.linkedin.com/in/viraj-barapatre/"],
  };
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:image", content: image },
      { property: "og:image:alt", content: title },
      { name: "twitter:image", content: image },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": type,
          name: title,
          description,
          url,
          ...(type === "ProfilePage" ? { mainEntity: person } : { author: person }),
        }),
      },
    ],
  };
}
