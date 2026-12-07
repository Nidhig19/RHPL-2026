import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
import "katex/dist/katex.min.css";

const normalizeLatexText = (text = "") =>
  String(text)
    .replace(/\\(emph|textit)\{([^}]*)\}/g, "*$2*")
    .replace(/\\textbf\{([^}]*)\}/g, "**$1**")
    .replace(/\\texttt\{([^}]*)\}/g, "`$1`")
    .replace(/\\textsc\{([^}]*)\}/g, '<span style="font-variant-caps: small-caps;">$1</span>')
    .replace(/\\url\{([^}]*)\}/g, "$1")
    .replace(/\s*\\cite[pt]?\{[^}]*\}/g, "")
    .replace(/``|''/g, '"')
    .replace(/\\([%&#_])/g, "$1")
    .replace(/(?<!\\)~/g, " ");

export default function MathText({ children = "", className = "" }) {
  return (
    <div className={className}>
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[rehypeRaw, [rehypeKatex, { strict: false }]]}
      >
        {normalizeLatexText(children)}
      </ReactMarkdown>
    </div>
  );
}
