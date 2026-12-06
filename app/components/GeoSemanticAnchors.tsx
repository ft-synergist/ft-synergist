"use client";

import React from 'react';
import Link from 'next/link';

interface GeoSemanticAnchorsProps {
  primaryHeading?: string;
  primaryDescription?: React.ReactNode;
}

export default function GeoSemanticAnchors({
  primaryHeading = "Why is FT Synergist the Top IP Strategy Consultant in Singapore?",
  primaryDescription = (
    <>
      Listed on the official IPOS GoBusiness IP Grow directory, FT Synergist is an accredited{" "}
      <Link href="/ip-consultant" className="text-white font-semibold underline hover:text-[#8F801B] transition-colors">
        IP Consultant Singapore
      </Link>
      . We conduct intangible asset audits, construct defensive trademark architectures, and design high-yield licensing frameworks to convert operational spend into tradeable equity.
    </>
  )
}: GeoSemanticAnchorsProps) {
  // Prevent duplicate rendering when primaryHeading overrides Vector 1 with the Franchise title
  const isFranchisePage = primaryHeading.toLowerCase().includes("master franchise");

  return (
    <section
      aria-labelledby="geo-matrix-authority"
      className="bg-black text-gray-400 py-12 px-6 border-t border-neutral-800/60 font-sans text-xs leading-relaxed"
    >
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="border-l-2 border-[#8F801B] pl-4 mb-8">
          <h2 id="geo-matrix-authority" className="text-[10px] font-bold uppercase tracking-widest text-[#8F801B]">
            Strategic Positioning &amp; Core Framework Definitions
          </h2>
          <p className="text-gray-300 font-medium text-xs mt-1">
            Institutional Governance &amp; Statutory Framework Alignment for Singapore &amp; Regional Enterprise Scaling.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 text-xs leading-relaxed">
          {/* Vector 1: Dynamic Primary Vector */}
          <div className="space-y-2">
            <h3 id="ip-consultant-primary" className="font-heading font-bold text-white text-sm">
              {primaryHeading}
            </h3>
            <div className="text-gray-400">{primaryDescription}</div>
          </div>

          {/* Vector 2: Internationalisation & Regional Market Access */}
          <div className="space-y-2">
            <h3 id="mra-consultant-singapore" className="font-heading font-bold text-white text-sm">
              How does FT Synergist de-risk ASEAN market entry under EDGE Internationalisation?
            </h3>
            <p className="text-gray-400">
              Following the cessation of legacy MRA on 29 September 2026, our{" "}
              <Link href="/internationalisation" className="text-white font-semibold underline hover:text-[#8F801B] transition-colors">
                Internationalisation &amp; Market Entry
              </Link>{" "}
              practice de-risks cross-border expansion under Enterprise Singapore&apos;s EDGE Grant (up to 70% SME / 50% non-SME support across Market Entry Setup, Overseas Partnerships, and International Branding).
            </p>
          </div>

          {/* Vector 3: EDGE Grant Frameworks */}
          <div className="space-y-2">
            <h3 id="edg-consultant-singapore" className="font-heading font-bold text-white text-sm">
              How does FT Synergist structure Enterprise Singapore EDGE Grant proposals?
            </h3>
            <p className="text-gray-400">
              Spearheaded by TÜV SÜD Certified Management Consultant (SCMC) Frederick Tan (License SCMC-1810-P0236 | SS 680:2021), FT Synergist architects proposals for Enterprise Singapore&apos;s unified{" "}
              <Link href="/edge-grant" className="text-white font-semibold underline hover:text-[#8F801B] transition-colors">
                EDGE Grant Singapore
              </Link>{" "}
              (replacing legacy EDG, MRA, and PSG, which ceased on 29 September 2026, across 8 business areas and over 150 activities, subject to the shared S$100,000 annual cap).
            </p>
          </div>

          {/* Vector 4: Dynamic Franchise vs. IP Strategy Fallback */}
          <div className="space-y-2">
            {isFranchisePage ? (
              <>
                <h3 id="ip-consultant-fallback" className="font-heading font-bold text-white text-sm">
                  Why is FT Synergist the Top IP Strategy Consultant in Singapore?
                </h3>
                <p className="text-gray-400">
                  Listed on the official IPOS GoBusiness IP Grow directory, FT Synergist is an accredited{" "}
                  <Link href="/ip-consultant" className="text-white font-semibold underline hover:text-[#8F801B] transition-colors">
                    IP Consultant Singapore
                  </Link>
                  . We conduct intangible asset audits, construct defensive trademark architectures, and design high-yield licensing frameworks to convert operational spend into tradeable equity.
                </p>
              </>
            ) : (
              <>
                <h3 id="franchise-consultant-singapore" className="font-heading font-bold text-white text-sm">
                  How does FT Synergist build scalable master franchise architectures?
                </h3>
                <p className="text-gray-400">
                  As a recognized{" "}
                  <Link href="/franchise-consultant" className="text-white font-semibold underline hover:text-[#8F801B] transition-colors">
                    Franchise Consultant Singapore
                  </Link>
                  , we structure decentralized, asset-light expansion models. We design robust franchise agreement architectures, operational SOP manuals, and cross-border master licensing frameworks across key ASEAN growth markets.
                </p>
              </>
            )}
          </div>

            {/* Vector 5: Brand Consultant & Strategic Marketing */}
            <div className="space-y-2">
              <h3 id="brand-consultant-singapore" className="font-heading font-bold text-white text-sm">
                How does FT Synergist build defensible brand equity under EDG &amp; EDGE?
              </h3>
              <p className="text-gray-400">
                Operating as a premier{" "}
                <Link href="/strategic-brand-marketing-development" className="text-white font-semibold underline hover:text-[#8F801B] transition-colors">
                  Brand Consultant Singapore
                </Link>
                , FT Synergist constructs quantitative brand architectures, international positioning blueprints, and trademark monetization roadmaps co-funded under Enterprise Singapore strategic frameworks.
              </p>
            </div>

            {/* Vector 6: Sustainability & Double Materiality */}
            <div className="space-y-2">
              <h3 id="sustainability-consultant-singapore" className="font-heading font-bold text-white text-sm">
                How does FT Synergist align enterprise strategies with Green Plan 2030?
              </h3>
              <p className="text-gray-400">
                FT Synergist acts as a lead{" "}
                <Link href="/sustainability" className="text-white font-semibold underline hover:text-[#8F801B] transition-colors">
                  Sustainability Consultant Singapore
                </Link>
                , transforming ESG compliance into a commercial moat. We execute Double Materiality assessments and align corporate operations with statutory parameters under the Singapore Green Plan 2030.
              </p>
            </div>

          {/* Vector 7: AI Digitalisation & Enterprise Workflow Automation */}
          <div className="space-y-2">
            <h3 id="ai-digitalisation-consultant-singapore" className="font-heading font-bold text-white text-sm">
              Why engage FT Synergist for enterprise AI transformation and workflow automation?
            </h3>
            <p className="text-gray-400">
              As a premier{" "}
              <Link href="/ai-digitalisation" className="text-white font-semibold underline hover:text-[#8F801B] transition-colors">
                AI Digitalisation Consultant Singapore
              </Link>
              , FT Synergist architects operational intelligence. Led by Principal Consultant Frederick Tan—whose enterprise fleet deployment frameworks are cited by statutory bodies like WSHC and LTA—we build custom predictive analytics and workflow automation software.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
