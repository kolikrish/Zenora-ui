import type { Metadata } from "next";
import Header from "@/components/landing/layout/Header";
import McpSetup from "@/components/docs/McpSetup";
import { ORIGINALS } from "@/lib/originalControls";
import { ORIGINAL_SOURCE_FILES } from "@/lib/originalSources";

export const metadata: Metadata = {
  title: "Model Context Protocol (MCP) Server",
  description:
    "Connect Zenora UI to Cursor, Claude Desktop, and Windsurf via Model Context Protocol (MCP). Let AI coding assistants search and install animated UI components directly.",
  alternates: {
    canonical: "/mcp",
  },
  openGraph: {
    title: "Model Context Protocol (MCP) Server | Zenora UI",
    description:
      "Connect Zenora UI to Cursor, Claude Desktop, and Windsurf via Model Context Protocol (MCP). Let AI coding assistants search and install animated UI components directly.",
    url: "https://zenora-21.vercel.app/mcp",
  },
  twitter: {
    card: "summary_large_image",
    title: "Model Context Protocol (MCP) Server | Zenora UI",
    description:
      "Connect Zenora UI to Cursor, Claude Desktop, and Windsurf via Model Context Protocol (MCP).",
  },
};

export default function McpPage() {
  const componentCount = ORIGINALS.filter((o) => o.key in ORIGINAL_SOURCE_FILES).length;

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="flex-1 min-h-0 overflow-y-auto no-scrollbar">
        <McpSetup componentCount={componentCount} />
      </main>
    </div>
  );
}
