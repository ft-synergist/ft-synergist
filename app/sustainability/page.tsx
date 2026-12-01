"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Leaf, ShieldCheck, ArrowRight, CheckCircle2, Compass, Layers } from "lucide-react";
import { DoubleMaterialityMatrix } from "@/components/sustainability/DoubleMaterialityMatrix";
import StructuredData from "@/app/components/StructuredData";
import { PillarHero } from "@/components/pillar/PillarHero";
import { PillarFAQSection, PillarFAQItem } from "@/components/pillar/PillarFAQSection";
import { PillarConversionBanner } from "@/components/pillar/PillarConversionBanner";
import { SprintBookingModal } from "@/components/pillar/SprintBookingModal";
import { SprintKey } from "@/components/pillar/sprintConfig";
import {
  PILLAR_PAGE_SHELL,
  PILLAR_MAIN,
  PILLAR_H2,
  PILLAR_BODY,
  PILLAR_CARD,
  PILLAR_GOVERNANCE_CARD,
} from "@/components/pillar/tokens";
import CitationFootnotes, { CitationItem } from "@/app/components/CitationFootnotes";
import GeoSemanticAnchors from "@/app/components/GeoSemanticAnchors";

const faqItems: PillarFAQItem[] = [
  {
    q: "How is FT Synergist different from a compliance-only ESG reporting or carbon-accounting firm?",
    a: "FT Synergist is a Singapore management consultancy led by Principal Management Consultant Frederick Tan (SS 680:2021-Certified Management Consultant · TÜV SÜD · SCMC-1810-P0236). We focus on business strategy and commercial development—helping SMEs evaluate material ESG risks and opportunities, develop actionable sustainability roadmaps, and structure commercially viable sustainable products and services. Where GRI/IFRS sustainability reporting, independent assurance, or technical prototyping is required, we coordinate with appropriately qualified external specialists.",
  },
  {
    q: "Which Enterprise Singapore EDGE Grant sustainability activities does FT Synergist advise on?",
    a: "We focus on two EDGE Sustainability activities: Sustainability Strategy Development (application outcome: 10 weeks, Enterprise Singapore's published indicative timeframe; 12-month project completion timeline from approval; Options A, B, and C) and the strategic and commercial lead-in for Sustainable Product / Service Development (case-by-case assessment). Eligible companies can receive up to 70% support for SMEs and up to 50% for non-SMEs, subject to the shared S$100,000 annual grant cap per company across all EDGE activities.",
  },
  {
    q: "Who qualifies for EDGE Sustainability Strategy Development?",
    a: "The business entity must be registered and operating in Singapore on a for-profit basis with at least 30% direct or indirect ownership by Singaporean(s) and/or Singapore PR(s) (by ultimate individual ownership), must not have started work or made any payment or deposit prior to application submission, and must not have previously developed or published any sustainability report. Companies subject to mandatory climate-related disclosures (ACRA and SGX ISSB-based reporting—listed companies, and non-listed companies with revenue exceeding S$1 billion and assets exceeding S$500 million) are not eligible for this EDGE Sustainability Strategy Development activity; certain companies may qualify for Enterprise Singapore's separate Sustainability Reporting Grant, subject to that programme's eligibility criteria and application timelines. The appointed management consultant must hold SS 680 certification issued under a certification scheme operated by a Singapore Accreditation Council (SAC)-accredited personnel certification body.",
  },
  {
    q: "Can EDGE fund strategy work alone for Sustainable Product / Service Development?",
    a: "No. Under Enterprise Singapore's EDGE Grant rules, projects must include tangible product development activities—actual prototype development and/or small-batch production is mandatory, while strategy development activities (such as market viability assessment, product roadmap, commercialisation plan, and IP strategy review) are only supportable as a lead-in to actual prototype development (not as standalone strategy engagements). The project must advance beyond current market standards, enhance competitive advantage with USPs addressing market gaps, build on existing commercial operations for business growth, and not be the company's first product (unless an established business is pivoting from existing products or services to sustainability solutions). The applicant must not have previously applied for grant support for any part of the project. Proof of the completed product, service, or prototype is required at claim, together with an independent claim-verification audit engagement letter signed directly by the applicant company with a firm from Enterprise Singapore's Panel of Auditors (with the claim submitted within 14 working days of signing).",
  },
  {
    q: "Does FT Synergist submit the EDGE Grant application on our behalf?",
    a: "No. Enterprise Singapore prohibits third-party companies from applying for or managing grant applications on behalf of an applicant. FT Synergist prepares the advisory proposal, quotation, and strategic documentation, while the applicant company submits and manages the application directly via the Business Grants Portal (BGP) using Corppass—without starting work or making any payment or deposit prior to submission.",
  },
  {
    q: "Does Double Materiality mean only issues scoring highly on both dimensions matter?",
    a: "No. Double Materiality is a prioritisation tool supporting resource allocation, risk and opportunity assessment, strategy development, and performance monitoring. An issue can be material under Financial Materiality alone (affecting financial position, performance, cash flows, and prospects), under Impact Materiality alone (how activities, products, services, and value chains affect people and the environment), or across both dimensions.",
  },
];

const sustainabilityCitations: CitationItem[] = [
  {
    id: 1,
    label: "Enterprise Singapore — EDGE Grant",
    context:
      "Unified grant across 8 business areas and over 150 activities; up to 70% SME / up to 50% non-SME for Sustainability; shared S$100,000 annual cap refreshed 1 April; reimbursement basis via BGP Corppass.",
    url: "https://www.enterprisesg.gov.sg/financial-support/edge-grant",
  },
  {
    id: 2,
    label: "Enterprise Singapore — EDGE Sustainability Strategy Development",
    context:
      "Options A/B/C; application outcome: 10 weeks (Enterprise Singapore's published indicative timeframe); 12-month completion from approval; SS 680 certification mandatory; first-time reporter and non-mandatory ACRA/SGX ISSB conditions.",
    url: "https://www.enterprisesg.gov.sg/financial-support/edge-grant/sustainability/sustainability-strategy-development",
  },
  {
    id: 3,
    label: "Enterprise Singapore — EDGE Sustainable Product / Service Development",
    context:
      "Case-by-case assessment; beyond current market standards; USPs addressing market gaps; existing commercial operations & business growth; mandatory prototype/small-batch production; Panel of Auditors independent claim verification.",
    url: "https://www.enterprisesg.gov.sg/financial-support/edge-grant/sustainability/sustainable-product-service-development",
  },
  {
    id: 4,
    label: "IPOS GoBusiness IP Grow Directory",
    context:
      "FT Synergist listed under Branding Strategy, Innovation Consultancy, IP Brokerage and Licensing, and IP Strategy Consulting.",
    url: "https://www.gobusiness.gov.sg/ip-grow/",
  },
];

const deliveryMatrixRows = [
  {
    workstream: "ESG materiality, gap, risk & opportunity assessment",
    lead: "FT Synergist",
    basis: "SS 680:2021-Certified Management Consultant · TÜV SÜD · SCMC-1810-P0236",
  },
  {
    workstream: "Sustainability strategy, commercial roadmap & data collection framework",
    lead: "FT Synergist",
    basis: "SS 680:2021-Certified Management Consultant · TÜV SÜD · SCMC-1810-P0236",
  },
  {
    workstream: "Sustainable product / service market viability, commercialisation roadmap & IP strategy lead-in",
    lead: "FT Synergist",
    basis: "SS 680:2021 management consultancy & listed on IPOS GoBusiness IP Grow (Innovation Consultancy, IP Strategy Consulting)",
  },
  {
    workstream: "Sustainability reporting (GRI / IFRS framework preparation)",
    lead: "Appropriately qualified sustainability reporting specialists (coordinated within project scope)",
    basis: "Specialist sustainability reporting credentials and EDGE scope alignment confirmed prior to engagement",
  },
  {
    workstream: "Independent sustainability report assurance (Track 1 Option C)",
    lead: "Independent assurance providers",
    basis: "Appropriately qualified independent assurance providers, separate from the sustainability strategy and report preparation work",
  },
  {
    workstream: "Technical prototyping, engineering, testing & small-batch production",
    lead: "Appropriately qualified technical / engineering specialists & client technical team",
    basis: "Domain-specific engineering, R&D, or testing capability required to deliver completed prototype proof",
  },
  {
    workstream: "EDGE Grant application submission",
    lead: "Applicant company (via BGP Corppass)",
    basis: "Enterprise Singapore prohibits third parties from applying for or managing grants on an applicant's behalf",
  },
  {
    workstream: "Independent claim audit (Track 2)",
    lead: "Independent audit firm from EnterpriseSG's Panel of Auditors (engaged directly by applicant company)",
    basis: "Independent claim-verification requirement separate from FT Synergist's advisory team; engagement letter signed before claim submission (claim submitted within 14 working days of signing)",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Sustainability Consultant Singapore — Sustainability Strategy & Sustainable Product Development",
  serviceType: [
    "Sustainability Strategy Development",
    "Sustainable Product / Service Development",
    "ESG Strategy Consulting",
  ],
  provider: {
    "@type": "Organization",
    name: "FT Synergist",
    url: "https://www.ftsynergist.com",
    email: "fredtan@ftsynergist.com",
  },
  areaServed: {
    "@type": "Country",
    name: "Singapore",
  },
  url: "https://www.ftsynergist.com/sustainability",
  description:
    "Sustainability Consultant Singapore for SMEs. SS 680:2021-certified management consultant; ESG strategy, sustainability roadmaps & EDGE Grant advisory.",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "EDGE Grant Sustainability Advisory Tracks",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Sustainability Strategy Development",
          description:
            "ESG materiality assessment, data collection framework, gap assessment, sustainability risk and opportunity assessment, and actionable sustainability strategy and roadmap under Enterprise Singapore's EDGE Grant (Options A, B, and C, with specialist delivery where reporting or independent assurance is required).",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Sustainable Product / Service Development (Strategic & Commercial Lead-In)",
          description:
            "Opportunity identification, market viability assessment, commercialisation roadmap, and IP strategy lead-in supporting actual prototype development and/or small-batch production under Enterprise Singapore's EDGE Grant.",
        },
      },
    ],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function SustainabilityPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<SprintKey>("business-strategy");

  const trackLead = () => {
    const win =
      typeof window !== "undefined"
        ? (window as Window & { gtag?: (...args: unknown[]) => void })
        : undefined;
    if (win?.gtag) {
      win.gtag("event", "generate_lead", {
        event_category: "engagement",
        event_label: "sustainability_sprint_booking_click",
        value: 1,
      });
    }
  };

  const openModal = (sprint: SprintKey = "business-strategy") => {
    setSelectedService(sprint);
    setIsModalOpen(true);
    trackLead();
  };

  return (
    <div className={PILLAR_PAGE_SHELL}>
      <StructuredData />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Ambient Background Glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#8F801B]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-emerald-900/15 rounded-full blur-[120px]" />
      </div>

      {/* SECTION A: HERO */}
      <PillarHero
        badge="SS 680:2021-Certified Management Consultant · TÜV SÜD · SCMC-1810-P0236"
        badgeIcon={<Leaf className="h-3.5 w-3.5" />}
        h1Main="Sustainability Consultant"
        h1Accent="Singapore"
        subheader="Practical sustainability strategy and commercial development for Singapore SMEs. FT Synergist helps business leaders evaluate material ESG risks and opportunities, develop actionable sustainability roadmaps, and structure commercially viable sustainable products and services—aligned with Enterprise Singapore's EDGE Grant."
        expertBoxLabel="Credentials & Advisory Scope"
        expertBoxContent={
          <div className="space-y-3">
            <ul className="space-y-2 text-sm md:text-base text-gray-200">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#C5A017] shrink-0 mt-1" />
                <span>
                  <strong className="text-white">
                    SS 680:2021-Certified Management Consultant · TÜV SÜD · SCMC-1810-P0236
                  </strong>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#C5A017] shrink-0 mt-1" />
                <span>
                  Listed on the{" "}
                  <strong className="text-white">IPOS GoBusiness IP Grow Directory</strong>{" "}
                  (Innovation Consultancy &amp; IP Strategy Consulting)
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#C5A017] shrink-0 mt-1" />
                <span>
                  <strong className="text-white">Strategy-Led Advisory</strong> · Specialist Delivery Where Required
                </span>
              </li>
            </ul>
            <div className="pt-1">
              <a
                href="#tracks"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C5A017] hover:underline"
              >
                Review EDGE Grant Sustainability Tracks
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        }
        ctaHeading="Scope Your Sustainability Strategy or Sustainable Product Roadmap"
        ctaSubheading="Discuss your commercial objectives, material ESG priorities, and Enterprise Singapore EDGE Grant eligibility with Principal Management Consultant Frederick Tan."
        primaryCtaLabel="Book a Business Strategy & Sustainability Sprint"
        onOpenSprintModal={() => openModal("business-strategy")}
        policyNotice={
          <>
            <div className="space-y-1">
              <p className="text-[#C5A017] font-bold uppercase tracking-wider text-xs">
                Enterprise Singapore EDGE Grant · Sustainability Business Area
              </p>
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                Up to <strong className="text-white">70% support for SMEs</strong> and up to{" "}
                <strong className="text-white">50% for non-SMEs</strong>, subject to the shared{" "}
                <strong className="text-white">S$100,000 annual grant cap</strong> per company across all EDGE activities.
              </p>
            </div>
            <Link
              href="/edge-grant"
              className="shrink-0 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C5A017] hover:underline"
            >
              EDGE Grant Overview
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </>
        }
      />

      <main className={PILLAR_MAIN}>
        {/* SECTION B: COMMERCIAL POSITIONING */}
        <section className={PILLAR_CARD + " space-y-5"}>
          <h2 className={PILLAR_H2}>
            Sustainability as Business Strategy, Not Standalone Compliance
          </h2>
          <p className={PILLAR_BODY}>
            Many Singapore SMEs approach sustainability in response to buyer questionnaires, tender requirements, or supply-chain expectations. Without a clear commercial strategy, documentation-driven sustainability efforts can add overhead without strengthening competitiveness.
          </p>
          <p className={PILLAR_BODY}>
            FT Synergist is not a compliance-only ESG reporting or carbon-accounting firm. As a management consultancy and{" "}
            <strong className="text-white">ESG consultant</strong> in Singapore, we focus on the strategic and commercial decisions that sit before—and justify—technical execution:
          </p>
          <ul className="space-y-3 text-sm md:text-base text-gray-300 leading-relaxed">
            <li className="flex items-start gap-3">
              <Compass className="h-5 w-5 text-[#C5A017] shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">Where sustainability protects financial resilience:</strong>{" "}
                identifying material regulatory, supply-chain, decarbonisation, and buyer-requirement risks before they erode margins or contract eligibility.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Layers className="h-5 w-5 text-[#C5A017] shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">Where sustainability creates commercial upside:</strong>{" "}
                structuring differentiated sustainable products, services, business models, and{" "}
                <Link href="/ip-consultant" className="text-[#C5A017] underline hover:text-white transition-colors">
                  IP strategies
                </Link>{" "}
                that address market gaps and support long-term growth.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-[#C5A017] shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">How to sequence investment responsibly:</strong>{" "}
                ensuring{" "}
                <Link href="/business-strategic-planning" className="text-[#C5A017] underline hover:text-white transition-colors">
                  business strategy
                </Link>
                , sustainability reporting, and technical product development are scoped in the right order—and aligned with Enterprise Singapore&apos;s{" "}
                <Link href="/edge-grant" className="text-[#C5A017] underline hover:text-white transition-colors">
                  EDGE Grant
                </Link>{" "}
                where eligible.
              </span>
            </li>
          </ul>
        </section>

        {/* SECTION C: TWO PRINCIPAL SERVICE TRACKS */}
        <section id="tracks" className="space-y-8 scroll-mt-24">
          <div className="space-y-3">
            <h2 className={PILLAR_H2}>Two Commercial Sustainability Advisory Tracks</h2>
            <p className={PILLAR_BODY}>
              Our sustainability advisory is structured around two commercial tracks corresponding directly to Enterprise Singapore&apos;s{" "}
              <strong className="text-white">EDGE Grant — Sustainability</strong> business area. FT Synergist leads the strategic and commercial management consulting work, coordinating with appropriately qualified specialist partners where sustainability reporting, independent assurance, or technical prototyping is required.
            </p>
          </div>

          <div className="space-y-8">
            {/* TRACK 1 */}
            <article className={PILLAR_GOVERNANCE_CARD}>
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#C5A017]">
                    Track 1 · EDGE Sustainability Activity
                  </span>
                  <h3 className="font-heading text-2xl font-extrabold text-white mt-1">
                    Sustainability Strategy Development
                  </h3>
                  <p className="text-sm text-gray-300 mt-1">
                    From Material ESG Issues to an Actionable Strategy &amp; Roadmap
                  </p>
                </div>
                <div className="text-xs font-mono text-[#C5A017] bg-[#8F801B]/15 border border-[#8F801B]/40 rounded-lg px-3 py-2 shrink-0">
                  Up to 70% SME / Up to 50% Non-SME
                </div>
              </div>

              <p className="text-xs sm:text-sm text-gray-300 bg-black/40 border border-white/10 rounded-lg px-4 py-3">
                <strong className="text-white">Timeframes:</strong> Application outcome: 10 weeks (Enterprise Singapore&apos;s published indicative timeframe) · Project completion timeline: within 12 months from date of approval · Support counts towards the company&apos;s shared S$100,000 annual EDGE Grant cap.
              </p>

              <div className="grid md:grid-cols-2 gap-6 pt-2">
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#C5A017]">
                    What FT Synergist Leads (Option A — Sustainability Strategy Development)
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-300 leading-relaxed list-disc pl-5">
                    <li>
                      <strong className="text-white">ESG materiality assessment:</strong> identify and prioritise key environmental, social, and governance topics relevant to your business model, operations, and stakeholders.
                    </li>
                    <li>
                      <strong className="text-white">Data collection system / template:</strong> establish a consistent, organised framework to track material sustainability data across thematic areas such as decarbonisation (aligned where relevant with{" "}
                      <Link href="/ai-digitalisation" className="text-[#C5A017] underline hover:text-white transition-colors">
                        digital workflow systems
                      </Link>
                      ).
                    </li>
                    <li>
                      <strong className="text-white">Gap assessment for material areas:</strong> evaluate current practices and identify key topics or operational areas with significant impact.
                    </li>
                    <li>
                      <strong className="text-white">Sustainability risk and opportunity assessment:</strong> review and identify areas to manage risks and capture commercial opportunities.
                    </li>
                    <li>
                      <strong className="text-white">Strategy / roadmap development:</strong> develop a practical, prioritised plan to achieve defined sustainability and business goals.
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#C5A017]">
                      Extended Options (With Appropriately Qualified Specialist Delivery)
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-300 leading-relaxed list-disc pl-5">
                      <li>
                        <strong className="text-white">Option B (Sustainability Strategy Development + Sustainability Reporting):</strong>{" "}
                        Adds a sustainability report aligned to recognised global standards/frameworks (such as GRI or IFRS), prepared with appropriately qualified sustainability reporting specialists.
                      </li>
                      <li>
                        <strong className="text-white">Option C (Sustainability Strategy Development + Sustainability Reporting + Assurance):</strong>{" "}
                        Adds independent assurance of the sustainability report, delivered by appropriately qualified independent assurance providers.
                      </li>
                    </ul>
                    <p className="text-xs text-gray-400 italic">
                      Under EDGE Grant rules, all areas of support listed under the chosen option (A, B, or C) must be completed in full.
                    </p>
                  </div>

                  <div className="space-y-2 border-t border-white/10 pt-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#C5A017]">
                      Official EDGE Eligibility, Costs &amp; Application Requirements
                    </h4>
                    <ul className="space-y-2 text-xs sm:text-sm text-gray-300 leading-relaxed list-disc pl-5">
                      <li>
                        <strong className="text-white">First-time reporter condition:</strong> The company must not have previously developed or published any sustainability report.
                      </li>
                      <li>
                        <strong className="text-white">Non-mandatory reporting scope:</strong> Companies subject to mandatory climate-related disclosures (ACRA and SGX ISSB-based climate reporting—all listed companies, and non-listed companies with revenue exceeding S$1 billion and assets exceeding S$500 million) are not eligible for this EDGE Sustainability Strategy Development activity. Certain companies may qualify for Enterprise Singapore&apos;s separate Sustainability Reporting Grant, subject to that programme&apos;s eligibility criteria and application timelines.
                      </li>
                      <li>
                        <strong className="text-white">Consultant certification:</strong> Application requires a vendor proposal, quotation, and SS 680 certification issued under a certification scheme operated by a Singapore Accreditation Council (SAC)-accredited personnel certification body (SS 680:2021-Certified Management Consultant · TÜV SÜD · SCMC-1810-P0236).
                      </li>
                      <li>
                        <strong className="text-white">Supported costs:</strong> Hardware costs, professional service costs, and software costs. Non-supported: Goods and Services Tax (GST). Eligible costs incurred from the date of application may be supported upon approval, subject to the approved Letter of Offer and applicable claim requirements.
                      </li>
                      <li>
                        <strong className="text-white">Application projections:</strong> 1-year expected revenue growth, 1-year expected cost savings, and 1-year new jobs created (overall and Singaporeans only, with gross monthly salary above S$5,000) after project completion, plus carbon emissions data where applicable.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </article>

            {/* TRACK 2 */}
            <article className={PILLAR_GOVERNANCE_CARD}>
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#C5A017]">
                    Track 2 · EDGE Sustainability Activity
                  </span>
                  <h3 className="font-heading text-2xl font-extrabold text-white mt-1">
                    Sustainable Product / Service Development
                  </h3>
                  <p className="text-sm text-gray-300 mt-1">
                    Commercially Viable Sustainable Products, Services &amp; Innovation Roadmaps
                  </p>
                </div>
                <div className="text-xs font-mono text-[#C5A017] bg-[#8F801B]/15 border border-[#8F801B]/40 rounded-lg px-3 py-2 shrink-0">
                  Up to 70% SME / Up to 50% Non-SME
                </div>
              </div>

              <p className="text-xs sm:text-sm text-gray-300 bg-black/40 border border-white/10 rounded-lg px-4 py-3">
                <strong className="text-white">Processing Assessment:</strong> Case-by-case application assessment · Support counts towards the company&apos;s shared S$100,000 annual EDGE Grant cap.
              </p>

              <div className="grid md:grid-cols-2 gap-6 pt-2">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#C5A017]">
                      What FT Synergist Leads (Strategic &amp; Commercial Lead-In)
                    </h4>
                    <ul className="space-y-2 text-sm text-gray-300 leading-relaxed list-disc pl-5">
                      <li>
                        <strong className="text-white">Sustainable business opportunity identification:</strong> identifying commercially viable product, service, or solution innovations with features such as improved durability, energy or resource efficiency, lower value-chain emissions, minimised waste, or the ability to help third parties improve their sustainability performance.
                      </li>
                      <li>
                        <strong className="text-white">Market viability &amp; competitive positioning:</strong> assessing customer demand, market gaps, Unique Selling Points (USPs), and{" "}
                        <Link href="/strategic-brand-marketing-development" className="text-[#C5A017] underline hover:text-white transition-colors">
                          commercial positioning
                        </Link>{" "}
                        (such as waste-to-resource, renewable energy, or inclusive value chains).
                      </li>
                      <li>
                        <strong className="text-white">Product / service development roadmap &amp; commercialisation plan:</strong> structuring commercial rollout milestones tied to existing commercial operations, new revenue streams, and{" "}
                        <Link href="/internationalisation" className="text-[#C5A017] underline hover:text-white transition-colors">
                          overseas market expansion
                        </Link>
                        .
                      </li>
                      <li>
                        <strong className="text-white">IP strategy &amp; protection considerations:</strong> reviewing IP and trade secrets protection,{" "}
                        <Link href="/ip-consultant" className="text-[#C5A017] underline hover:text-white transition-colors">
                          IP strategy
                        </Link>
                        , and Freedom to Operate (FTO) considerations (aligned with FT Synergist&apos;s listings on the IPOS GoBusiness IP Grow directory under Innovation Consultancy and IP Strategy Consulting). Formal FTO searches, patent opinions, and legal advice are undertaken by appropriately qualified specialists where required.
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-2 border-t border-white/10 pt-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#C5A017]">
                      Specialist Technical Delivery (Where Required)
                    </h4>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      Actual prototype development, engineering, technical testing, manufacturing process refinement, and small-batch production are delivered by appropriately qualified technical, engineering, or R&amp;D specialists alongside your internal technical team.
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#C5A017]">
                    Official EDGE Eligibility, Project Conditions &amp; Claim Requirements
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-300 leading-relaxed list-disc pl-5">
                    <li>
                      <strong className="text-white">Mandatory prototype / small-batch production:</strong> Projects must include tangible product development activities—actual prototype development and/or small-batch production is mandatory. Under Enterprise Singapore rules, strategy development activities are only supportable as a lead-in to actual prototype development (not as standalone strategy engagements), and proof of the final completed product, service, or prototype is required at claim.
                    </li>
                    <li>
                      <strong className="text-white">Beyond current market standards:</strong> The project must demonstrate clear sustainability-related technological or functional advancement beyond current market standards; routine replacements, standard implementations, or incremental upgrades do not qualify.
                    </li>
                    <li>
                      <strong className="text-white">Competitive advantage &amp; market gaps:</strong> Must enhance competitive advantage in capturing green growth opportunities, with Unique Selling Points (USPs) addressing market gaps (including novel or innovative features such as environmentally friendly and regenerative materials).
                    </li>
                    <li>
                      <strong className="text-white">Existing commercial operations &amp; business growth:</strong> Must demonstrate clear business growth objectives by building upon existing commercial operations and capabilities (e.g. new revenue streams, market expansion, or new capabilities).
                    </li>
                    <li>
                      <strong className="text-white">First-product rule &amp; pivot exception:</strong> The project must not be the development of the company&apos;s first product. However, for established businesses with existing products or services looking to pivot to sustainability solutions, the first-time development of sustainable products or services may be considered.
                    </li>
                    <li>
                      <strong className="text-white">No prior application for grant support:</strong> The company must not have previously applied for grant support for any part of the project.
                    </li>
                    <li>
                      <strong className="text-white">Consultant &amp; independent claim audit requirements:</strong> SS 680 certification issued under a certification scheme operated by a Singapore Accreditation Council (SAC)-accredited personnel certification body is required if a management consultant is engaged. Application requires audited or management-certified financial statements for the last financial year, 3-year projections for revenue growth, cost savings, and overseas sales (if applicable), and 1-year new jobs created (&gt;S$5,000/month). As an independent claim-verification requirement separate from FT Synergist&apos;s advisory team, the applicant company must sign an engagement letter with an auditor from Enterprise Singapore&apos;s Panel of Auditors before claim submission and submit the claim within 14 working days of signing.
                    </li>
                    <li>
                      <strong className="text-white">Non-supported costs:</strong> GST, capital investment outside Singapore, costs related to development of a first product, and routine/incremental technology replacements below industry norms in technological innovation.
                    </li>
                  </ul>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* SECTION D: DELIVERY RESPONSIBILITY MATRIX */}
        <section className="space-y-6">
          <div className="space-y-3">
            <h2 className={PILLAR_H2}>
              Clear Division of Responsibilities: Strategy vs. Specialist Delivery
            </h2>
            <p className={PILLAR_BODY}>
              Effective sustainability execution matches each workstream to the appropriate professional qualification. FT Synergist leads the commercial strategy and management consulting scope directly, and coordinates with appropriately qualified external specialists when sustainability reporting, independent assurance, or technical prototyping is required. Note that Track 1 independent sustainability-report assurance (Option C) and Track 2 independent Panel of Auditors claim verification are distinct requirements and separate from FT Synergist&apos;s advisory team.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/5">
            <table className="min-w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/15 bg-black/60 text-[#C5A017] uppercase tracking-wider text-xs">
                  <th className="p-4 font-bold">Workstream</th>
                  <th className="p-4 font-bold">Lead Responsibility</th>
                  <th className="p-4 font-bold">Qualification / Governance Basis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-gray-300">
                {deliveryMatrixRows.map((row) => (
                  <tr key={row.workstream} className="hover:bg-white/[0.03] transition-colors">
                    <td className="p-4 font-semibold text-white align-top">{row.workstream}</td>
                    <td className="p-4 align-top">{row.lead}</td>
                    <td className="p-4 align-top text-gray-400">{row.basis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION E: DOUBLE MATERIALITY FRAMEWORK */}
        <section className="space-y-8">
          <div className="space-y-3">
            <h2 className={PILLAR_H2}>How We Prioritise: The Double Materiality Lens</h2>
            <p className={PILLAR_BODY}>
              We use <strong className="text-white">Double Materiality</strong> as a structured prioritisation tool to support resource allocation, risk and opportunity assessment, strategy development, and ongoing performance monitoring. Crucially,{" "}
              <strong className="text-white">
                an issue does not need to score highly on both dimensions to be material
              </strong>
              —a topic can be material under Financial Materiality alone, under Impact Materiality alone, or across both dimensions simultaneously.
            </p>
          </div>

          <DoubleMaterialityMatrix />

          <div className="grid md:grid-cols-2 gap-6">
            <div className={PILLAR_CARD + " space-y-2"}>
              <h3 className="font-heading text-lg font-bold text-[#C5A017]">
                Financial Materiality (Outside-In)
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Evaluates how sustainability-related risks and opportunities—such as regulatory shifts, carbon pricing, resource costs, supply-chain disruption, or customer procurement requirements—affect the company&apos;s{" "}
                <strong className="text-white">
                  financial position, performance, cash flows, and prospects
                </strong>
                .
              </p>
            </div>
            <div className={PILLAR_CARD + " space-y-2"}>
              <h3 className="font-heading text-lg font-bold text-[#C5A017]">
                Impact Materiality (Inside-Out)
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Evaluates how the company&apos;s{" "}
                <strong className="text-white">
                  activities, products, services, and value chain affect people and the environment
                </strong>
                , encompassing both positive and negative impacts.
              </p>
            </div>
          </div>

          <p className="text-sm text-gray-400 leading-relaxed">
            Plotting material issues across both dimensions helps leadership sequence investments: addressing high-risk financial exposures, managing significant environmental or social impacts, and concentrating strategic resources where commercial value and ESG priorities reinforce each other.
          </p>
        </section>

        {/* SECTION F: EDGE GRANT GOVERNANCE & BROADER CONTEXT */}
        <section className="space-y-6">
          <h2 className={PILLAR_H2}>Enterprise Singapore EDGE Grant: Core Program Rules</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className={PILLAR_CARD + " space-y-2"}>
              <h3 className="font-heading text-base font-bold text-white">
                1. Support Rates &amp; Shared Annual Cap
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Up to <strong className="text-white">70% support for SMEs</strong> and up to{" "}
                <strong className="text-white">50% support for non-SMEs</strong> for Sustainability activities, subject to a shared{" "}
                <strong className="text-white">S$100,000 annual grant cap</strong> per company across all EDGE activities (refreshed on 1 April each year).
              </p>
            </div>

            <div className={PILLAR_CARD + " space-y-2"}>
              <h3 className="font-heading text-base font-bold text-white">
                2. Company Eligibility
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Business entity must be{" "}
                <strong className="text-white">
                  registered and operating in Singapore on a for-profit basis
                </strong>{" "}
                and have{" "}
                <strong className="text-white">
                  at least 30% ownership (direct or indirect) by Singaporean(s) and/or Singapore PR(s)
                </strong>
                , determined by ultimate individual ownership. Grant eligibility criteria apply continuously until claim submission.
              </p>
            </div>

            <div className={PILLAR_CARD + " space-y-2"}>
              <h3 className="font-heading text-base font-bold text-white">
                3. Pre-Application Restriction
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                The applicant must{" "}
                <strong className="text-white">
                  not have started work or made any payment or deposit to a supplier, vendor, or third party prior to application submission
                </strong>{" "}
                on the Business Grants Portal (BGP).
              </p>
            </div>

            <div className={PILLAR_CARD + " space-y-2"}>
              <h3 className="font-heading text-base font-bold text-white">
                4. Applicant-Only Submission &amp; Reimbursement
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Applications must be submitted directly by the applicant company via{" "}
                <strong className="text-white">BGP Corppass</strong> (third-party companies are not permitted to apply for or manage the grant on behalf of the applicant). Support is disbursed on a{" "}
                <strong className="text-white">reimbursement basis</strong> after verified completion and full payment of approved expenses (14 working days after claim approval via PayNow Corporate; up to 8 weeks via GIRO).
              </p>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-gray-300 leading-relaxed">
            <strong className="text-white">Other EDGE Sustainability Activities:</strong>{" "}
            Enterprise Singapore&apos;s EDGE Sustainability business area also includes two additional activities—<strong>Resource Management &amp; Optimisation</strong> (energy, water, and materials optimisation) and <strong>Sustainability Services</strong> (ESG performance management via ESG rating service providers). FT Synergist focuses specifically on{" "}
            <strong className="text-white">Sustainability Strategy Development</strong> and the strategic/commercial lead-in for{" "}
            <strong className="text-white">Sustainable Product / Service Development</strong>, rather than hardware retrofits or ESG rating software reselling.
          </div>
        </section>

        {/* SECTION G: ADJACENT CAPABILITY PROOF POINTS */}
        <section className="space-y-6">
          <div className="space-y-3">
            <h2 className={PILLAR_H2}>
              Adjacent Advisory Experience Relevant to Strategy &amp; Commercialisation
            </h2>
            <p className="text-sm text-gray-300 bg-[#8F801B]/10 border border-[#8F801B]/40 rounded-xl p-4 leading-relaxed">
              The examples below illustrate FT Synergist&apos;s adjacent management consulting capability in operational transformation, market research, and commercial product positioning.{" "}
              <strong className="text-white">
                They are adjacent capability examples only—not completed sustainability projects, not EDGE Sustainability Grant engagements, and not independently verified sustainability outcomes.
              </strong>
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className={PILLAR_CARD + " space-y-3"}>
              <span className="text-xs font-bold uppercase tracking-wider text-[#C5A017]">
                Adjacent Capability · Operational Workflow &amp; Workforce Productivity
              </span>
              <h3 className="font-heading text-xl font-bold text-white">
                Bestway Cleaning Services (Changi Airport Terminal 2 Operations)
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Advised on operational workflow redesign, performance frameworks, and workforce productivity across high-compliance aviation terminal cleaning operations—demonstrating FT Synergist&apos;s structured approach to diagnostic assessment, operational metrics, and execution roadmaps in complex service environments.
              </p>
            </div>

            <div className={PILLAR_CARD + " space-y-3"}>
              <span className="text-xs font-bold uppercase tracking-wider text-[#C5A017]">
                Adjacent Capability · Market Research &amp; Commercial Positioning
              </span>
              <h3 className="font-heading text-xl font-bold text-white">
                Pawa Bakery
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                Advised on market research, product differentiation, commercial positioning, and business scalability—demonstrating the commercial feasibility and go-to-market discipline FT Synergist applies when structuring product and service development roadmaps.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION H: FAQS */}
        <PillarFAQSection
          heading="Sustainability Strategy & EDGE Grant FAQs"
          items={faqItems}
        />

        {/* SECTION I: CONVERSION BANNER */}
        <PillarConversionBanner
          variant="bottom"
          heading="Scope Your Sustainability Strategy or Sustainable Product Roadmap"
          subheading="Discuss your commercial objectives, material ESG priorities, and EDGE Grant eligibility with Frederick Tan, Principal Management Consultant, FT Synergist (SS 680:2021-Certified Management Consultant · TÜV SÜD · SCMC-1810-P0236 · fredtan@ftsynergist.com)."
          primaryCtaLabel="Book a Business Strategy & Sustainability Sprint"
          onOpenSprintModal={() => openModal("business-strategy")}
        />
      </main>

      <SprintBookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedService={selectedService}
        onSelectService={setSelectedService}
        stickyLabel="Business Strategy & Sustainability Sprint"
        onOpenFromSticky={() => openModal("business-strategy")}
      />

      {/* FOOTER INFRASTRUCTURE */}
      <footer className="w-full border-t border-neutral-800 bg-neutral-900/50">
        <div className="max-w-4xl mx-auto px-6 py-10">
          <CitationFootnotes
            citations={sustainabilityCitations}
            title="Official Statutory & Programme Citations"
            subtitle="Verified against Enterprise Singapore EDGE Grant Sustainability activity pages and the IPOS GoBusiness IP Grow directory."
          />
        </div>
        <div className="w-full border-t border-neutral-800/40 py-6">
          <GeoSemanticAnchors
            primaryHeading="How does FT Synergist approach Sustainability Strategy and EDGE Grant advisory in Singapore?"
            primaryDescription={
              <>
                Led by Principal Management Consultant Frederick Tan (SS 680:2021-Certified Management Consultant · TÜV SÜD · SCMC-1810-P0236), FT Synergist advises Singapore SMEs as a{" "}
                <Link
                  href="/sustainability"
                  className="text-white font-semibold underline hover:text-[#8F801B] transition-colors"
                >
                  Sustainability Consultant Singapore
                </Link>{" "}
                across <strong className="text-white">Sustainability Strategy Development</strong> and the strategic/commercial lead-in for{" "}
                <strong className="text-white">Sustainable Product / Service Development</strong> under Enterprise Singapore&apos;s{" "}
                <Link
                  href="/edge-grant"
                  className="text-white font-semibold underline hover:text-[#8F801B] transition-colors"
                >
                  EDGE Grant
                </Link>
                , coordinating with appropriately qualified specialists where reporting, assurance, or technical prototyping is required.
              </>
            }
          />
        </div>
      </footer>
    </div>
  );
}
