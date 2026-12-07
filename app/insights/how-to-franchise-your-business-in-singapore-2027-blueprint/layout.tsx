import { Metadata } from "next";

export const metadata: Metadata = {
  title: "How to Franchise Your Business in Singapore (2027 Blueprint)",
  description:
    "Plain-English 2027 Singapore franchising guide by Frederick Tan: unit economics, IPOS trade marks, legal traps, EDGE Grants, AI guardrails & 15-slide PDF.",
  alternates: {
    canonical:
      "https://www.ftsynergist.com/insights/how-to-franchise-your-business-in-singapore-2027-blueprint",
  },
  openGraph: {
    title:
      "How to Franchise Your Business in Singapore (2027 Blueprint) | FT Synergist",
    description:
      "Plain-English 2027 Singapore franchising guide by Frederick Tan: unit economics, IPOS trade marks, legal traps, EDGE Grants, AI guardrails & 15-slide PDF.",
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
