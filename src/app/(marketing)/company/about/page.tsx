import type { Metadata } from "next";
import { Section, SectionHeading, CTABand, Reveal, FAQ } from "@/components/marketing/blocks";
import { JsonLd } from "@/components/marketing/json-ld";
import { HOME_STATS } from "@/lib/content/marketing";
import { breadcrumbJsonLd, faqJsonLd, DEFAULT_OG_IMAGES } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "About MedicoreERP | Hospital Software Company Hyderabad" },
  description:
    "About MedicoreERP (medicoreerp.com) — the hospital management system and medical ERP brand built in Madhapur, Hyderabad for hospitals, clinics, labs and pharmacies across India.",
  keywords: [
    "MedicoreERP",
    "medicoreerp",
    "Medicore ERP",
    "about MedicoreERP",
    "hospital software company Hyderabad",
    "medical ERP Hyderabad",
  ],
  alternates: { canonical: "/company/about" },
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: "About MedicoreERP | Hospital Software Company Hyderabad",
    description:
      "MedicoreERP is the Hyderabad hospital management software brand for EMR, OPD, IPD, billing and inventory — medicoreerp.com.",
  },
};

const VALUES = [
  ["Clinicians first", "We design for the 10th consult of a 12-hour shift, not the demo."],
  ["Honest by default", "Candid comparisons, clear roadmaps, no lock-in."],
  ["Safety is visual", "Every alert explains why. Every dangerous action is guarded."],
  ["Configurable, not customized", "Hospitals self-serve with no-code studios."],
];

const TIMELINE = [
  ["2024", "Founded with a simple thesis: usability is the moat in health IT."],
  ["2025", "First clinic goes live in 3 weeks. Ambient scribe ships."],
  ["2026", "50+ modules and a command-center digital twin on one platform."],
];

const ABOUT_FAQS = [
  {
    q: "What is MedicoreERP?",
    a: "MedicoreERP (also written medicoreerp or Medicore ERP) is our hospital management software brand, based in Madhapur, Hyderabad. The product website is medicoreerp.com.",
  },
  {
    q: "Is MedicoreERP the same as medico ERP?",
    a: "No. Medico ERP is a generic phrase people type in Google. MedicoreERP is our company and product name — search MedicoreERP or medicoreerp.com for the official site.",
  },
  {
    q: "Where is MedicoreERP based?",
    a: "MedicoreERP works from Madhapur, Hyderabad, Telangana, and supports hospitals and clinics across India by phone, WhatsApp and on-site visits.",
  },
  {
    q: "How do I contact MedicoreERP?",
    a: "Email info@medicoreerp.com, call or WhatsApp +91 99664 11913, or book a demo on medicoreerp.com/demo.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About MedicoreERP", path: "/company/about" },
          ]),
          faqJsonLd(ABOUT_FAQS),
        ]}
      />

      <section className="border-b">
        <div className="container-page py-16 text-center">
          <SectionHeading
            as="h1"
            center
            eyebrow="About MedicoreERP"
            title="MedicoreERP — hospital software people actually want to use"
            subtitle="MedicoreERP (medicoreerp.com) is the medical ERP for modern hospitals — AI-native HIS, interoperable, and built in Hyderabad for India."
            className="mx-auto"
          />
        </div>
      </section>

      <Section>
        <div className="mx-auto max-w-3xl space-y-4 text-lg leading-relaxed text-muted">
          <p>
            <strong className="text-heading">MedicoreERP</strong> is the official brand name of our hospital
            management system. People also write it as <strong className="text-heading">medicoreerp</strong>,{" "}
            <strong className="text-heading">Medicore ERP</strong>, or visit{" "}
            <strong className="text-heading">medicoreerp.com</strong>. It is not the same as the generic Google
            phrase “medico ERP”.
          </p>
          <p>
            From Madhapur, Hyderabad, we help hospitals, clinics, diagnostic labs and pharmacies run EMR, OPD,
            IPD, billing, pharmacy, laboratory, radiology and inventory on one connected platform.
          </p>
        </div>
      </Section>

      <Section muted>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_STATS.map((s) => (
            <div key={s.label} className="rounded-card border bg-card p-6 text-center shadow-soft">
              <p className="font-heading text-3xl font-extrabold text-gradient-teal">{s.value}</p>
              <p className="mt-1 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading title="What we believe" className="mb-10" />
        <div className="grid gap-4 sm:grid-cols-2">
          {VALUES.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.05}>
              <div className="rounded-card border bg-card p-6 shadow-soft">
                <h3 className="font-heading text-lg font-bold text-heading">{t}</h3>
                <p className="mt-1 text-muted">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section muted>
        <SectionHeading title="Our story" className="mb-10" />
        <div className="mx-auto max-w-2xl space-y-6">
          {TIMELINE.map(([year, text]) => (
            <div key={year} className="flex gap-5">
              <span className="font-heading text-2xl font-extrabold text-teal">{year}</span>
              <p className="pt-1.5 text-lg text-body">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          center
          eyebrow="Brand questions"
          title="MedicoreERP name and company FAQs"
          subtitle="Clear answers so Google and buyers recognise MedicoreERP as the brand."
          className="mb-10"
        />
        <FAQ items={ABOUT_FAQS} />
      </Section>

      <CTABand title="Come build with us" subtitle="Talk to the MedicoreERP team in Hyderabad — book a demo on medicoreerp.com." />
    </>
  );
}
