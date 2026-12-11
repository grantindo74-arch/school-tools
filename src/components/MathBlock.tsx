import katex from 'katex';

interface MathBlockProps {
  latex: string;
  display?: boolean;
}

export function MathBlock({ latex, display = false }: MathBlockProps) {
  const html = katex.renderToString(latex, {
    displayMode: display,
    throwOnError: true,
    strict: false,
  });

  if (display) {
    return (
      <div
        className="math-display"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}
