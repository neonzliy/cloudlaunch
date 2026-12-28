export function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "base261",
    url: "https://base261.com",
    description:
      "Venture partner and infrastructure advisory helping early-stage startups access $10K+ in cloud credits and cut recurring infrastructure bills by 20%–35%.",
    email: "team@base261.com",
    foundingDate: "2026",
    sameAs: [],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
