import { useState } from 'react';
import { Field } from '@/components/ui/Field';
import { Markdown } from '@/components/ui/Markdown';
import { Segmented } from '@/components/ui/Segmented';
import { Textarea } from '@/components/ui/Textarea';
import { copy } from '@/config/copy';

interface MarkdownFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

type Mode = 'write' | 'preview';

/** A description box with Write and Preview modes. */
export function MarkdownField({ label, value, onChange }: MarkdownFieldProps) {
  const [mode, setMode] = useState<Mode>('write');
  return (
    <div>
      <Segmented<Mode>
        label={copy.richText.viewLabel}
        value={mode}
        onChange={setMode}
        className="mb-2"
        options={[
          { value: 'write', label: copy.richText.writeTab },
          { value: 'preview', label: copy.richText.previewTab },
        ]}
      />
      {mode === 'write' ? (
        <Field label={label}>
          {(control) => (
            <Textarea {...control} value={value} placeholder={copy.richText.placeholder} onChange={(event) => onChange(event.target.value)} />
          )}
        </Field>
      ) : (
        <div className="min-h-22 rounded-control border border-line bg-surface-muted p-3">
          {value.trim() ? <Markdown source={value} /> : <p className="text-fg-muted">{copy.richText.nothingToPreview}</p>}
        </div>
      )}
    </div>
  );
}
