import { site } from "@/content/site";

/** schema.org Person + WebSite structured data for search engines. */
export function JsonLd() {
  const url = site.meta.url;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${url}/#person`,
        name: site.name,
        alternateName: site.shortName,
        url,
        image: `${url}/opengraph-image.png`,
        email: `mailto:${site.contact.email}`,
        jobTitle: "Co-founder & Full-Stack Engineer",
        description: site.meta.description,
        address: {
          "@type": "PostalAddress",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
        worksFor: { "@type": "Organization", name: "Byten" },
        knowsAbout: [
          "Full-stack development",
          "ERP systems",
          "Data modelling",
          "React",
          "Next.js",
          "Node.js",
          "PostgreSQL",
        ],
        sameAs: site.contact.socials.map((s) => s.href),
        owns: site.ventures.items
          .filter((v) => v.name !== "Byten")
          .map((v) => ({
            "@type": "SoftwareApplication",
            name: v.name,
            applicationCategory: v.category,
            description: v.blurb,
          })),
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: site.shortName,
        description: site.meta.description,
        inLanguage: "en",
        publisher: { "@id": `${url}/#person` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe; escape "<" to prevent </script> injection.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
