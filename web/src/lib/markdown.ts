export type MarkdownBlock = { kind: 'heading'; level: 1 | 2; text: string } | { kind: 'paragraph'; text: string };

/** Parses the small Markdown subset used in READMEs: `#`/`##` headings and paragraphs. */
export function parseMarkdown(source: string): MarkdownBlock[] {
  return source
    .split(/\n{2,}/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map<MarkdownBlock>((chunk) => {
      const heading = /^(#{1,2})\s+(.*)$/.exec(chunk);
      if (heading) return { kind: 'heading', level: heading[1]?.length === 1 ? 1 : 2, text: heading[2] ?? '' };
      return { kind: 'paragraph', text: chunk };
    });
}
