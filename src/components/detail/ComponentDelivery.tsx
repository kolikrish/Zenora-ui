"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Copy, Download, Plug, Terminal } from "lucide-react";

type Meta = {
  fileName: string;
  code: string;
  files?: Array<{ name: string; code: string; isEntry?: boolean }>;
  dependencies: string[];
  assets: string[];
};

function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {}
      }}
      className={`flex items-center gap-1 text-[11px] font-normal border rounded-md px-2 py-1 shrink-0 transition-colors cursor-pointer ${
        copied
          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
          : "border-white/10 bg-white/[0.04] text-white/65 hover:text-white hover:border-white/25"
      }`}
    >
      {copied ? <Check size={11} /> : <Copy size={11} />}
      <span>{copied ? "Copied" : label}</span>
    </button>
  );
}

function CommandRow({ command }: { command: string }) {
  return (
    <div className="flex items-center gap-2 bg-[#0d0f14] border border-white/[0.08] rounded-lg px-2.5 py-1.5">
      <Terminal size={11} className="text-[#8286FF]/80 shrink-0" />
      <code className="flex-1 min-w-0 text-[11px] font-mono font-normal text-white/80 overflow-x-auto whitespace-pre no-scrollbar">
        {command}
      </code>
      <CopyButton text={command} />
    </div>
  );
}

export default function ComponentDelivery({ slug }: { slug: string }) {
  const [meta, setMeta] = useState<Meta | null>(null);
  const [tab, setTab] = useState<"cli" | "manual">("cli");

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/components/${slug}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!cancelled) setMeta(d);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const deps = meta?.dependencies ?? [];

  return (
    <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 mb-5">
      <div className="flex items-center justify-between mb-2.5">
        <h3 className="text-xs font-medium text-white/90 tracking-tight">
          Get this component
        </h3>
        <div className="flex items-center gap-0.5 bg-black/50 border border-white/[0.08] rounded-lg p-0.5">
          {(["cli", "manual"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`px-2.5 py-0.5 rounded-md text-[11px] font-normal transition-colors cursor-pointer ${
                tab === t
                  ? "bg-white/12 text-white"
                  : "text-white/45 hover:text-white/75"
              }`}
            >
              {t === "cli" ? "CLI" : "Manual"}
            </button>
          ))}
        </div>
      </div>

      {tab === "cli" ? (
        <div className="space-y-2.5">
          <p className="text-[11.5px] font-light leading-relaxed text-white/55">
            Copies the component
            {meta && meta.files && meta.files.length > 1
              ? ` (${meta.files.length} files)`
              : ""}{" "}
            into your project, installs its dependencies, and pulls down required assets.
          </p>
          <CommandRow command={`npx zenora-ui-registry@latest add ${slug}`} />
          <p className="text-[10.5px] font-light leading-relaxed text-white/40 pt-0.5">
            Writes to{" "}
            <code className="font-mono text-white/65">components/zenora-ui/</code> by
            default; override with{" "}
            <code className="font-mono text-white/65">--dir</code>.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {meta && meta.files && meta.files.length > 1 ? (
            <div className="space-y-2">
              <p className="text-[11.5px] font-light text-white/55">
                This component consists of {meta.files.length} files. Copy each file below into your project:
              </p>
              <div className="space-y-1.5">
                {meta.files.map((file) => {
                  const displayName = file.name.split("/").pop() ?? file.name;
                  return (
                    <div
                      key={file.name}
                      className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#0d0f14] border border-white/[0.07] text-[11px]"
                    >
                      <span className="font-mono font-normal text-white/75 truncate">
                        {file.name}
                        {file.isEntry && (
                          <span className="ml-2 text-[9px] text-white/45 border border-white/10 px-1 py-0.2 rounded">
                            entry
                          </span>
                        )}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        <CopyButton text={file.code} label="Copy" />
                        <a
                          href={`/api/components/${slug}?format=file&file=${encodeURIComponent(displayName)}`}
                          download
                          className="p-1 rounded-md border border-white/10 bg-white/[0.03] hover:border-white/25 text-white/65 hover:text-white transition-colors"
                          title={`Download ${displayName}`}
                        >
                          <Download size={12} />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <p className="text-[11.5px] font-light text-white/55 flex-1 leading-relaxed">
                Copy{meta ? ` ${meta.fileName}` : " the file"} directly — self-contained React + TS.
              </p>
              {meta && <CopyButton text={meta.code} label="Copy" />}
              <a
                href={`/api/components/${slug}?format=file`}
                download
                className="flex items-center gap-1 text-[11px] bg-white text-black rounded-md px-2.5 py-1 font-medium hover:bg-white/90 transition-colors shrink-0"
              >
                <Download size={11} />
                <span>Download</span>
              </a>
            </div>
          )}

          {deps.length > 0 && (
            <div className="pt-1 space-y-1.5">
              <div className="text-[11px] font-light text-white/50">
                Install peer dependencies:
              </div>
              <CommandRow command={`npm install ${deps.join(" ")}`} />
            </div>
          )}
          {meta && deps.length === 0 && (
            <div className="text-[11px] font-light text-white/45">
              No external packages required.
            </div>
          )}

          {meta && meta.assets.length > 0 && (
            <div className="pt-1">
              <div className="text-[11px] font-light text-white/50 mb-1.5">
                Static assets to place in{" "}
                <code className="font-mono text-white/70">public/</code>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {meta.assets.map((a) => (
                  <code
                    key={a}
                    className="text-[10.5px] font-mono text-white/70 bg-[#0d0f14] border border-white/[0.08] rounded px-1.5 py-0.5"
                  >
                    {a}
                  </code>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <Link
        href="/mcp"
        className="mt-3.5 pt-3 border-t border-white/[0.06] flex items-center gap-1.5 text-[11px] font-light text-white/45 hover:text-white/80 transition-colors"
      >
        <Plug size={11} className="text-[#8286FF] shrink-0" />
        <span>Or pull it automatically via the MCP server</span>
      </Link>
    </div>
  );
}
