import { Metadata } from "next";
import { notFound } from "next/navigation";
import { flagshipProjects } from "@/content/projects";
import { FloodForecastingStudy } from "@/components/work/flood-forecasting-study";
import { PolicyCopilotStudy } from "@/components/work/policy-copilot-study";
import { FencekeepStudy } from "@/components/work/fencekeep-study";
import { FinOpsGraphRAGStudy } from "@/components/work/finops-graphrag-study";
import { MarketIntelligenceStudy } from "@/components/work/market-intelligence-study";
import { HireFlowStudy } from "@/components/work/hireflow-study";
import { NeRFTurntableStudy } from "@/components/work/nerf-turntable-study";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return flagshipProjects.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = flagshipProjects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Case Study Not Found",
    };
  }

  return {
    title: project.title,
    description: project.headline,
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.outcome,
      type: "article",
      images: [
        {
          url: project.coverImage,
          alt: project.coverAlt,
        },
      ],
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = flagshipProjects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  switch (slug) {
    case "flood-forecasting":
      return <FloodForecastingStudy />;
    case "policy-copilot-platform":
      return <PolicyCopilotStudy />;
    case "fencekeep":
      return <FencekeepStudy />;
    case "finops-graphrag":
      return <FinOpsGraphRAGStudy />;
    case "market-intelligence":
      return <MarketIntelligenceStudy />;
    case "hireflow-recruitment":
      return <HireFlowStudy />;
    case "nerf-turntable":
      return <NeRFTurntableStudy />;
    default:
      notFound();
  }
}
