import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sustainability Consultant Singapore | ESG Strategy & EDGE Grant",
  description:
    "Sustainability Consultant Singapore for SMEs. SS 680:2021-certified management consultant; ESG strategy, sustainability roadmaps & EDGE Grant advisory.",
  keywords: [
    "Sustainability Consultant Singapore",
    "sustainability consulting Singapore",
    "singapore sustainability consulting",
    "ESG consultant Singapore",
    "ESG strategy consultant Singapore",
    "sustainability consultancy Singapore",
    "Sustainability Strategy Development",
    "Sustainable Product / Service Development",
    "EDGE Grant Sustainability Singapore",
    "sustainability reporting Singapore",
  ],
  openGraph: {
    title:
      "Sustainability Consultant Singapore | ESG Strategy & EDGE Grant | FT Synergist",
    description:
      "Sustainability Consultant Singapore for SMEs. SS 680:2021-certified management consultant; ESG strategy, sustainability roadmaps & EDGE Grant advisory.",
    url: "https://www.ftsynergist.com/sustainability",
    type: "website",
  },
  alternates: {
    canonical: "https://www.ftsynergist.com/sustainability",
  },
};

export default function SustainabilityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
