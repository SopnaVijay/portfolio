import { Contact, Footer } from "@/components/Contact";
import { Demo } from "@/components/Demo";
import { Experience } from "@/components/Experience";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ProofStrip } from "@/components/ProofStrip";
import { Skills } from "@/components/Skills";
import { Work } from "@/components/Work";
import { education, site } from "@/content/site";

// Regenerate the static page once a day so the years of experience and © year stay current without a redeploy.
export const revalidate = 86400;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: site.role,
  worksFor: { "@type": "Organization", name: site.company },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  address: { "@type": "PostalAddress", addressLocality: "Chennai", addressCountry: "IN" },
  email: `mailto:${site.email}`,
  sameAs: [site.linkedin, site.github, site.topmate],
  knowsAbout: ["Agentic AI", "Large Language Models", "Multi-agent systems", "LangGraph", "Model Context Protocol", "RAG"],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main id="main">
        <Hero />
        <ProofStrip />
        <Work />
        <Demo />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
