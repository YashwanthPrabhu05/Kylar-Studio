import { parseMarkdown } from '@/lib/markdown';

interface MarkdownProps {
  source: string;
}

export function Markdown({ source }: MarkdownProps) {
  return (
    <div>
      {parseMarkdown(source).map((block, index) =>
        block.kind === 'heading' ? (
          <h2 key={index} className="mb-3 border-b border-line pb-2 text-2xl leading-8 font-semibold">
            {block.text}
          </h2>
        ) : (
          <p key={index} className="mb-3 text-sm leading-[22px]">
            {block.text}
          </p>
        ),
      )}
    </div>
  );
}
