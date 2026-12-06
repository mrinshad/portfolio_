import { site } from "@/content/site";

/** schema.org ProfilePage, Person, Organization, WebSite, and SoftwareApplication structured data. */
export function JsonLd() {
  const url = site.meta.url;
  const personId = `${url}/#person`;
  const profilePageId = `${url}/#profilepage`;
  const bytenId = `${url}/#byten`;
  const bytenVenture = site.ventures.items.find((v) => v.name === "Byten");
  const softwareVentures = site.ventures.items.filter(
    (v) => v.name !== "Byten",
  );
  const firstVoice = site.voices.items[0];

  const knowsAbout = Array.from(
    new Set([
      "Full-stack development",
      "ERP systems",
      "SaaS architecture",
      "Data modelling",
      ...site.story.stack,
    ]),
  );

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url,
        name: site.meta.title,
        description: site.meta.description,
        inLanguage: "en",
        dateModified: "2026-12-06",
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        givenName: "Mohammed",
        familyName: "Rinshad",
        additionalName: "P.",
        alternateName: [
          "Mohammed Rinshad",
          "Mohammed Rinshad P",
          "Rinshad",
          "Rinshad Morayur",
          "mrinshad",
          "rrinshad._",
        ],
        identifier: site.meta.handle,
        url,
        mainEntityOfPage: { "@id": profilePageId },
        image: [
          {
            "@type": "ImageObject",
            url: `${url}${site.hero.portrait}`,
            caption: site.hero.portraitAlt,
          },
          {
            "@type": "ImageObject",
            url: `${url}/opengraph-image.png`,
            width: 1200,
            height: 630,
          },
        ],
        email: `mailto:${site.contact.email}`,
        jobTitle: "Co-founder & Full-Stack Engineer",
        description: site.meta.description,
        nationality: { "@type": "Country", name: "India" },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Morayur",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
        homeLocation: {
          "@type": "Place",
          name: site.meta.location,
        },
        worksFor: { "@id": bytenId },
        alumniOf: site.experience.education.map((e) => ({
          "@type": "EducationalOrganization",
          name: e.school,
        })),
        knowsAbout,
        sameAs: site.contact.socials.map((s) => s.href),
        owns: softwareVentures.map((v) => ({
          "@type": "SoftwareApplication",
          "@id": `${url}/#${v.name.toLowerCase()}`,
          name: v.name,
          applicationCategory: v.category,
          operatingSystem: "Web",
          description: v.blurb,
          author: { "@id": personId },
          creator: { "@id": personId },
        })),
      },
      {
        "@type": "Organization",
        "@id": bytenId,
        name: "Byten",
        description: bytenVenture?.blurb,
        foundingDate: "2025",
        founder: { "@id": personId },
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: site.shortName,
        alternateName: ["mrinshad.site", site.meta.handle],
        description: site.meta.description,
        inLanguage: "en",
        publisher: { "@id": personId },
        about: { "@id": personId },
      },
      ...(firstVoice
        ? [
            {
              "@type": "Review",
              "@id": `${url}/#review-edubyte`,
              itemReviewed: { "@id": `${url}/#edubyte` },
              author: {
                "@type": "Organization",
                name: firstVoice.name,
              },
              reviewBody: firstVoice.quote,
            },
          ]
        : []),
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
