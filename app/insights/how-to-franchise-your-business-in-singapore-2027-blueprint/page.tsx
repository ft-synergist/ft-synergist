"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  ExternalLink,
  CheckCircle2,
  Circle,
  Plus,
  Minus,
  FileText,
  Calendar,
  BookOpen,
  ShieldCheck,
  AlertTriangle,
  ChevronRight,
  X,
  Lock,
} from "lucide-react";
import { SprintBookingModal } from "@/components/pillar/SprintBookingModal";
import { SprintKey } from "@/components/pillar/sprintConfig";
import CitationFootnotes, { type CitationItem } from "@/app/components/CitationFootnotes";
import GeoSemanticAnchors from "@/app/components/GeoSemanticAnchors";

const PDF_DOWNLOAD_URL =
  "/ft-synergist-franchise-your-business-singapore-2027-blueprint.pdf";
const FRANCHISE_SG_ARTICLE_URL =
  "https://www.franchise.sg/insights/how-to-franchise-your-business-in-singapore-2027-blueprint";

const tocSections = [
  { id: "key-takeaways", label: "Key Takeaways (BLUF)" },
  { id: "founder-story", label: "1. From Founder to Franchisor" },
  { id: "five-hurdles", label: "2. Five Singapore Hurdles" },
  { id: "readiness-check", label: "3. Readiness Self-Check" },
  { id: "2027-roadmap", label: "4. Q1–Q4 2027 Roadmap" },
  { id: "fees-and-legal", label: "5. Fee Benchmarks & Legal Traps" },
  { id: "grants-funding", label: "6. EDGE Grant & AI Tax Support" },
  { id: "ai-guardrails", label: "7. AI & Shadow AI Guardrails" },
  { id: "faq", label: "8. FAQs, Sources & Author" },
];

const readinessQuestions = [
  {
    id: "profitability",
    title: "1. Proven profitability without you in the outlet every day",
    plainEnglish:
      "At least 2–3 profitable outlets—or 1 flagship running profitably for 18–24 months—managed by hired staff rather than your 60-hour personal hustle.",
  },
  {
    id: "repeatability",
    title: "2. Your secret sauce can be taught to a capable stranger",
    plainEnglish:
      "Recipes, service scripts, quality checklists, and daily workflows can be written down and trained, rather than living only inside one star employee's head.",
  },
  {
    id: "demand",
    title: "3. Real prospective operators actually want to buy it",
    plainEnglish:
      "You have quietly tested interest with 10–15 prospective operators who have liquid capital and clear preference for single-unit or multi-unit ownership.",
  },
  {
    id: "bandwidth",
    title: "4. HQ has cash flow and coaching capacity to support buyers",
    plainEnglish:
      "Collecting an upfront franchise fee is quick; keeping Outlet #1 to #10 profitable requires field coaching, supply-chain discipline, and ongoing HQ attention.",
  },
];

const hurdlesTable = [
  {
    hurdle: "1. Prime Mall Rents & Overheads",
    reality:
      "Major REIT landlords (such as CapitaLand or Frasers) charge high base rents, service fees, and strict reinstatement costs. Thin margins disappear once a 5%–8% royalty is added.",
    designFix:
      "Prove your outlet still pays back its startup cost in 12–24 months AFTER deducting royalties and marketing levies—not before.",
  },
  {
    hurdle: "2. MOM Manpower Caps (35% DRC & PWM)",
    reality:
      "Strict Dependency Ratio Ceilings (35% foreign-worker cap in services) and Progressive Wage Model (PWM) pay rises punish labour-heavy outlets.",
    designFix:
      "Simplify workflows before franchising: shift prep to central kitchens, add self-ordering kiosks, shrink outlet footprints, and cut shift complexity.",
  },
  {
    hurdle: "3. The 6-Million-Person Domestic Ceiling",
    reality:
      "Singapore is a strong testing ground, not a massive domestic volume market. Beyond 8–15 local units, poorly spaced outlets begin stealing sales from each other.",
    designFix:
      "Design your local SOPs and supply chain with regional ASEAN master franchising (Malaysia, Indonesia, Vietnam, Thailand) built in from Day 1.",
  },
  {
    hurdle: "4. No Standalone Singapore Franchise Act",
    reality:
      "Unlike Malaysia or Indonesia, Singapore has no statutory franchise registration or cooling-off law. Disputes fall back on contract law, the Competition Act 2004, and the voluntary FLA Code of Ethics.",
    designFix:
      "Because no statutory safety net fills gaps for you, your written contract is everything. Avoid cheap foreign boilerplate templates.",
  },
  {
    hurdle: "5. IP & Quality-Control Leakage",
    reality:
      "In a compact city like Singapore, one sloppy outlet damages your whole brand overnight—and unregistered brand names invite copycats.",
    designFix:
      "File trade marks with IPOS before pitching a single prospect, and keep crown-jewel recipes or pricing formulas behind tight NDAs.",
  },
];

const roadmapRows = [
  {
    quarter: "Q1 2027 (Months 1–3)",
    phase: "Phase 1 & 2: Economics, IPOS & Grant Scoping",
    deliverables:
      "Model P&L after 5%–8% royalties + 1%–3% levy + REIT rents; target 12–24m payback. File IPOS trade marks (and priority ASEAN filings). Scope EDGE Grant before starting work or paying deposits.",
  },
  {
    quarter: "Q2 2027 (Months 4–6)",
    phase: "Phase 3 & 4: 80–150p Ops Manual & Contracts",
    deliverables:
      "Document daily checklists, POS workflows, and SFA/MOE/CPE compliance so a replacement manager can run Monday's shift if the previous manager resigns Friday. Structure fees and engage Singapore legal counsel for contracts.",
  },
  {
    quarter: "Q3 2027 (Months 7–9)",
    phase: "Phase 5: Pilot Outlets, FLA & FLAsia 2027",
    deliverables:
      "Onboard 1–2 hands-on pilot operators (not passive investors) and fix real-world snags over 90 days. Apply for FLA Singapore membership and debut at FLAsia 2027 (8–10 Sept 2027, Marina Bay Sands).",
  },
  {
    quarter: "Q4 2027 (Months 10–12)",
    phase: "Phase 6: Inaugural Launches & ASEAN Pivot",
    deliverables:
      "Guide first franchisees through site selection, fit-out, and opening. Once local HQ support runs smoothly, package regional ASEAN master franchise terms respecting foreign registration laws.",
  },
];

const feeBenchmarks = [
  {
    item: "Initial Franchise Fee (Local SMEs)",
    benchmark: "S$30,000 – S$150,000",
    plainMeaning:
      "One-time upfront payment covering brand rights, initial training, opening support, and territory allocation (varies by sector and fit-out scope).",
    barWidth: 75,
  },
  {
    item: "F&B Ongoing Royalty",
    benchmark: "5% – 6% of gross revenue",
    plainMeaning:
      "Monthly fee paid by the franchisee to HQ for ongoing brand use, coaching, and system updates—kept balanced so food cost + rent still leave profit.",
    barWidth: 65,
  },
  {
    item: "Retail Ongoing Royalty",
    benchmark: "3% – 5% of gross revenue",
    plainMeaning:
      "Lower percentage reflecting tighter retail gross margins after inventory and prime mall occupancy costs.",
    barWidth: 50,
  },
  {
    item: "Services & Education Royalty",
    benchmark: "4% – 7% of gross revenue",
    plainMeaning:
      "Higher ceiling where proprietary curriculum, software, or IP systems carry lower physical cost of goods sold.",
    barWidth: 72,
  },
  {
    item: "Brand Marketing Fund Levy",
    benchmark: "1% – 3% of gross revenue",
    plainMeaning:
      "Ring-fenced pool collected from all outlets to fund system-wide campaigns—never treated as hidden HQ profit.",
    barWidth: 32,
  },
];

const legalTraps = [
  {
    title: "1. Resale Price Maintenance (Competition Act 2004)",
    jargonLabel: "What founders often assume",
    jargonText: "\"It's my brand, so I can force every franchisee to charge the exact same price.\"",
    plainFix:
      "In Singapore, forcing independent franchisees to stick to a fixed or minimum retail price risks enforcement by the Competition and Consumer Commission of Singapore (CCCS). You can issue Recommended Retail Prices (RRP) or maximum price caps, not hard minimum price floors.",
  },
  {
    title: "2. Undefined Delivery App & Online Zones",
    jargonLabel: "What founders often assume",
    jargonText: "\"A 1.5 km circle around each store protects territories cleanly.\"",
    plainFix:
      "If your contract maps physical shops but ignores GrabFood, Foodpanda, and webstore delivery radii, franchisees will fight over overlapping digital orders within six months. Spell out delivery app catchments and online revenue rules upfront.",
  },
  {
    title: "3. Losing Control of Prime Mall Leases",
    jargonLabel: "What founders often assume",
    jargonText: "\"Let the franchisee sign the CapitaLand or Frasers lease directly so I take less risk.\"",
    plainFix:
      "If the franchisee holds the direct lease and breaches your franchise agreement, they keep the prime mall spot while you lose the location. Hold the head lease and sublet where workable, or negotiate landlord step-in rights upfront.",
  },
  {
    title: "4. Skipping Pre-Contract Cost Transparency",
    jargonLabel: "What founders often assume",
    jargonText: "\"Singapore doesn't require a US-style Franchise Disclosure Document (FDD), so we don't need formal disclosures.\"",
    plainFix:
      "Giving substantiated startup cost ranges and following the voluntary FLA Singapore Code of Ethics builds trust with serious multi-unit buyers and shields you against future misrepresentation disputes.",
  },
];

const grantFundingRows = [
  {
    scheme: "Enterprise Singapore EDGE Grant (Effective 30 Sept 2026)",
    support:
      "Up to 50% SME / up to 30% non-SME (Business Strategic Planning); up to 70% SME / up to 50% non-SME (Internationalisation). Shared S$100,000 annual cap per company (refreshed 1 April).",
    useCase:
      "Franchise business strategy, IP architecture, Market Entry Setup, Identification of Potential Overseas Partnerships, and International Branding.",
    criticalRule:
      "For-profit SG-registered entity with ≥30% Singaporean/PR ultimate individual ownership. Applicant submits via BGP Corppass. No work started and no payment/deposit prior to submission. SS 680 cert (SAC-accredited certification body) required for strategy consulting.",
  },
  {
    scheme: "IRAS 400% Enterprise Innovation Scheme (EIS) Tax Deduction",
    support:
      "400% tax deduction on up to S$50,000 of qualifying AI & innovation spending per Year of Assessment (available through YA 2028).",
    useCase:
      "Funding an internal franchise SOP Q&A bot, POS margin/void anomaly monitoring, or central demand-forecasting workflows.",
    criticalRule:
      "Applies to qualifying innovation/AI expenditures under IRAS EIS conditions; consult your tax advisor on qualifying scope and documentation.",
  },
  {
    scheme: "MySkillsFuture AI Upskilling (HQ Operations Team)",
    support:
      "Course fee subsidies plus complimentary 6-month access to participating AI productivity tools on approved courses.",
    useCase:
      "Training HQ operations and franchise support managers to maintain living SOPs, regional training translations, and brand-safe templates in-house.",
    criticalRule:
      "Best paired with clear internal data rules so staff never paste confidential customer or supplier data into unapproved public tools.",
  },
];

const aiComparisonRows = [
  {
    pillar: "Operations Manuals",
    oldWay: "A 200-page binder or PDF nobody has time to search during Saturday lunch rush.",
    newWay:
      "Private SOP Co-Pilot: Outlet managers query approved manuals, recipes, and vendor lists via WhatsApp or Slack and get exact HQ answers in seconds.",
  },
  {
    pillar: "Outlet Quality Checks",
    oldWay: "Expensive mystery shoppers once a quarter—catching slipping standards months too late.",
    newWay:
      "Daily Photo QA & POS Alerts: Managers snap opening/closing checks while central dashboards spot unusual voids or food-cost dips early.",
  },
  {
    pillar: "Staff Training & ASEAN Rollout",
    oldWay: "HQ trainers flying repeatedly to KL, Jakarta, or Ho Chi Minh City to retrain new hires.",
    newWay:
      "Localised Video SOPs: Adapt HQ training scripts into Bahasa Melayu, Bahasa Indonesia, Thai, or Vietnamese in days instead of months.",
  },
  {
    pillar: "Local Marketing & Lead Screening",
    oldWay: "Slow manual approval for every outlet promo and gut-feel franchise buyer interviews.",
    newWay:
      "Brand-Locked Templates & Smart Screening: Franchisees customise approved promos without breaking logo/pricing rules; CRM filters buyers by liquid capital.",
  },
];

const faqItems = [
  {
    q: "Do I need to register my franchise with the Singapore government before selling?",
    a: "No. Singapore does not have a standalone Franchise Act or statutory franchise registration requirement. Franchising is governed by general contract law, the Competition Act 2004, intellectual property laws under IPOS, and the voluntary FLA Singapore Code of Ethics. However, neighbouring ASEAN markets such as Malaysia, Indonesia, and Vietnam enforce mandatory franchise registrations and pre-contract disclosure waiting periods.",
  },
  {
    q: "How many outlets should I run before franchising my business in Singapore?",
    a: "Ideally 2 to 3 profitable outlets—or at minimum one flagship operating profitably for 18 to 24 months—that run consistently under hired managers without daily founder rescue. Proving unit economics across two different settings (for example, a heartland mall vs. a city-fringe location) gives prospective franchisees realistic confidence.",
  },
  {
    q: "How does Enterprise Singapore's EDGE Grant apply to franchising in 2027?",
    a: "Effective 30 September 2026 (replacing legacy EDG, MRA, and PSG, which ceased on 29 September 2026), Enterprise Singapore's EDGE Grant supports eligible Singapore SMEs at up to 50% (up to 30% non-SME) for Business Strategic Planning, and up to 70% (up to 50% non-SME) for Internationalisation activities such as Identification of Potential Overseas Partnerships, Market Entry Setup, and International Branding—subject to a shared S$100,000 annual grant cap per company refreshed 1 April. Applicants must be for-profit Singapore-registered companies with at least 30% Singaporean/PR ultimate individual ownership, submit directly on BGP via Corppass, and must not start work or make any payment or deposit prior to application submission.",
  },
  {
    q: "Can I require my Singapore franchisees to sell at fixed retail prices?",
    a: "Generally no. Under Singapore's Competition Act 2004, forcing independent franchisees to obey fixed or minimum retail prices (Resale Price Maintenance) risks enforcement action by CCCS. You may issue Recommended Retail Prices (RRP) or maximum price caps, structured properly with a qualified Singapore commercial lawyer.",
  },
  {
    q: "When should I introduce AI tools into a new franchise network?",
    a: "Standardise 70% to 80% of your human workflows first—otherwise AI just scales operational mess faster. Once workflows are stable, layer HQ-governed tools (private SOP co-pilots, photo QA, localised training) under an explicit AI & Data Guardrail Policy in your Operations Manual to prevent Shadow AI drift, PDPA leaks, and brand dilution.",
  },
];

const citations: CitationItem[] = [
  {
    id: 1,
    label: "Franchise.sg — Companion Practitioner Feature (Live 22 Dec 2026)",
    context:
      "How to Franchise Your Business in Singapore (2027 Blueprint): A Practitioner's Playbook on Unit Economics, IP, EDGE Grants & AI, authored by Frederick Tan.",
    url: FRANCHISE_SG_ARTICLE_URL,
  },
  {
    id: 2,
    label: "Enterprise Singapore — EDGE Grant",
    context:
      "Unified grant effective 30 September 2026 across 8 business areas and over 150 activities; up to 50% SME (Business Strategic Planning) / up to 70% SME (Internationalisation); shared S$100,000 annual cap refreshed 1 April; applicant-only BGP Corppass submission.",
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
    label: "Competition and Consumer Commission of Singapore (CCCS)",
    context:
      "Competition Act 2004 guidance on vertical agreements and Resale Price Maintenance (RPM) rules applicable to independent franchise networks.",
    url: "https://www.cccs.gov.sg/",
  },
  {
    id: 5,
    label: "Franchising and Licensing Association (FLA) Singapore",
    context:
      "Voluntary FLA Singapore Code of Ethics and Franchising & Licensing Asia (FLAsia) 2027 (8–10 Sept 2027, Marina Bay Sands).",
    url: "https://www.flasingapore.org/",
  },
];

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
        "How to Franchise Your Business in Singapore (2027 Blueprint) — 15-Slide Boardroom PDF",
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
      <div className="relative w-full max-w-md bg-white text-slate-900 rounded-xl shadow-2xl overflow-hidden border border-slate-200 border-t-4 border-t-[#8F801B]">
        <div className="bg-slate-50 p-6 sm:p-7 border-b border-slate-200">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 transition-colors cursor-pointer"
            aria-label="Close download modal"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8F801B] mb-2">
            <Lock className="w-3.5 h-3.5" />
            <span>Boardroom Presentation Pack (PDF)</span>
          </div>
          <h3 className="font-serif text-2xl font-bold text-slate-900 leading-snug">
            Save the 15-Slide Executive Deck
          </h3>
          <p className="text-slate-600 text-sm mt-2 leading-relaxed">
            Share Frederick Tan&apos;s formatted 16:9 presentation slides with your co-founders, finance lead, or legal team.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              required
              placeholder="e.g. Alex Tan"
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 text-sm focus:border-[#8F801B] focus:ring-2 focus:ring-[#8F801B]/20 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Business Email *
            </label>
            <input
              type="email"
              name="email"
              required
              placeholder="e.g. alex@company.com.sg"
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 text-sm focus:border-[#8F801B] focus:ring-2 focus:ring-[#8F801B]/20 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
              Company / Brand Name *
            </label>
            <input
              type="text"
              name="company"
              required
              placeholder="e.g. Singapore Brand Pte Ltd"
              className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 text-sm focus:border-[#8F801B] focus:ring-2 focus:ring-[#8F801B]/20 outline-none"
            />
          </div>
          <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer pt-1 leading-relaxed">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 accent-[#8F801B]"
            />
            <span>
              I consent to FT Synergist collecting my details under the Singapore PDPA to deliver this 15-slide PDF deck and relevant advisory updates.
            </span>
          </label>
          {errorMsg && (
            <p className="text-xs text-red-600 font-semibold">{errorMsg}</p>
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 px-5 bg-[#8F801B] hover:bg-[#756715] text-white font-bold rounded-lg text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            {isSubmitting ? "Preparing 15-Slide PDF..." : "Download 15-Slide Boardroom PDF"}
          </button>
        </form>
      </div>
    </div>
  );
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "How to Franchise Your Business in Singapore (2027 Blueprint): A Plain-English Playbook on Unit Economics, IP, EDGE Grants & AI",
  description:
    "Plain-English 2027 Singapore franchising guide by Frederick Tan: unit economics, IPOS trade marks, legal traps, EDGE Grants, AI guardrails & 15-slide PDF.",
  author: {
    "@type": "Person",
    name: "Frederick Tan",
    jobTitle: "Principal Management Consultant",
    sameAs: "https://www.linkedin.com/in/frederick-tan-scmc/",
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
  datePublished: "2026-12-01",
  dateModified: "2026-12-07",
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

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.ftsynergist.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Insights",
      item: "https://www.ftsynergist.com/insights",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "How to Franchise Your Business in Singapore (2027 Blueprint)",
      item: "https://www.ftsynergist.com/insights/how-to-franchise-your-business-in-singapore-2027-blueprint",
    },
  ],
};

export default function Franchise2027BlueprintInsightPage() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  const [isSprintOpen, setIsSprintOpen] = useState(false);
  const [selectedService, setSelectedService] =
    useState<SprintKey>("franchise-licensing");

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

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

  const score = checkedIds.length;
  const readinessVerdict =
    score === 4
      ? {
          badge: "4 / 4 · Ready for Q1 2027 Blueprint Build",
          tone: "bg-emerald-50 border-emerald-200 text-emerald-950",
          summary:
            "Your business shows the core operational, demand, and HQ conditions needed to begin unit-economics stress-testing, IPOS trade mark filings, and EDGE Grant scoping before committing vendor deposits.",
        }
      : score >= 2
      ? {
          badge: `${score} / 4 · Close — Fix Weak Links Before Selling Units`,
          tone: "bg-amber-50 border-amber-200 text-amber-950",
          summary:
            "Your concept has promising foundations, but launching franchise sales today risks stalling on whichever items remain unchecked. Use Q1 2027 to close those gaps before recruiting franchisees.",
        }
      : {
          badge: `${score} / 4 · Strengthen Flagship Operations First`,
          tone: "bg-slate-100 border-slate-300 text-slate-900",
          summary:
            "Focus first on proving manager-run profitability and documenting core workflows at your flagship outlet. Franchising an unsystematised outlet multiplies founder headaches rather than profits.",
        };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* 1. EDITORIAL HEADER BAND (McKinsey / Goldman Sachs Clarity) */}
      <header className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-slate-500 mb-6"
          >
            <Link href="/" className="hover:text-slate-900 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/insights" className="hover:text-slate-900 transition-colors">
              Insights
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-slate-800 font-medium">
              2027 Singapore Franchising Blueprint
            </span>
          </nav>

          <div className="max-w-4xl space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#8F801B]">
                Franchisor Blueprint &amp; Expansion Strategy
              </span>
              <span className="text-slate-300">·</span>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                Companion Guide to Franchise.sg Feature (Live 22 Dec 2026)
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-slate-950 tracking-tight leading-[1.15]">
              How to Franchise Your Business in Singapore: A Plain-English 2027 Blueprint
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-3xl">
              No legal fog or textbook jargon—just the practical sequence Singapore founders need to prove unit economics, lock down IP, avoid Competition Act traps, tap Enterprise Singapore&apos;s EDGE Grant, and deploy AI safely.
            </p>

            {/* Author & Credibility Bar */}
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-slate-900">
                  By{" "}
                  <Link href="/about" className="underline decoration-[#8F801B] underline-offset-4 hover:text-[#8F801B]">
                    Frederick Tan
                  </Link>{" "}
                  · Principal Management Consultant, FT Synergist
                </p>
                <p className="text-xs text-slate-500">
                  SS 680:2021-Certified Management Consultant · TÜV SÜD · SCMC-1810-P0236 ·{" "}
                  <a
                    href="https://www.linkedin.com/in/frederick-tan-scmc/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-slate-800"
                  >
                    LinkedIn
                  </a>{" "}
                  · Published 1 Dec 2026 · Updated 7 Dec 2026 · 10 min read
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  onClick={() => setIsDownloadOpen(true)}
                  className="inline-flex items-center gap-2 bg-[#8F801B] hover:bg-[#756715] text-white font-semibold px-4 py-2.5 rounded-lg text-xs tracking-wide transition-colors cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  Download 15-Slide Boardroom PDF
                </button>
                <a
                  href="#readiness-check"
                  className="inline-flex items-center gap-1.5 border border-slate-300 bg-white hover:border-slate-500 text-slate-800 font-semibold px-4 py-2.5 rounded-lg text-xs transition-colors"
                >
                  4-Question Self-Check
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. EDITORIAL 2-COLUMN BODY */}
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* MAIN ARTICLE COLUMN */}
        <article className="lg:col-span-8 space-y-14 max-w-3xl text-slate-700 text-base sm:text-[17px] leading-8">
          {/* BLUF EXECUTIVE SUMMARY */}
          <section
            id="key-takeaways"
            className="scroll-mt-24 bg-slate-50 border border-slate-200 border-l-4 border-l-[#8F801B] rounded-r-xl p-6 sm:p-8 space-y-4"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-[#8F801B] block">
              Key Takeaways at a Glance
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-950">
              What Every Aspiring Singapore Franchisor Needs to Know for 2027
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed list-disc pl-5">
              <li>
                <strong className="text-slate-950">Test profits after fees, not before:</strong>{" "}
                Your unit model should still pay back a franchisee&apos;s investment in{" "}
                <strong className="text-slate-950">12–24 months</strong> after deducting{" "}
                <strong className="text-slate-950">3%–7% royalties</strong>, a{" "}
                <strong className="text-slate-950">1%–3% marketing levy</strong>, REIT mall rents, and PWM wages.
              </li>
              <li>
                <strong className="text-slate-950">No Franchise Act means your contract is everything:</strong>{" "}
                Singapore has no franchise registry, so franchisors must guard against four traps—most critically{" "}
                <strong className="text-slate-950">Resale Price Maintenance</strong> under the Competition Act 2004 and unmapped GrabFood/Foodpanda delivery zones.
              </li>
              <li>
                <strong className="text-slate-950">Tap EDGE Grant &amp; IRAS 400% AI relief in the right order:</strong>{" "}
                Enterprise Singapore&apos;s unified EDGE Grant co-funds up to{" "}
                <strong className="text-slate-950">50% SME</strong> (Business Strategic Planning) and up to{" "}
                <strong className="text-slate-950">70% SME</strong> (Internationalisation), capped at{" "}
                <strong className="text-slate-950">S$100,000/year</strong>—provided you apply on BGP Corppass{" "}
                <em>before</em> starting work or paying any deposit.
              </li>
              <li>
                <strong className="text-slate-950">Standardise 70%–80% of human work before adding AI:</strong>{" "}
                Private SOP Q&amp;A bots and photo quality checks save HQ overhead, while ungoverned{" "}
                <strong className="text-slate-950">&ldquo;Shadow AI&rdquo;</strong> fractures outlet consistency and creates Singapore PDPA risk.
              </li>
            </ul>
          </section>

          {/* SECTION 1: FOUNDER STORY */}
          <section id="founder-story" className="scroll-mt-24 space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-950 leading-snug">
              1. A Note From One Founder to Another: Why Great Outlets Still Fail as Franchises
            </h2>
            <p>
              Almost every successful Singapore business owner hits the same quiet crossroads around year three or four. Your flagship outlet is packed, customers know your name, and friends start asking over coffee: <em>&ldquo;Eh, when are you opening in the East? Let me buy a franchise from you.&rdquo;</em>
            </p>
            <p>
              Earlier in my career, helping scale <strong>I Can Read</strong> taught me how much discipline it takes to turn a deeply human, specialised service into something another operator can deliver consistently without the founder standing in the room. Later, when I founded and built <strong>Adam Khoo Learning Centre</strong> from the ground up—and eventually built an enterprise sturdy enough to exit cleanly in 2018—I learned a lesson I share with every founder who sits across from me:
            </p>
            <blockquote className="my-6 pl-6 border-l-4 border-red-700 bg-red-50/40 py-4 pr-6 rounded-r-lg font-serif text-lg sm:text-xl text-slate-900 italic leading-relaxed">
              &ldquo;Running a great business and running a great franchise are two completely different professions. When you run one outlet, your customer is the consumer. When you become a franchisor, your customer is the franchisee—and your product is a repeatable, profitable business system.&rdquo;
            </blockquote>
            <p>
              If you plan to franchise in <strong>2027</strong>, you do not need thick theory. You need a realistic sequence designed around Singapore&apos;s actual market constraints.
            </p>
          </section>

          {/* SECTION 2: 5 SINGAPORE HURDLES (UNGATED HTML TABLE) */}
          <section id="five-hurdles" className="scroll-mt-24 space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-950 leading-snug">
              2. What Are the 5 Singapore Hurdles You Must Design Around?
            </h2>
            <p>
              Five structural realities shape every franchise rollout in Singapore heading into 2027. None should stop a strong business model, but overlooking even one will squeeze franchisee cash flow or trigger legal friction within the first year.
            </p>

            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
              <table className="min-w-full border-collapse text-left text-sm">
                <thead className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="p-4 font-semibold">Singapore Hurdle</th>
                    <th className="p-4 font-semibold">What Happens on the Ground</th>
                    <th className="p-4 font-semibold">How Smart Franchisors Design Around It</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {hurdlesTable.map((row) => (
                    <tr key={row.hurdle} className="hover:bg-slate-50/70 align-top">
                      <td className="p-4 font-bold text-slate-950 whitespace-nowrap">
                        {row.hurdle}
                      </td>
                      <td className="p-4 text-slate-600 leading-relaxed">{row.reality}</td>
                      <td className="p-4 text-slate-800 font-medium leading-relaxed">
                        {row.designFix}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* SECTION 3: INTERACTIVE 4-QUESTION READINESS SELF-CHECK */}
          <section
            id="readiness-check"
            className="scroll-mt-24 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#8F801B]">
                Interactive Diagnostic · 60-Second Gut Check
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-950">
                3. Is Your Business Actually Franchise-Ready?
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Tick every statement that is already true for your business today (no guesswork) to see where you stand before spending on manuals or contracts:
              </p>
            </div>

            <div className="space-y-3">
              {readinessQuestions.map((q) => {
                const isChecked = checkedIds.includes(q.id);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => toggleCheck(q.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                      isChecked
                        ? "bg-white border-[#8F801B] ring-1 ring-[#8F801B]/30 shadow-sm"
                        : "bg-white border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    {isChecked ? (
                      <CheckCircle2 className="h-5 w-5 text-[#8F801B] shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="h-5 w-5 text-slate-300 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1">
                      <p className="font-semibold text-slate-950 text-sm sm:text-base">
                        {q.title}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {q.plainEnglish}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className={`p-5 rounded-xl border space-y-3 ${readinessVerdict.tone}`}>
              <p className="text-xs font-bold uppercase tracking-wider">
                {readinessVerdict.badge}
              </p>
              <p className="text-sm leading-relaxed">{readinessVerdict.summary}</p>
              <div className="pt-1 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openSprintModal("franchise-licensing")}
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-4 py-2 rounded-lg text-xs transition-colors cursor-pointer"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Discuss Score in a 60-Min Sprint
                </button>
                <button
                  type="button"
                  onClick={() => setIsDownloadOpen(true)}
                  className="inline-flex items-center gap-2 bg-white border border-slate-300 hover:border-slate-500 text-slate-900 font-semibold px-4 py-2 rounded-lg text-xs transition-colors cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5 text-[#8F801B]" />
                  Save 15-Slide Readiness Deck (PDF)
                </button>
              </div>
            </div>
          </section>

          {/* SECTION 4: Q1–Q4 2027 STEP-BY-STEP ROADMAP + VISUAL TIMELINE */}
          <section id="2027-roadmap" className="scroll-mt-24 space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-950 leading-snug">
              4. Your Q1–Q4 2027 Step-by-Step Roadmap to FLAsia 2027 &amp; ASEAN
            </h2>
            <p>
              If your goal is to launch cleanly in 2027—and step onto the exhibition floor at{" "}
              <strong>Franchising &amp; Licensing Asia (FLAsia) 2027</strong> from{" "}
              <strong>8–10 September 2027 at Marina Bay Sands</strong>—work through six clear phases across four quarters.
            </p>

            {/* In Plain English Box */}
            <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-5 space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#8F801B]">
                In Plain English · What Does &ldquo;Unit Economics&rdquo; Actually Mean?
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                It simply means: <strong>how much money one individual outlet makes or loses</strong> after paying rent, staff, ingredients, royalties, and marketing fees. A brand with high total revenue can still have weak unit economics if each individual store barely breaks even after royalties.
              </p>
            </div>

            {/* Visual Timeline Figure */}
            <figure className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                {[
                  { q: "Q1 2027", label: "Numbers, IP & Grants", bar: "bg-slate-900" },
                  { q: "Q2 2027", label: "Manuals & Contracts", bar: "bg-[#8F801B]" },
                  { q: "Q3 2027", label: "Pilot + FLAsia (Sept)", bar: "bg-red-700" },
                  { q: "Q4 2027", label: "Launches & ASEAN", bar: "bg-emerald-700" },
                ].map((step, idx) => (
                  <div key={step.q} className="bg-white border border-slate-200 rounded-lg p-3.5 space-y-2">
                    <div className={`h-1.5 w-full rounded-full ${step.bar}`} />
                    <span className="text-[11px] font-mono font-bold text-slate-500 block">
                      PHASE {idx === 0 ? "1–2" : idx === 1 ? "3–4" : idx === 2 ? "5" : "6"} · {step.q}
                    </span>
                    <p className="text-sm font-bold text-slate-950">{step.label}</p>
                  </div>
                ))}
              </div>
              <figcaption className="text-xs text-slate-500">
                Figure 1: Four-quarter 2027 build sequence connecting pre-commitment EDGE Grant scoping (Q1) to pilot testing and public launch at FLAsia 2027 (Q3).
              </figcaption>
            </figure>

            {/* Roadmap Semantic Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
              <table className="min-w-full border-collapse text-left text-sm">
                <thead className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="p-4 font-semibold">Timeline</th>
                    <th className="p-4 font-semibold">Phase Focus</th>
                    <th className="p-4 font-semibold">Concrete Action &amp; Milestones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {roadmapRows.map((row) => (
                    <tr key={row.quarter} className="hover:bg-slate-50/70 align-top">
                      <td className="p-4 font-bold text-slate-950 whitespace-nowrap">
                        {row.quarter}
                      </td>
                      <td className="p-4 font-semibold text-[#8F801B]">{row.phase}</td>
                      <td className="p-4 text-slate-700 leading-relaxed">{row.deliverables}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* SECTION 5: 2027 FEE BENCHMARKS (VISUAL CHART + TABLE) & 4 LEGAL TRAPS */}
          <section id="fees-and-legal" className="scroll-mt-24 space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-950 leading-snug">
              5. How Are Singapore Franchise Fees Priced in 2027—and Which 4 Legal Traps Catch Founders?
            </h2>
            <p>
              Before hiring lawyers to draft agreements, align your commercial terms with realistic 2027 Singapore market norms. Over-pricing royalties starves early franchisees; under-pricing starves your HQ support team.
            </p>

            {/* Visual Horizontal Range Chart */}
            <figure className="bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
              <h3 className="text-sm font-bold text-slate-950 uppercase tracking-wider">
                2027 Singapore Franchise Fee &amp; Royalty Benchmarks
              </h3>
              <div className="space-y-4">
                {feeBenchmarks.map((fee) => (
                  <div key={fee.item} className="space-y-1.5">
                    <div className="flex flex-wrap justify-between gap-2 text-sm">
                      <span className="font-semibold text-slate-900">{fee.item}</span>
                      <span className="font-mono font-bold text-[#8F801B]">
                        {fee.benchmark}
                      </span>
                    </div>
                    <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-slate-900 rounded-full"
                        style={{ width: `${fee.barWidth}%` }}
                      />
                    </div>
                    <p className="text-xs text-slate-600">{fee.plainMeaning}</p>
                  </div>
                ))}
              </div>
              <figcaption className="text-xs text-slate-500 pt-2 border-t border-slate-200">
                Figure 2: Typical Singapore SME franchisor benchmarks compiled from practitioner fee modelling (varies by capital expenditure, support intensity, and supply-chain rebates).
              </figcaption>
            </figure>

            {/* 4 Legal Traps in Plain English */}
            <div className="space-y-4 pt-2">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-950">
                Four Legal Traps Translated Into Plain English
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {legalTraps.map((trap) => (
                  <div
                    key={trap.title}
                    className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5 shadow-sm"
                  >
                    <h4 className="font-bold text-slate-950 text-base">{trap.title}</h4>
                    <p className="text-xs italic text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                      <strong className="not-italic text-slate-700">{trap.jargonLabel}:</strong>{" "}
                      {trap.jargonText}
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">{trap.plainFix}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500 italic">
                Governance note: FT Synergist advises on commercial franchise architecture, unit economics, and IP strategy; formal legal agreements, Competition Act 2004 opinions, and trade mark filings are undertaken by qualified Singapore commercial lawyers and registered trade mark agents where required.
              </p>
            </div>
          </section>

          {/* SECTION 6: EDGE GRANT & TAX INCENTIVES (S.O.T. ALIGNED HTML TABLE) */}
          <section id="grants-funding" className="scroll-mt-24 space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-950 leading-snug">
              6. How Can Singapore Grants &amp; Tax Relief Co-Fund Your 2027 Franchise Build?
            </h2>
            <p>
              Following the cessation of legacy EDG, MRA, and PSG on 29 September 2026, Enterprise Singapore consolidated grant support into the unified{" "}
              <Link href="/edge-grant" className="font-semibold text-[#8F801B] underline hover:text-slate-950">
                EDGE Grant
              </Link>{" "}
              (effective 30 September 2026, covering 8 business areas and over 150 activities). Combined with IRAS AI tax deductions and MySkillsFuture, founders can offset a meaningful share of system-building costs—provided they sequence applications properly.
            </p>

            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
              <table className="min-w-full border-collapse text-left text-sm">
                <thead className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="p-4 font-semibold">Programme</th>
                    <th className="p-4 font-semibold">Support Rate &amp; Cap</th>
                    <th className="p-4 font-semibold">Franchise Build Use Case</th>
                    <th className="p-4 font-semibold">Non-Negotiable Rule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {grantFundingRows.map((row) => (
                    <tr key={row.scheme} className="hover:bg-slate-50/70 align-top">
                      <td className="p-4 font-bold text-slate-950">{row.scheme}</td>
                      <td className="p-4 text-slate-800 font-medium leading-relaxed">
                        {row.support}
                      </td>
                      <td className="p-4 text-slate-600 leading-relaxed">{row.useCase}</td>
                      <td className="p-4 text-slate-700 leading-relaxed">{row.criticalRule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* SECTION 7: AI FORCE MULTIPLIER VS SHADOW AI */}
          <section id="ai-guardrails" className="scroll-mt-24 space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-950 leading-snug">
              7. AI in Franchising (2027): Useful Co-Pilot—or Quiet &ldquo;Shadow AI&rdquo; Risk?
            </h2>
            <p>
              Used well, AI solves the day-to-day support bottlenecks that once required a large franchise HQ. Used carelessly across 10 independent outlets, it fractures quality overnight.
            </p>

            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
              <table className="min-w-full border-collapse text-left text-sm">
                <thead className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="p-4 font-semibold">Franchise Function</th>
                    <th className="p-4 font-semibold">The Old Way (High Friction)</th>
                    <th className="p-4 font-semibold">The 2027 Guardrailed AI Way</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {aiComparisonRows.map((row) => (
                    <tr key={row.pillar} className="hover:bg-slate-50/70 align-top">
                      <td className="p-4 font-bold text-slate-950 whitespace-nowrap">
                        {row.pillar}
                      </td>
                      <td className="p-4 text-slate-600 leading-relaxed">{row.oldWay}</td>
                      <td className="p-4 text-slate-800 leading-relaxed">{row.newWay}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-red-50/70 border border-red-200 rounded-xl p-5 sm:p-6 space-y-3">
              <div className="flex items-center gap-2 text-red-800 font-bold text-sm">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>In Plain English: What Is &ldquo;Shadow AI&rdquo; and Why Standardise 70%–80% First?</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                <strong>&ldquo;Shadow AI&rdquo;</strong> happens when outlet managers quietly use unapproved public AI chatbots to answer customers, rewrite recipes, or tweak pricing without HQ knowing. Across a multi-unit network, that creates five headaches: broken SOP consistency, <strong>Singapore PDPA</strong> leaks when staff paste customer records into public tools, voice-cloned CEO payment scams, diluted trade mark visuals, and over-optimistic mall footfall estimates.
              </p>
              <p className="text-sm text-slate-900 font-semibold">
                2027 Practitioner Rule: Standardise 70%–80% of your human workflows first, then add an explicit AI &amp; Data Guardrail Policy inside your Operations Manual.
              </p>
            </div>
          </section>

          {/* SECTION 8: FAQS + METHODOLOGY + AUTHOR BIO */}
          <section id="faq" className="scroll-mt-24 space-y-10">
            <div className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-950">
                8. Frequently Asked Questions (2027 Singapore Franchisors)
              </h2>
              <div className="space-y-3">
                {faqItems.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={item.q}
                      className="border border-slate-200 rounded-xl overflow-hidden bg-white"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between gap-4 p-5 text-left font-semibold text-slate-950 text-sm sm:text-base hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <span>{item.q}</span>
                        {isOpen ? (
                          <Minus className="h-4 w-4 text-[#8F801B] shrink-0" />
                        ) : (
                          <Plus className="h-4 w-4 text-slate-400 shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Methodology & Primary Sources */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-2.5 text-sm">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <BookOpen className="h-4 w-4 text-[#8F801B]" />
                <span>Methodology &amp; Verification Basis</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                This blueprint synthesises FT Synergist&apos;s practitioner experience building and scaling franchise networks alongside statutory programme parameters verified against Enterprise Singapore&apos;s official EDGE Grant documentation (23 Nov 2026 lock), the IPOS GoBusiness IP Grow IA/IP taxonomy (16 Nov 2026 lock), CCCS Competition Act 2004 guidance, and FLA Singapore governance standards. Fee and royalty ranges represent illustrative Singapore SME market benchmarks rather than guaranteed returns.
              </p>
            </div>

            {/* Author Bio Box */}
            <div className="border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row gap-5 items-start bg-white">
              <div className="h-12 w-12 rounded-full bg-slate-900 text-[#C5A017] font-serif font-bold text-lg flex items-center justify-center shrink-0">
                FT
              </div>
              <div className="space-y-2 text-sm">
                <p className="font-bold text-slate-950 text-base">
                  Frederick Tan · Principal Management Consultant, FT Synergist
                </p>
                <p className="text-xs font-semibold text-[#8F801B] uppercase tracking-wider">
                  SS 680:2021-Certified Management Consultant · TÜV SÜD · SCMC-1810-P0236
                </p>
                <p className="text-slate-600 leading-relaxed">
                  Frederick advised on scaling <em>I Can Read</em>, founded and built <em>Adam Khoo Learning Centre</em> to a 2018 exit, and leads FT Synergist Pte Ltd (listed on the{" "}
                  <strong className="text-slate-800">IPOS GoBusiness IP Grow directory</strong> under{" "}
                  <em>Branding Strategy</em>, <em>Innovation Consultancy</em>, <em>IP Brokerage and Licensing</em>, and <em>IP Strategy Consulting</em>). Contact:{" "}
                  <a href="mailto:fredtan@ftsynergist.com" className="underline text-slate-900">
                    fredtan@ftsynergist.com
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 9: BOTTOM CONVERSION SPLIT CTA */}
          <section className="bg-slate-900 text-white rounded-2xl p-8 sm:p-10 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C5A017]">
                Next Step for 2027 Planning
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold">
                Share the 15-Slide Deck Internally—or Stress-Test Your Model Live
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                Download the formatted 15-slide presentation PDF for your leadership team, or book a 60-minute Franchise &amp; IP Strategy Sprint to pressure-test royalties, IP protection, and EDGE Grant eligibility before committing capital.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => openSprintModal("franchise-licensing")}
                className="inline-flex items-center gap-2 bg-[#8F801B] hover:bg-[#7a6c16] text-white font-bold px-6 py-3.5 rounded-lg text-sm transition-colors cursor-pointer"
              >
                Book Franchise &amp; IP Strategy Sprint
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsDownloadOpen(true)}
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-950 font-bold px-6 py-3.5 rounded-lg text-sm transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4 text-[#8F801B]" />
                Download 15-Slide Boardroom PDF
              </button>
            </div>
          </section>
        </article>

        {/* RIGHT STICKY RAIL (TOC + VOLUNTARY PDF LEAD CAPTURE + PRACTICE LINKS) */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          {/* Jump-Link TOC */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-900">
              On This Page
            </p>
            <nav aria-label="Table of Contents">
              <ul className="space-y-2 text-sm">
                {tocSections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="text-slate-600 hover:text-[#8F801B] hover:underline transition-colors block py-0.5"
                    >
                      {sec.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Boardroom Presentation Pack (Lead Capture Without Gating HTML Content) */}
          <div className="bg-slate-900 text-white rounded-xl p-6 space-y-4 border-t-4 border-t-[#8F801B] shadow-md">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C5A017]">
              <FileText className="h-4 w-4" />
              <span>15-Slide Executive Presentation</span>
            </div>
            <h3 className="font-serif text-xl font-bold leading-snug">
              Take the 2027 Franchise Playbook to Your Co-Founder Meeting
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Every framework on this page packaged into a clean, print-ready 16:9 slide deck with our 90-day pre-2027 execution checklist.
            </p>
            <button
              type="button"
              onClick={() => setIsDownloadOpen(true)}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#8F801B] hover:bg-[#756715] text-white font-bold px-4 py-3 rounded-lg text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Download 15-Slide PDF
            </button>
            <a
              href={FRANCHISE_SG_ARTICLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white underline pt-1"
            >
              Companion Feature on Franchise.sg (22 Dec)
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* Related FT Synergist Pillar Pages */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-900">
              <ShieldCheck className="h-4 w-4 text-[#8F801B]" />
              <span>Related Advisory Practices</span>
            </div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/franchise-consultant" className="text-slate-700 hover:text-[#8F801B] font-medium flex items-center justify-between">
                  <span>Franchise Consultancy Singapore</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
              <li>
                <Link href="/ip-consultant" className="text-slate-700 hover:text-[#8F801B] font-medium flex items-center justify-between">
                  <span>IP Strategy &amp; Licensing</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
              <li>
                <Link href="/internationalisation" className="text-slate-700 hover:text-[#8F801B] font-medium flex items-center justify-between">
                  <span>ASEAN Internationalisation</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
              <li>
                <Link href="/edge-grant" className="text-slate-700 hover:text-[#8F801B] font-medium flex items-center justify-between">
                  <span>EnterpriseSG EDGE Grant</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
              <li>
                <Link href="/ai-digitalisation" className="text-slate-700 hover:text-[#8F801B] font-medium flex items-center justify-between">
                  <span>AI Digitalisation &amp; SOPs</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </div>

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
      <footer className="w-full border-t border-neutral-800 bg-neutral-900 text-white">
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
                —aligned with Enterprise Singapore&apos;s unified{" "}
                <Link
                  href="/edge-grant"
                  className="text-white font-semibold underline hover:text-[#8F801B] transition-colors"
                >
                  EDGE Grant
                </Link>{" "}
                (up to 50% SME Business Strategic Planning / up to 70% SME Internationalisation).
              </>
            }
          />
        </div>
      </footer>
    </div>
  );
}
