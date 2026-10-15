import { notFound } from "next/navigation";
import OriginalDetailView from "@/components/detail/OriginalDetailView";
import { buildOriginalEntries } from "@/lib/originalEntries";
import { getComponentSource } from "@/lib/componentSource";

const data = buildOriginalEntries();

export function generateStaticParams() {
  return data.map((d) => ({ slug: d.slug }));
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
