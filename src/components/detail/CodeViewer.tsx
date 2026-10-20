"use client";

import React, { useMemo } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-tsx";
import "prismjs/components/prism-bash";
import "prismjs/components/prism-json";
import "prismjs/components/prism-css";

interface HighlightedToken {
  type: string;
  content: string;
}

type Line = HighlightedToken[];

function getTokenColor(type: string): string {
  switch (type) {
    case "comment":
    case "prolog":
    case "doctype":
    case "cdata":
      return "text-zinc-500 italic";

    case "keyword":
    case "selector":
    case "important":
    case "atrule":
      return "text-purple-400 font-medium";

    case "string":
    case "char":
    case "attr-value":
      return "text-emerald-400";

    case "function":
    case "function-name":
      return "text-sky-400";

    case "tag":
      return "text-rose-400 font-medium";

    case "attr-name":
      return "text-amber-300";

    case "class-name":
    case "builtin":
    case "type":
      return "text-teal-300";

    case "number":
    case "boolean":
    case "constant":
      return "text-orange-400";

    case "operator":
    case "entity":
    case "url":
      return "text-cyan-300";

    case "punctuation":
      return "text-zinc-400";

    case "property":
    case "variable":
      return "text-zinc-200";

    default:
      return "text-zinc-200";
  }
}

function tokenizeToLines(code: string, language: string = "tsx"): Line[] {
  const grammar = Prism.languages[language] || Prism.languages.tsx || Prism.languages.javascript;
  if (!grammar) {
    return code.split("\n").map((line) => (line ? [{ type: "plain", content: line }] : []));
  }

  const tokens = Prism.tokenize(code, grammar);
  const lines: Line[] = [[]];

  function process(token: string | Prism.Token, inheritedType?: string) {
    if (typeof token === "string") {
      const parts = token.split("\n");
      for (let i = 0; i < parts.length; i++) {
        if (i > 0) lines.push([]);
        if (parts[i].length > 0) {
          lines[lines.length - 1].push({
            type: inheritedType || "plain",
            content: parts[i],
          });
        }
      }
    } else if (Array.isArray(token.content)) {
      for (const sub of token.content) {
        process(sub, token.type || inheritedType);
      }
    } else {
      process(token.content, token.type || inheritedType);
    }
  }

  for (const t of tokens) {
    process(t);
  }

  return lines;
}

interface CodeViewerProps {
  code: string;
  language?: string;
}

export default function CodeViewer({ code, language = "tsx" }: CodeViewerProps) {
  const lines = useMemo(() => {
    if (!code) return [];
    return tokenizeToLines(code, language);
  }, [code, language]);

  if (!code) {
    return null;
  }

  return (
    <div className="w-full font-mono text-xs leading-relaxed overflow-x-auto no-scrollbar selection:bg-purple-500/30 selection:text-white">
      <div className="min-w-fit py-2">
        {lines.map((lineTokens, lineIdx) => (
          <div
            key={lineIdx}
            className="flex hover:bg-white/[0.03] transition-colors rounded-xs group"
          >
            {/* Line number gutter */}
            <span
              className="select-none shrink-0 w-12 pr-4 text-right text-zinc-600 group-hover:text-zinc-400 font-mono text-[11px] leading-relaxed transition-colors"
              aria-hidden="true"
            >
              {lineIdx + 1}
            </span>

            {/* Code content */}
            <span className="flex-1 whitespace-pre pr-6">
              {lineTokens.length === 0 ? (
                <span>&nbsp;</span>
              ) : (
                lineTokens.map((token, tokenIdx) => (
                  <span key={tokenIdx} className={getTokenColor(token.type)}>
                    {token.content}
                  </span>
                ))
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
