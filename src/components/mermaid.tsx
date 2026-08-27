"use client";

import { useEffect, useId, useState } from "react";
import { cn } from "@project-docs-foundry/ui/lib/utils";
import { useAppearance } from "@project-docs-foundry/ui/shared/appearance-provider";

interface MermaidProps { chart: string; className?: string }
interface MermaidRenderResult { key: string; svg: string }

let mermaidPromise: ReturnType<typeof importMermaid> | undefined;
function importMermaid() { return import("mermaid"); }
function loadMermaid() { mermaidPromise ??= importMermaid(); return mermaidPromise; }

export function Mermaid({ chart, className }: MermaidProps) {
  const reactId = useId();
  const { effectiveMode } = useAppearance();
  const [result, setResult] = useState<MermaidRenderResult | null>(null);
  const [hasError, setHasError] = useState(false);
  const theme = effectiveMode === "dark" ? "dark" : effectiveMode === "light" ? "default" : null;
  const renderKey = `${chart}:${theme ?? "pending"}`;
  const renderId = `mermaid-${reactId.replaceAll(":", "")}`;

  useEffect(() => {
    let active = true;
    async function renderDiagram() {
      if (!theme) return;
      try {
        const { default: mermaid } = await loadMermaid();
        mermaid.initialize({ flowchart: { useMaxWidth: true }, fontFamily: "inherit", securityLevel: "strict", startOnLoad: false, theme });
        const { svg } = await mermaid.render(renderId, chart.replaceAll("\\n", "\n"));
        if (active) { setHasError(false); setResult({ key: renderKey, svg }); }
      } catch {
        if (active) { setHasError(true); setResult(null); }
      }
    }
    void renderDiagram();
    return () => { active = false; };
  }, [chart, renderId, renderKey, theme]);

  if (hasError) return <div className={cn("my-6 overflow-x-auto rounded-xl border bg-muted/20 p-4", className)} role="alert"><p className="font-medium text-sm">Unable to render diagram.</p><pre className="mt-3 whitespace-pre-wrap font-mono text-muted-foreground text-xs">{chart}</pre></div>;
  if (!result || result.key !== renderKey) return <div aria-hidden="true" className={cn("my-6 min-h-40 rounded-xl border bg-muted/20", className)} />;
  return <div className={cn("my-6 overflow-x-auto rounded-xl border bg-muted/20 p-4 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full", className)} dangerouslySetInnerHTML={{ __html: result.svg }} />;
}
