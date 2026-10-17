import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OriginalDetailView from "@/components/detail/OriginalDetailView";
import { buildOriginalEntries } from "@/lib/originalEntries";
import { ORIGINALS } from "@/lib/originalControls";
import { getComponentSource } from "@/lib/componentSource";

const data = buildOriginalEntries();

export function generateStaticParams() {
  return data.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const original = ORIGINALS.find((o) => o.key === slug);

  if (!original) {
    return {
      title: "Component Not Found",
      description: "The requested component could not be found in the Zenora UI library.",
    };
  }

  const title = `${original.name} - ${original.category} Component`;
  const description = `${original.blurb} Live interactive preview, customizable props, and copy-paste React code for ${original.name}.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/components/${slug}`,
    },
    openGraph: {
      title: `${original.name} | Zenora UI`,
      description,
      url: `https://zenora-21.vercel.app/components/${slug}`,
      type: "article",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${original.name} - Zenora UI`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${original.name} | Zenora UI`,
      description,
      images: ["/twitter-image"],
    },
  };
}

export default async function ComponentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = data.find((d) => d.slug === slug);
  if (!entry) notFound();

  const source = await getComponentSource(slug);

  const similar = data
    .filter((d) => d.category === entry.category && d.slug !== entry.slug)
    .slice(0, 8);

  return (
    <div className="h-screen">
      <OriginalDetailView
        key={entry.slug}
        entry={entry}
        similar={similar}
        allComponents={data}
        sourceCode={source?.code}
        fileName={source?.fileName}
      />
    </div>
  );
}
