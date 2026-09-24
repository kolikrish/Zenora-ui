import Header from "@/components/landing/layout/Header";
import DocsIntro from "@/components/docs/DocsIntro";
import { buildOriginalEntries } from "@/lib/originalEntries";

const data = buildOriginalEntries();

export const metadata = {
  title: "Introduction | Zenora UI Docs",
  description: "What Zenora UI is, why it exists, and how to get a component into your project.",
};

export default function DocsPage() {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <DocsIntro allComponents={data} />
    </div>
  );
}
