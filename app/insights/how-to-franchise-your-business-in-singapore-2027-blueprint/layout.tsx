import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "How to Franchise Your Business in Singapore (2027 Blueprint) | 15-Slide Executive Deck",
  description:
    "Download Frederick Tan's 15-slide 2027 Singapore franchising blueprint: unit economics, IPOS trademarks, Competition Act traps, EDGE Grant co-funding & AI guardrails.",
  keywords: [
    "how to franchise a business in Singapore",
    "franchise consultant Singapore",
    "Singapore franchising blueprint 2027",
    "EDGE Grant franchise consulting Singapore",
    "IPOS trademark franchise Singapore",
    "FLAsia 2027 Marina Bay Sands",
    "AI in franchising Singapore",
    "ASEAN master franchise Singapore",
  ],
  alternates: {
    canonical:
      "https://www.ftsynergist.com/insights/how-to-franchise-your-business-in-singapore-2027-blueprint",
  },
  openGraph: {
    title:
      "How to Franchise Your Business in Singapore (2027 Blueprint) | 15-Slide Executive Deck | FT Synergist",
    description:
      "Companion 15-slide executive briefing deck to Frederick Tan's Franchise.sg feature (22 Dec 2026): unit economics, IPOS IP protection, EDGE Grants, and AI guardrails.",
    url: "https://www.ftsynergist.com/insights/how-to-franchise-your-business-in-singapore-2027-blueprint",
    siteName: "FT Synergist",
    locale: "en_SG",
    type: "article",
  },
};

export default function Franchise2027BlueprintLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
