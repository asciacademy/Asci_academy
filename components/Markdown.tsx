import React, { isValidElement, type ReactNode } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import CodeBlock from './CodeBlock';

function extractCode(children: ReactNode): { code: string; language?: string } {
  if (isValidElement<{ className?: string; children?: ReactNode }>(children)) {
    const cls = children.props.className ?? '';
    const m = /language-([a-z0-9_-]+)/i.exec(cls);
    const raw = Array.isArray(children.props.children)
      ? children.props.children.join('')
      : String(children.props.children ?? '');
    return { code: raw.replace(/\n$/, ''), language: m?.[1] };
  }
  return { code: String(children ?? '').replace(/\n$/, '') };
}

// Lesson bodies are instructor-written Markdown. react-markdown never renders raw HTML,
// so this is safe to show to every learner.
const components: Components = {
  h1: (p) => <h2 className="mt-8 text-[24px] font-extrabold tracking-[-0.02em] text-navy first:mt-0" {...p} />,
  h2: (p) => <h2 className="mt-8 text-[21px] font-extrabold tracking-[-0.01em] text-navy first:mt-0" {...p} />,
  h3: (p) => <h3 className="mt-6 text-[17px] font-bold text-navy" {...p} />,
  p: (p) => <p className="mt-4 leading-[1.75] text-navy-soft first:mt-0" {...p} />,
  ul: (p) => <ul className="mt-4 list-disc space-y-1.5 pl-6 text-navy-soft marker:text-navy-subtle" {...p} />,
  ol: (p) => <ol className="mt-4 list-decimal space-y-1.5 pl-6 text-navy-soft marker:text-navy-muted" {...p} />,
  li: (p) => <li className="pl-1 leading-[1.7]" {...p} />,
  a: ({ href = '', ...p }) => {
    const external = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className="font-semibold text-blue underline decoration-blue/30 underline-offset-2 hover:decoration-blue"
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...p}
      />
    );
  },
  blockquote: (p) => (
    <blockquote
      className="mt-4 rounded-r-xl border-l-4 border-yellow-dark bg-yellow-soft/75 px-4 py-3 text-[15px] text-navy-soft"
      {...p}
    />
  ),
  hr: () => <hr className="my-8 border-navy-border" />,
  table: (p) => (
    <div className="mt-4 overflow-x-auto rounded-xl border border-navy-border bg-white/80">
      <table className="w-full text-left text-[14px]" {...p} />
    </div>
  ),
  th: (p) => <th className="border-b border-navy-border bg-paper-2/80 px-3.5 py-2.5 font-bold text-navy" {...p} />,
  td: (p) => <td className="border-b border-navy-border px-3.5 py-2.5 text-navy-soft" {...p} />,
  pre: ({ children }) => {
    const { code, language } = extractCode(children);
    return <CodeBlock code={code} language={language} />;
  },
  code: ({ className, children, ...p }) =>
    className?.startsWith('language-') || String(children).includes('\n') ? (
      <code className={`font-mono ${className ?? ''}`} {...p}>{children}</code>
    ) : (
      <code className="rounded-md border border-navy/8 bg-lavender-subtle px-1.5 py-0.5 font-mono text-[0.88em] text-navy" {...p}>{children}</code>
    ),
  img: ({ src, alt }) =>
    typeof src === 'string' && src.startsWith('https://') ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt ?? ''} loading="lazy" className="mt-4 max-w-full rounded-xl border border-navy-border" />
    ) : null,
};

export default function Markdown({ children }: { children: string }) {
  return (
    <div className="text-[16px]">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
