"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  Lock,
  X,
  ShieldCheck,
  AlertTriangle,
  Layers,
  Cpu,
  Globe,
  ExternalLink,
  Presentation,
  Scale,
} from "lucide-react";
import { ScrollDwellTrigger } from "@/components/ScrollDwellTrigger";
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
import CitationFootnotes, { type CitationItem } from "@/app/components/CitationFootnotes";
import GeoSemanticAnchors from "@/app/components/GeoSemanticAnchors";

const PDF_DOWNLOAD_URL =
  "/ft-synergist-franchise-your-business-singapore-2027-blueprint.pdf";
const FRANCHISE_SG_ARTICLE_URL =
  "https://www.franchise.sg/insights/how-to-franchise-your-business-in-singapore-2027-blueprint";

const DownloadGate = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [consent, setConsent] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!consent) {
      setErrorMsg("Please accept the PDPA consent statement to proceed.");
      return;
    }
    setErrorMsg("");
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      company: formData.get("company") as string,
      reportName:
        "How to Franchise Your Business in Singapore (2027 Blueprint) — 15-Slide Executive Deck",
      consent: true,
      pagePath:
        "/insights/how-to-franchise-your-business-in-singapore-2027-blueprint",
    };

    try {
      const res = await fetch("/api/lead-capture", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Failed to capture lead");
      }

      const win =
        typeof window !== "undefined"
          ? (window as Window & { gtag?: (...args: unknown[]) => void })
          : undefined;
      if (win?.gtag) {
        win.gtag("event", "lead_form_submit", {
          event_category: "lead_generation",
          event_label:
            "How to Franchise Your Business in Singapore (2027 Blueprint) 15-Slide Deck",
          lead_type: "pdf_download",
          page_path:
            "/insights/how-to-franchise-your-business-in-singapore-2027-blueprint",
        });
      }

      window.open(PDF_DOWNLOAD_URL, "_blank");
      onClose();
    } catch (error) {
      console.error("Lead submission error:", error);
      window.open(PDF_DOWNLOAD_URL, "_blank");
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-neutral-900 rounded-none shadow-2xl overflow-hidden border border-neutral-800 border-t-4 border-[#8F801B]">
        <div className="bg-black p-8 text-center border-b border-neutral-800">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-neutral-500 hover:text-white transition-colors cursor-pointer"
            aria-label="Close download modal"
          >
            <X size={24} />
          </button>
          <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-[#8F801B]/10 border border-[#8F801B]/20">
            <Lock className="w-8 h-8 text-[#8F801B]" />
          </div>
          <h3 className="font-heading text-2xl font-bold text-white mb-2">
            Unlock 15-Slide Executive Deck (PDF)
          </h3>
          <p className="text-neutral-400 text-sm">
            Enter your business details to download Frederick Tan&apos;s 15-slide
            widescreen deck: <em>How to Franchise Your Business in Singapore (2027 Blueprint)</em>.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-4 bg-black">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              required
              placeholder="e.g. Alex Tan"
              className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 text-white text-sm focus:border-[#8F801B] outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
              Business Email *
            </label>
            <input
              type="email"
              name="email"
              required
              placeholder="e.g. alex@company.com.sg"
              className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 text-white text-sm focus:border-[#8F801B] outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
              Company / Brand Name *
            </label>
            <input
              type="text"
              name="company"
              required
              placeholder="e.g. Singapore Brand Pte Ltd"
              className="w-full px-4 py-3 bg-neutral-900 border border-neutral-700 text-white text-sm focus:border-[#8F801B] outline-none"
            />
          </div>
          <label className="flex items-start gap-2.5 text-xs text-neutral-400 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 accent-[#8F801B]"
            />
            <span>
              I consent to FT Synergist collecting my details under the Singapore PDPA to deliver this executive briefing deck and relevant advisory updates.
            </span>
          </label>
          {errorMsg && <p className="text-xs text-red-400 font-semibold">{errorMsg}</p>}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 px-6 bg-[#8F801B] hover:bg-[#7a6c16] text-white font-bold uppercase tracking-wider text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            {isSubmitting ? "Preparing Deck..." : "Download 15-Slide Executive PDF"}
          </button>
        </form>
      </div>
    </div>
  );
};

const slideMap = [
  { num: "01", group: "Cover & Thesis", title: "How to Franchise Your Business in Singapore (2027 Blueprint)", note: "Companion executive deck to Frederick Tan's 22 Dec 2026 Franchise.sg feature." },
  { num: "02", group: "Executive Summary", title: "From Flagship Outlet to Franchise System", note: "Lessons from scaling I Can Read and building Adam Khoo Learning Centre to its 2018 exit." },
  { num: "03", group: "Reality Check", title: "5 Singapore Hurdles You Must Design Around", note: "REIT mall rents, MOM 35% DRC & PWM, 6M ceiling, no Franchise Act, and IP leakage." },
  { num: "04", group: "Diagnostic", title: "Are You Franchise-Ready? The 4-Question Gut Check", note: "Manager-run profit (18–24m), teachable systems, 10–15 buyer interviews, and HQ bandwidth." },
  { num: "05", group: "Section Divider", title: "The 2027 Step-by-Step Franchisor Blueprint", note: "Six phases across Q1–Q4 2027 culminating in FLAsia 2027 (8–10 Sept, Marina Bay Sands)." },
  { num: "06", group: "Q1 2027 (M1–M3)", title: "Unit Economics Stress-Test, IPOS & Grant Scoping", note: "12–24 month post-royalty payback, IPOS + ASEAN trademark filings, and pre-BGP grant scoping." },
  { num: "07", group: "Q2 2027 (M4–M6)", title: "80–150 Page Operations Manual & Fee Benchmarks", note: "Friday-to-Monday SOP litmus test; S$30K–S$150K initial fee; sector royalties & 1%–3% levy." },
  { num: "08", group: "Legal Governance", title: "4 Legal Traps That Catch Singapore Franchisors Off Guard", note: "Competition Act 2004 (CCCS), delivery app zones, prime REIT step-in rights, and FLA disclosure." },
  { num: "09", group: "Q3–Q4 2027", title: "Pilot Validation, FLAsia 2027 & ASEAN Master Pivot", note: "1–2 hands-on pilot outlets, FLA Singapore membership, FLAsia launch, and MY/ID/VN compliance." },
  { num: "10", group: "Section Divider", title: "Funding & AI Force Multipliers", note: "De-risking the 2027 build with Singapore grants, EIS tax deductions, and AI guardrails." },
  { num: "11", group: "Co-Funding", title: "EDGE Grant, IRAS 400% AI Deduction & MySkillsFuture", note: "Up to 50% SME Business Strategy / up to 70% SME Internationalisation (S$100K annual cap) + EIS." },
  { num: "12", group: "AI Leverage", title: "AI in Franchising (2027): Old Way vs. AI-Catalyzed", note: "Living RAG SOP co-pilots, daily photo QA & POS alerts, ASEAN video localisation, and smart CRM." },
  { num: "13", group: "AI Governance", title: "The Quiet Danger: 5 Shadow AI Risks & The 70–80% Rule", note: "Broken SOPs, Singapore PDPA leaks, voice-clone scams, IP dilution, and hallucinated site forecasts." },
  { num: "14", group: "Proprietary Lens", title: "Why Battle-Tested Beats Theory + 90-Day Action Plan", note: "FT Synergist practitioner edge (SS 680:2021 + IPOS IP Grow) and Days 1–90 execution sequence." },
  { num: "15", group: "Executive CTA", title: "60-Minute Franchise & IP Strategy Sprint", note: "Stress-test unit economics, IP protection, and EDGE Grant eligibility before committing capital." },
];

const faqItems: PillarFAQItem[] = [
  {
    q: "Do I need to register my franchise with the Singapore government before selling?",
    a: "No. Singapore does not have a standalone Franchise Act or statutory franchise registration requirement. Franchising is governed by general contract law, the Competition Act 2004, intellectual property laws under IPOS, and the voluntary FLA Singapore Code of Ethics. However, neighbouring ASEAN markets such as Malaysia, Indonesia, and Vietnam enforce mandatory franchise registrations and disclosure timelines.",
  },
  {
    q: "How many outlets should I operate before franchising my business in Singapore?",
    a: "Ideally 2 to 3 profitable outlets—or at minimum one flagship operating profitably for 18 to 24 months—that run consistently under hired managers rather than constant founder intervention. Proving replicability across different locations (such as a heartland mall vs. a city-fringe unit) gives prospective franchisees grounded confidence in unit economics.",
  },
  {
    q: "How can Enterprise Singapore's EDGE Grant support a 2027 franchise build?",
    a: "Effective 30 September 2026 (replacing legacy EDG, MRA, and PSG), the EDGE Grant supports eligible Singapore SMEs at up to 50% for general Business Strategic Planning activities (up to 30% for non-SMEs) and up to 70% for Internationalisation activities such as Identification of Potential Overseas Partnerships, Market Entry Setup, and International Branding (up to 50% for non-SMEs), subject to a shared S$100,000 annual cap per company refreshed 1 April. Applicants must be registered and operating in Singapore on a for-profit basis with at least 30% Singaporean/PR ultimate individual ownership, submit directly via BGP Corppass, and must not start work or make any payment or deposit prior to application submission.",
  },
  {
    q: "Can I require Singapore franchisees to sell at fixed minimum retail prices?",
    a: "Generally no. Under Singapore's Competition Act 2004, enforcing fixed or minimum retail prices (Resale Price Maintenance) on independent franchisees risks enforcement action by the Competition and Consumer Commission of Singapore (CCCS). Franchisors may issue Recommended Retail Prices (RRP) or maximum price caps, structured with a qualified Singapore commercial lawyer.",
  },
  {
    q: "When should I introduce AI into a newly franchised network?",
    a: "Standardize 70% to 80% of your core human workflows first, then layer AI where it genuinely improves consistency or support speed (such as private RAG SOP co-pilots, daily photo QA checks, and localised ASEAN training modules). Embed an explicit AI & Data Guardrail Policy in your Operations Manual to prevent Shadow AI drift, PDPA data leaks, and IP dilution.",
  },
];

const citations: CitationItem[] = [
  {
    id: 1,
    label: "Franchise.sg — Companion Practitioner Article (Live 22 Dec 2026)",
    context:
      "How to Franchise Your Business in Singapore (2027 Blueprint): A Practitioner's Playbook on Unit Economics, IP, EDGE Grants & AI, authored by Frederick Tan.",
    url: FRANCHISE_SG_ARTICLE_URL,
  },
  {
    id: 2,
    label: "Enterprise Singapore — EDGE Grant",
    context:
      "Unified grant effective 30 September 2026 across 8 business areas and over 150 activities; up to 50% SME (Business Strategy) / up to 70% SME (Internationalisation); shared S$100,000 annual cap refreshed 1 April; applicant-only BGP Corppass submission; reimbursement basis.",
    url: "https://www.enterprisesg.gov.sg/financial-support/edge-grant",
  },
  {
    id: 3,
    label: "IPOS GoBusiness IP Grow Directory",
    context:
      "FT Synergist Pte Ltd listed under Branding Strategy, Innovation Consultancy, IP Brokerage and Licensing, and IP Strategy Consulting.",
    url: "https://www.gobusiness.gov.sg/ip-grow/",
  },
  {
    id: 4,
    label: "Competition and Consumer Commission of Singapore (CCCS) — Competition Act 2004",
    context:
      "Guidance on vertical agreements and Resale Price Maintenance (RPM) prohibitions applicable to independent franchise networks in Singapore.",
    url: "https://www.cccs.gov.sg/",
  },
  {
    id: 5,
    label: "Franchising and Licensing Association (FLA) Singapore",
    context:
      "Voluntary FLA Singapore Code of Ethics for franchisors and organizer of Franchising & Licensing Asia (FLAsia) 2027 at Marina Bay Sands.",
    url: "https://www.flasingapore.org/",
  },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "How to Franchise Your Business in Singapore (2027 Blueprint): 15-Slide Executive Deck",
  description:
    "Companion 15-slide executive briefing deck to Frederick Tan's Franchise.sg feature (22 Dec 2026), covering unit economics, IPOS trademarks, Competition Act traps, Enterprise Singapore EDGE Grants, and AI guardrails.",
  author: {
    "@type": "Person",
    name: "Frederick Tan",
    jobTitle: "Principal Management Consultant",
    worksFor: {
      "@type": "Organization",
      name: "FT Synergist",
      url: "https://www.ftsynergist.com",
    },
  },
  publisher: {
    "@type": "Organization",
    name: "FT Synergist",
    url: "https://www.ftsynergist.com",
  },
  datePublished: "2026-12-22",
  url: "https://www.ftsynergist.com/insights/how-to-franchise-your-business-in-singapore-2027-blueprint",
  isBasedOn: FRANCHISE_SG_ARTICLE_URL,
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

export default function Franchise2027BlueprintInsightPage() {
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  const [isSprintOpen, setIsSprintOpen] = useState(false);
  const [selectedService, setSelectedService] =
    useState<SprintKey>("franchise-licensing");

  const trackLead = (label: string) => {
    const win =
      typeof window !== "undefined"
        ? (window as Window & { gtag?: (...args: unknown[]) => void })
        : undefined;
    if (win?.gtag) {
      win.gtag("event", "generate_lead", {
        event_category: "engagement",
        event_label: label,
        value: 1,
      });
    }
  };

  const openSprintModal = (preset: SprintKey = "franchise-licensing") => {
    setSelectedService(preset);
    setIsSprintOpen(true);
    trackLead("franchise_2027_blueprint_sprint_click");
  };

  return (
    <div className={PILLAR_PAGE_SHELL}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <ScrollDwellTrigger
        onTrigger={() => setIsDownloadOpen(true)}
        dwellSeconds={35}
        storageKey="ft_franchise_2027_deck_shown"
      />

      {/* Ambient Background Glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#8F801B]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-red-900/15 rounded-full blur-[120px]" />
      </div>

      {/* HERO */}
      <PillarHero
        badge="15-Slide Executive Deck · Companion to Franchise.sg Feature (Live 22 Dec 2026)"
        badgeIcon={<Presentation className="h-3.5 w-3.5" />}
        h1Main="How to Franchise Your Business in Singapore"
        h1Accent="2027 Executive Blueprint (15 Slides)"
        subheader="A practitioner's playbook on Singapore unit economics, IPOS trademark protection, Competition Act traps, Enterprise Singapore EDGE Grants, and AI guardrails—built from lived founder-to-exit experience scaling I Can Read and Adam Khoo Learning Centre."
        expertBoxLabel="Executive Deck Overview & Companion Article"
        expertBoxContent={
          <div className="space-y-4">
            <p className="text-sm md:text-base text-gray-200 leading-relaxed">
              <strong className="text-white">
                Running a great business and running a great franchise are two completely different professions.
              </strong>{" "}
              This 15-slide FT Synergist Executive Series deck distils Frederick Tan&apos;s 22 December 2026{" "}
              <strong className="text-white">Franchise.sg</strong> feature into a boardroom-ready 2027 roadmap covering Q1–Q4 execution, FLAsia 2027 (8–10 Sept, Marina Bay Sands), and ASEAN master franchising.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                onClick={() => setIsDownloadOpen(true)}
                className="inline-flex items-center gap-2 bg-[#8F801B] hover:bg-[#7a6c16] text-white font-bold px-5 py-2.5 rounded-lg text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4" />
                Download 15-Slide PDF Deck
              </button>
              <a
                href={FRANCHISE_SG_ARTICLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C5A017] hover:underline"
              >
                Read Companion Article on Franchise.sg (22 Dec)
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        }
        ctaHeading="Stress-Test Your 2027 Franchise Readiness & EDGE Eligibility"
        ctaSubheading="Book a 60-minute Franchise & IP Strategy Sprint with Frederick Tan, Principal Management Consultant, FT Synergist (SS 680:2021-Certified Management Consultant · TÜV SÜD · SCMC-1810-P0236)."
        primaryCtaLabel="Book Franchise & IP Strategy Sprint"
        onOpenSprintModal={() => openSprintModal("franchise-licensing")}
        policyNotice={
          <>
            <div className="space-y-1">
              <p className="text-[#C5A017] font-bold uppercase tracking-wider text-xs">
                Enterprise Singapore EDGE Grant · Verified Co-Funding Alignment
              </p>
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                Up to <strong className="text-white">50% SME support</strong> for{" "}
                <strong className="text-white">Business Strategic Planning</strong> and up to{" "}
                <strong className="text-white">70% SME support</strong> for{" "}
                <strong className="text-white">Internationalisation</strong> (shared S$100,000 annual cap, refreshed 1 April; no work or deposit prior to BGP submission).
              </p>
            </div>
            <Link
              href="/edge-grant"
              className="shrink-0 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C5A017] hover:underline"
            >
              EDGE Grant Guide
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </>
        }
      />

      <main className={PILLAR_MAIN}>
        {/* SECTION 1: COMPLETE 15-SLIDE DECK ARCHITECTURE */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C5A017]">
                FT Synergist Executive Series · 16:9 Widescreen PDF
              </span>
              <h2 className={PILLAR_H2}>Inside the 15-Slide 2027 Franchisor Blueprint</h2>
            </div>
            <button
              onClick={() => setIsDownloadOpen(true)}
              className="shrink-0 inline-flex items-center gap-2 border border-[#8F801B] text-[#C5A017] hover:bg-[#8F801B] hover:text-white font-bold px-5 py-2.5 rounded-lg text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Unlock Full 15-Slide Deck
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {slideMap.map((s) => (
              <div
                key={s.num}
                className="bg-white/5 border border-white/10 rounded-xl p-5 space-y-2 hover:border-[#8F801B]/50 transition-colors"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-[#C5A017]">
                    SLIDE {s.num}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-gray-400">
                    {s.group}
                  </span>
                </div>
                <h3 className="font-heading text-sm font-bold text-white leading-snug">
                  {s.title}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">{s.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 2: 5 SINGAPORE HURDLES + 4 LEGAL TRAPS */}
        <section className={PILLAR_GOVERNANCE_CARD}>
          <div className="flex items-center gap-2 text-[#C5A017]">
            <Scale className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-widest">
              Slides 03 &amp; 08 Preview · Singapore Structural Reality
            </span>
          </div>
          <h2 className={PILLAR_H2}>
            5 Singapore Hurdles &amp; 4 Legal Traps Built Into the Playbook
          </h2>
          <p className={PILLAR_BODY}>
            Because Singapore has no standalone Franchise Act or statutory cooling-off law, franchise economics and contracts carry the entire burden of network protection. The deck maps out how to design around{" "}
            <strong className="text-white">REIT mall rents</strong>,{" "}
            <strong className="text-white">MOM 35% DRC &amp; PWM manpower caps</strong>, the{" "}
            <strong className="text-white">6-million-person domestic ceiling</strong>, and four legal traps:
          </p>
          <div className="grid md:grid-cols-2 gap-4 pt-2">
            <div className="bg-black/50 p-5 rounded-xl border border-white/10 space-y-1.5">
              <h3 className="font-heading text-sm font-bold text-white">
                1. Resale Price Maintenance (Competition Act 2004)
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Enforcing fixed minimum retail prices on independent franchisees risks CCCS enforcement. Use Recommended Retail Prices (RRP) or maximum price caps instead.
              </p>
            </div>
            <div className="bg-black/50 p-5 rounded-xl border border-white/10 space-y-1.5">
              <h3 className="font-heading text-sm font-bold text-white">
                2. Undefined Delivery &amp; Digital Boundaries
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Physical radius clauses fail when GrabFood, Foodpanda, and e-commerce catchments overlap. Define digital territories explicitly upfront.
              </p>
            </div>
            <div className="bg-black/50 p-5 rounded-xl border border-white/10 space-y-1.5">
              <h3 className="font-heading text-sm font-bold text-white">
                3. Prime REIT Real Estate Control
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Hold head leases and sublet where viable, or negotiate landlord step-in rights with major REITs so a franchisee default does not cost you a flagship site.
              </p>
            </div>
            <div className="bg-black/50 p-5 rounded-xl border border-white/10 space-y-1.5">
              <h3 className="font-heading text-sm font-bold text-white">
                4. Pre-Contract Disclosure &amp; IPOS Registration
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Register marks with IPOS before pitching prospects and follow the voluntary FLA Singapore Code of Ethics with substantiated startup ranges.
              </p>
            </div>
          </div>
          <p className="text-xs text-gray-400 pt-1">
            Governance note: FT Synergist advises on commercial franchise architecture, unit economics, and IP strategy; formal legal agreements, Competition Act opinions, and trademark filings are undertaken with qualified Singapore commercial lawyers and IP specialists where required.
          </p>
        </section>

        {/* SECTION 3: AI FORCE MULTIPLIER VS SHADOW AI */}
        <section className={PILLAR_CARD + " space-y-5"}>
          <div className="flex items-center gap-2 text-[#C5A017]">
            <Cpu className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-widest">
              Slides 12 &amp; 13 Preview · AI Governance in Franchising
            </span>
          </div>
          <h2 className={PILLAR_H2}>
            AI as a Force Multiplier—Only After Standardising 70%–80% of Core Workflows
          </h2>
          <p className={PILLAR_BODY}>
            In 2027, private RAG SOP co-pilots, daily photo QA checks, and localised ASEAN training modules allow lean HQs to support multi-outlet networks effectively—supported by IRAS&apos;s{" "}
            <strong className="text-white">400% Enterprise Innovation Scheme (EIS) AI tax deduction</strong> (up to S$50,000 qualifying AI spend per YA through YA 2028) and{" "}
            <Link href="/ai-digitalisation" className="text-[#C5A017] underline hover:text-white transition-colors">
              structured AI digitalisation
            </Link>
            .
          </p>
          <div className="p-4 rounded-xl bg-red-950/30 border border-red-800/40 flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              <strong className="text-white">The Quiet Danger (&ldquo;Shadow AI&rdquo;):</strong>{" "}
              Ungoverned franchisee AI adoption splinters SOP consistency, creates Singapore PDPA data leaks, invites voice-clone impersonation scams, dilutes trademarks, and risks hallucinated site forecasts. Slide 13 details the binding{" "}
              <strong className="text-white">AI &amp; Data Guardrail Policy</strong> to embed inside your Operations Manual.
            </p>
          </div>
        </section>

        {/* SECTION 4: CROSS-CAPABILITY ALIGNMENT */}
        <section className="grid md:grid-cols-3 gap-6">
          <div className={PILLAR_CARD + " space-y-3"}>
            <Layers className="h-6 w-6 text-[#C5A017]" />
            <h3 className="font-heading text-lg font-bold text-white">
              Franchise Architecture
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Stress-test unit economics, 80–150 page Operations Manuals, and franchisee selection criteria before launching at FLAsia 2027.
            </p>
            <Link
              href="/franchise-consultant"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C5A017] hover:underline"
            >
              Franchise Consultancy <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className={PILLAR_CARD + " space-y-3"}>
            <ShieldCheck className="h-6 w-6 text-[#C5A017]" />
            <h3 className="font-heading text-lg font-bold text-white">
              IP Strategy &amp; Licensing
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Separate operational know-how from crown-jewel trade secrets and structure royalty models aligned with FT Synergist&apos;s IPOS GoBusiness IP Grow listings.
            </p>
            <Link
              href="/ip-consultant"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C5A017] hover:underline"
            >
              IP Strategy &amp; Advisory <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className={PILLAR_CARD + " space-y-3"}>
            <Globe className="h-6 w-6 text-[#C5A017]" />
            <h3 className="font-heading text-lg font-bold text-white">
              ASEAN Master Franchising
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Design beyond Singapore&apos;s 6-million-person ceiling for Malaysia, Indonesia, Vietnam, and Thailand under EDGE Internationalisation (up to 70% SME support).
            </p>
            <Link
              href="/internationalisation"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C5A017] hover:underline"
            >
              Internationalisation <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* SECTION 5: FAQS */}
        <PillarFAQSection
          heading="2027 Singapore Franchisor Blueprint FAQs"
          items={faqItems}
        />

        {/* SECTION 6: CONVERSION BANNER */}
        <PillarConversionBanner
          variant="bottom"
          heading="Download the 15-Slide Deck or Book Your 2027 Franchise Sprint"
          subheading="Evaluate your unit economics, IP protection, and Enterprise Singapore EDGE Grant eligibility with Frederick Tan, Principal Management Consultant, FT Synergist (SS 680:2021-Certified Management Consultant · TÜV SÜD · SCMC-1810-P0236 · fredtan@ftsynergist.com)."
          primaryCtaLabel="Book Franchise & IP Strategy Sprint"
          onOpenSprintModal={() => openSprintModal("franchise-licensing")}
        />
      </main>

      <DownloadGate
        isOpen={isDownloadOpen}
        onClose={() => setIsDownloadOpen(false)}
      />

      <SprintBookingModal
        isOpen={isSprintOpen}
        onClose={() => setIsSprintOpen(false)}
        selectedService={selectedService}
        onSelectService={setSelectedService}
        stickyLabel="Franchise & IP Strategy Sprint"
        onOpenFromSticky={() => openSprintModal("franchise-licensing")}
      />

      {/* FOOTER INFRASTRUCTURE */}
      <footer className="w-full border-t border-neutral-800 bg-neutral-900/50">
        <div className="max-w-4xl mx-auto px-6 py-10">
          <CitationFootnotes
            citations={citations}
            title="Official Statutory, Programme & Companion Citations"
            subtitle="Verified against Enterprise Singapore EDGE Grant documentation, IPOS GoBusiness IP Grow, CCCS, FLA Singapore, and Frederick Tan's Franchise.sg feature."
          />
        </div>
        <div className="w-full border-t border-neutral-800/40 py-6">
          <GeoSemanticAnchors
            primaryHeading="How does FT Synergist structure franchise systems and ASEAN master franchising under EDGE?"
            primaryDescription={
              <>
                Led by Principal Management Consultant Frederick Tan (SS 680:2021-Certified Management Consultant · TÜV SÜD · SCMC-1810-P0236), FT Synergist advises Singapore SMEs across{" "}
                <Link
                  href="/franchise-consultant"
                  className="text-white font-semibold underline hover:text-[#8F801B] transition-colors"
                >
                  Franchise Consultancy Singapore
                </Link>
                ,{" "}
                <Link
                  href="/ip-consultant"
                  className="text-white font-semibold underline hover:text-[#8F801B] transition-colors"
                >
                  IP Strategy &amp; Licensing
                </Link>
                , and{" "}
                <Link
                  href="/internationalisation"
                  className="text-white font-semibold underline hover:text-[#8F801B] transition-colors"
                >
                  ASEAN Internationalisation
                </Link>
                —leveraging Enterprise Singapore&apos;s EDGE Grant (up to 50% SME Business Strategy / up to 70% SME Internationalisation).
              </>
            }
          />
        </div>
      </footer>
    </div>
  );
}
