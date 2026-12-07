import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "How to Franchise Your Business in Singapore (2027 Guide)",
  },
  description:
    "Plain-English 2027 Singapore franchising guide by Frederick Tan: unit economics, IPOS trade marks, legal traps, EDGE Grants, AI guardrails & 15-slide PDF.",
  keywords: null,
  alternates: {
    canonical:
      "https://www.ftsynergist.com/insights/how-to-franchise-your-business-in-singapore",
  },
  openGraph: {
    title: "How to Franchise Your Business in Singapore (2027 Guide)",
    description:
      "Plain-English 2027 Singapore franchising guide by Frederick Tan: unit economics, IPOS trade marks, legal traps, EDGE Grants, AI guardrails & 15-slide PDF.",
    url: "https://www.ftsynergist.com/insights/how-to-franchise-your-business-in-singapore",
    siteName: "FT Synergist",
    locale: "en_SG",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Franchise Your Business in Singapore (2027 Guide)",
    description:
      "Plain-English 2027 Singapore franchising guide by Frederick Tan: unit economics, IPOS trade marks, legal traps, EDGE Grants, AI guardrails & 15-slide PDF.",
  },
};

export default function FranchiseSingaporeGuideLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
