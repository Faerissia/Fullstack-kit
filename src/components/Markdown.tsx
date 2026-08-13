import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import Mermaid from "./Mermaid";
import type { ReactNode } from "react";

/** ดึงข้อความตรง ๆ ออกจาก tree ของ react element (สำหรับสกัด source ของไดอะแกรม) */
function extractText(node: ReactNode): string {
  if (node == null) return "";
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  // @ts-expect-error - element children
  if (node?.props?.children) return extractText(node.props.children);
  return "";
}

export default function Markdown({ children }: { children: string }) {
  return (
    <div className="prose prose-slate max-w-none prose-headings:scroll-mt-20 prose-headings:font-bold prose-p:leading-relaxed">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[[rehypeHighlight, { ignoreMissing: true }], rehypeRaw]}
        components={{
          // ดักที่ <pre>: ถ้าข้างในเป็น code block ภาษา mermaid → วาดเป็นไดอะแกรม
          pre({ children }) {
            const child: any = Array.isArray(children) ? children[0] : children;
            const cls: string = child?.props?.className || "";
            if (cls.includes("language-mermaid")) {
              const chart = extractText(child?.props?.children);
              return <Mermaid chart={chart} />;
            }
            return <pre>{children}</pre>;
          },
          // ห่อตารางในกล่องเลื่อนแนวนอน (จอแคบอ่านง่าย)
          table({ children }) {
            return (
              <div className="table-wrap">
                <table>{children}</table>
              </div>
            );
          },
          // รูปภาพ: ไอคอนใน /icons/ → inline เล็กไม่มีกรอบ, รูปปกติ → มีกรอบ
          img({ src, alt }) {
            const url = typeof src === "string" ? src : "";
            const isIcon = url.includes("/icons/");
            if (isIcon) {
              // eslint-disable-next-line @next/next/no-img-element
              return <img src={url} alt={alt || ""} loading="lazy" />;
            }
            return (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={url}
                alt={alt || ""}
                loading="lazy"
                className="rounded-xl border border-slate-200"
              />
            );
          },
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
