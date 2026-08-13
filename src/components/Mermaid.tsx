"use client";

import { useEffect, useId, useRef, useState } from "react";

let renderCounter = 0;

export default function Mermaid({ chart }: { chart: string }) {
  const [svg, setSvg] = useState<string>("");
  const [failed, setFailed] = useState(false);
  const uid = useId().replace(/[:]/g, "");
  const counterRef = useRef(renderCounter++);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          theme: "neutral",
          securityLevel: "loose",
          fontFamily: "inherit",
          flowchart: { useMaxWidth: true, htmlLabels: true, curve: "basis" },
        });
        const { svg } = await mermaid.render(
          `mmd-${uid}-${counterRef.current}`,
          chart.trim()
        );
        if (!cancelled) setSvg(svg);
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chart, uid]);

  return (
    <figure className="my-6 flex flex-col items-center overflow-x-auto rounded-xl border border-slate-200 bg-white p-5">
      {svg ? (
        <div
          className="[&>svg]:h-auto [&>svg]:max-w-full"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : failed ? (
        <pre className="overflow-x-auto rounded-lg bg-slate-100 p-3 text-xs text-slate-500">
          {chart}
        </pre>
      ) : (
        <div className="py-8 text-sm text-slate-400">กำลังวาดไดอะแกรม…</div>
      )}
    </figure>
  );
}
