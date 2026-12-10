import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { CheckCircle2, MapPin, Award, ArrowRight, Landmark, Building2, TrendingUp, ShieldCheck, Briefcase } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "About FT Synergist | Strategic SME Consultants Singapore",
  },
  description: "Founded by Frederick Tan (SCMC). We are entrepreneurs first and consultants second. Strategic management consulting, cross-border capital allocation, and enterprise scaling.",
  alternates: {
    canonical: "https://www.ftsynergist.com/about",
  },
  openGraph: {
    title: "About FT Synergist | Strategic SME Consultants Singapore",
    description: "Accelerating 100 Entrepreneurs to Impact 100 Million Lives in Asia.",
    url: "https://www.ftsynergist.com/about",
    siteName: "FT Synergist",
    images: [
      {
        url: "/frederick-tan-scmc-certified-edg-consultant.jpg",
        width: 1200,
        height: 630,
        alt: "Frederick Tan - Principal Management Consultant",
      },
    ],
    locale: "en_SG",
    type: "profile",
  },
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white">

      {/* --- JSON-LD PROFILE SCHEMA --- */}
      <Script
        id="about-profile-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "mainEntity": [
              {
                "@type": "Person",
                "name": "Frederick Tan",
                "jobTitle": "Principal Management Consultant",
                "honorificSuffix": "SCMC",
                "image": "https://www.ftsynergist.com/frederick-tan-scmc-certified-edg-consultant.jpg",
                "description": "Strategic consultant specializing in SME scale-up and Enterprise Singapore grants.",
                "sameAs": [
                  "https://www.linkedin.com/in/frederick-tan-scmc/",
                  "https://ipgrow.gobusiness.gov.sg/service-provider-directory/ft-synergist-pte-ltd"
                ],
                "worksFor": {
                  "@type": "Organization",
                  "name": "FT Synergist"
                },
                "hasCredential": {
                  "@type": "EducationalOccupationalCredential",
                  "name": "Singapore Certified Management Consultant (SCMC)",
                  "recognizedBy": {
                    "@type": "Organization",
                    "name": "TÜV SÜD PSB"
                  }
                }
              },
              {
                "@type": "Person",
                "name": "Andrew Ling",
                "jobTitle": "Associate Director — Capital Allocation & Family Office Advisory",
                "description": "Specializing in cross-border capital allocation, family office governance, M&A scaling, and digital banking strategy.",
                "worksFor": {
                  "@type": "Organization",
                  "name": "FT Synergist"
                }
              }
            ]
          }),
        }}
      />

      {/* --- HERO SECTION --- */}
      <section className="relative py-20 md:py-32 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#C5A017]/20 via-black to-black"></div>
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Strategic SME Consultants <br className="hidden md:inline" />
            <span className="text-[#C5A017]">Singapore</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            We are <span className="text-white font-bold">entrepreneurs first</span> and <span className="text-white font-bold">consultants second</span> who have navigated the chaos of scaling up.
          </p>
        </div>
      </section>

      {/* --- THE FOUNDER'S PHILOSOPHY --- */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-start">

            {/* Image Column */}
            <div className="w-full md:w-1/3 sticky top-24">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-[#C5A017]/30 shadow-2xl">
                <Image
                  src="/frederick-tan-scmc-certified-edg-consultant.jpg"
                  alt="Frederick Tan Principal Management Consultant"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  priority
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                  <p className="text-white font-bold text-lg">Frederick Tan</p>
                  <p className="text-[#C5A017] text-sm">Principal Management Consultant (SCMC)</p>
                </div>
              </div>

              {/* LinkedIn Link Below Image */}
              <div className="flex items-center gap-3 mt-6 justify-center md:justify-start">
                <Image
                  src="https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png"
                  alt="LinkedIn"
                  width={24}
                  height={24}
                  className="opacity-70"
                />
                <a href="https://www.linkedin.com/in/frederick-tan-scmc/" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-[#C5A017] hover:underline transition-colors">
                  Connect on LinkedIn
                </a>
              </div>
            </div>

            {/* Text Column (The Founder's Note) */}
            <div className="w-full md:w-2/3">
              <div className="inline-block px-4 py-1.5 mb-6 border border-[#C5A017]/30 rounded-full bg-[#C5A017]/10">
                <span className="text-sm font-bold text-[#C5A017] uppercase tracking-wider">
                  The Founder&apos;s Reality
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white">
                Inspiring a Better World:
              </h2>

              {/* --- FOUNDER NOTE CARD --- */}
              <div
                id="founder-story"
                className="bg-[#f8f9fa] text-[#333] p-8 md:p-10 rounded border-l-[5px] border-[#0f3460] shadow-lg"
              >
                <h3 className="text-[#0f3460] font-bold text-xl md:text-2xl mb-6 font-sans leading-tight">
                  The Founder&apos;s Note: Accelerating 100 Entrepreneurs to Impact 100 Million Lives in Asia.
                </h3>

                <p className="text-base md:text-lg leading-relaxed mb-6">
                  &ldquo;I left the derivatives industry to start an education brand in China because I believed it was the most direct way to give back to society. Later, I took on the challenge of scaling <strong>Adam Khoo Learning Centre</strong> into Indonesia, and subsequently Vietnam and Cambodia.
                </p>

                <p className="text-lg md:text-xl leading-relaxed font-bold text-black mb-6">
                  We didn&apos;t need cash. We needed a market entry roadmap.
                </p>

                <p className="text-base md:text-lg leading-relaxed mb-6">
                  Money without strategy just accelerates chaos. That is why when business owners come to me asking for &lsquo;the max <Link href="/edge-grant" className="text-[#0f3460] font-bold underline decoration-2 hover:text-[#C5A017] transition-colors">EDGE grant</Link>,&rsquo; I often tell them to pause. If you cannot explain your 3-year plan on a napkin, the grant won&apos;t save you—it will drown you.
                </p>

                <p className="text-base md:text-lg leading-relaxed mb-8">
                  At FT Synergist, we are <strong>entrepreneurs first and consultants second</strong>. We build the strategic roadmap I wish I had 20 years ago.&rdquo;
                </p>

                <div className="border-t border-gray-300 pt-6">
                  <p className="font-bold text-[#0f3460] text-lg mb-1">— Frederick Tan (SCMC)</p>
                  <p className="text-sm text-gray-800 font-medium">Founder &amp; Principal Management Consultant</p>
                  <p className="text-sm text-gray-600">FT Synergist</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* --- LEADERSHIP & ADVISORY PARTNERS --- */}
      <section className="py-20 border-t border-white/10 bg-neutral-950">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-4 py-1.5 mb-4 border border-[#C5A017]/30 rounded-full bg-[#C5A017]/10">
              <span className="text-xs font-bold text-[#C5A017] uppercase tracking-widest">
                Strategic Advisory &amp; Capital Practice
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
              Leadership &amp; Strategic Advisory Partners
            </h2>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
              Combining on-the-ground operational mastery with institutional capital deployment and cross-border governance.
            </p>
          </div>

          {/* Andrew Ling Profile Card */}
          <div className="max-w-5xl mx-auto bg-black border border-white/10 rounded-2xl p-8 md:p-12 hover:border-[#C5A017]/40 transition-all shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#C5A017]/5 rounded-full blur-3xl pointer-events-none"></div>

            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
              
              {/* Partner Header Info */}
              <div className="w-full lg:w-1/3 space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#C5A017]/10 border border-[#C5A017]/20 text-[#C5A017]">
                  <Briefcase className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white">Andrew Ling</h3>
                  <p className="text-sm font-semibold text-[#C5A017] mt-1 leading-snug">
                    Associate Director — Capital Allocation &amp; Family Office Advisory
                  </p>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed pt-2 border-t border-neutral-800">
                  Over two decades of senior executive leadership spanning family office investment management, institutional digital banking governance, and high-velocity cross-border venture scaling.
                </p>
              </div>

              {/* 4 Core Pillars Grid */}
              <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* 1. Family Office & Capital Allocation */}
                <div className="p-5 bg-neutral-900/60 border border-neutral-800 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-[#C5A017]">
                    <Landmark className="w-4 h-4" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-white">Family Office &amp; Capital Allocation</h4>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed m-0">
                    Serves as investment professional for a Singaporean family office and Co-Founder of the Family Office Alliance (FOA), overseeing cross-border portfolios, private equity, and HNW capital deployment across Asia and Europe.
                  </p>
                </div>

                {/* 2. Banking & Governance */}
                <div className="p-5 bg-neutral-900/60 border border-neutral-800 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-[#C5A017]">
                    <ShieldCheck className="w-4 h-4" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-white">Banking &amp; Governance</h4>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed m-0">
                    Former Board Member of Finext Eastern Bank (FEB), leading strategic compliance, digital banking development, and regional business growth.
                  </p>
                </div>

                {/* 3. Corporate Scaling & M&A */}
                <div className="p-5 bg-neutral-900/60 border border-neutral-800 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-[#C5A017]">
                    <TrendingUp className="w-4 h-4" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-white">Corporate Scaling &amp; M&amp;A</h4>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed m-0">
                    Over 20 years of operator and investor experience across fintech, med-tech, and Web3, previously driving regional platform expansion that achieved up to 25x EBITDA growth across six Asian markets.
                  </p>
                </div>

                {/* 4. Government & Strategic Initiatives */}
                <div className="p-5 bg-neutral-900/60 border border-neutral-800 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-[#C5A017]">
                    <Building2 className="w-4 h-4" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-white">Government &amp; Strategic Initiatives</h4>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed m-0">
                    Served on the steering committee and advisory board for NTUC’s associate board, contributing to nationwide leadership and enterprise development initiatives alongside Singapore government stakeholders.
                  </p>
                </div>

              </div>

            </div>
          </div>
        </div>
      </section>

      {/* --- CREDENTIALS / TRUST SIGNALS --- */}
      <section className="py-20 border-y border-white/10 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Authority &amp; Track Record</h2>
            <p className="text-gray-400">Why enterprise leaders partner with us.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white/5 p-8 rounded-xl border border-white/10 hover:border-[#C5A017]/50 transition-colors">
              <Award className="w-10 h-10 text-[#C5A017] mb-6" />
              <h3 className="text-xl font-bold mb-3">TÜV SÜD Certified</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                We hold the <strong>SCMC (Singapore Certified Management Consultant)</strong> credential, meeting the strict mandatory requirement set by Enterprise Singapore for grant consultancy.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white/5 p-8 rounded-xl border border-white/10 hover:border-[#C5A017]/50 transition-colors">
              <MapPin className="w-10 h-10 text-[#C5A017] mb-6" />
              <h3 className="text-xl font-bold mb-3">Regional Experience</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Real-world experience scaling brands into complex markets like <strong>Indonesia (Jakarta, Surabaya)</strong> and <strong>Vietnam (Ho Chi Minh)</strong>.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white/5 p-8 rounded-xl border border-white/10 hover:border-[#C5A017]/50 transition-colors">
              <CheckCircle2 className="w-10 h-10 text-[#C5A017] mb-6" />
              <h3 className="text-xl font-bold mb-3">Proven Exits</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Our strategies are designed for valuation. We have helped clients build systems that led to successful <strong>Franchise Models</strong> and <strong>Commercial Exits</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#C5A017] -z-10"></div>
        <div className="container mx-auto px-4 text-center text-black">
          <h2 className="text-4xl font-extrabold mb-6">Ready to Build Your Roadmap?</h2>
          <p className="text-xl font-medium opacity-80 mb-10 max-w-2xl mx-auto">
            Stop chasing free money. Start building a defensible business strategy that gets funded.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-black text-white px-8 py-4 rounded-lg font-bold hover:scale-105 transition-transform"
            >
              Book a 60-Minute Strategy Sprint
            </Link>
            <Link
              href="/edge-grant"
              className="inline-flex items-center justify-center bg-white text-black px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors"
            >
              Explore EDGE Grant <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}