import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { Input } from '@/components/ui/Input';
import { Panel } from '@/components/ui/Panel';
import { Select } from '@/components/ui/Select';
import { copy } from '@/config/copy';
import type { Label } from '@/config/labels';
import { LabelPicker } from '@/features/discussion/components/LabelPicker';
import { MarkdownField } from '@/features/discussion/components/MarkdownField';
import { useMembers } from '@/features/members/useMembers';
import { useProject, useProjectScreens } from '@/features/projects/hooks';
import { useToast } from '@/hooks/useToast';
import { useIssueActions } from '../hooks';

const text = copy.issues.create;

export function NewIssueForm({ slug }: { slug: string }) {
  const navigate = useNavigate();
  const toast = useToast();
  const actions = useIssueActions();
  const project = useProject(slug);
  const screens = useProjectScreens(project.status === 'success' ? (project.data?.id ?? '') : '');
  const members = useMembers();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [screenId, setScreenId] = useState('');
  const [assigneeId, setAssigneeId] = useState('');
  const [labels, setLabels] = useState<Label[]>([]);
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  const screenOptions = [
    { value: '', label: text.screenNone },
    ...(screens.status === 'success' ? screens.data.map((item) => ({ value: item.id, label: `${item.name} v${item.version}` })) : []),
  ];
  const assigneeOptions = [
    { value: '', label: text.unassigned },
    ...(members.status === 'success'
      ? members.data.filter((item) => item.role === 'designer' || item.role === 'admin').map((item) => ({ value: item.id, label: item.name }))
      : []),
  ];

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!title.trim()) {
      setError(text.titleError);
      return;
    }
    setError(undefined);
    setBusy(true);
    const issue = await actions.create({
      projectSlug: slug,
      title: title.trim(),
      description: description.trim(),
      screenId: screenId || null,
      assigneeId: assigneeId || null,
      labels,
    });
    setBusy(false);
    toast({ message: copy.issues.toasts.created(issue.number) });
    navigate(`/projects/${slug}/issues/${issue.number}`);
  };

  return (
    <form onSubmit={submit} noValidate className="max-w-180">
      <Panel>
        <Field label={`${text.titleLabel} ${text.titleRequired}`} error={error}>
          {(control) => <Input {...control} value={title} autoComplete="off" onChange={(event) => setTitle(event.target.value)} data-autofocus />}
        </Field>
        <MarkdownField label={text.descriptionLabel} value={description} onChange={setDescription} />
        <div className="mt-4 flex flex-col gap-2">
          <Field label={text.screenLabel}>
            {(control) => <Select {...control} wrapperClassName="w-full" options={screenOptions} value={screenId} onChange={(event) => setScreenId(event.target.value)} />}
          </Field>
          <Field label={text.assigneeLabel}>
            {(control) => <Select {...control} wrapperClassName="w-full" options={assigneeOptions} value={assigneeId} onChange={(event) => setAssigneeId(event.target.value)} />}
          </Field>
          <LabelPicker legend={text.labelsTitle} value={labels} onChange={setLabels} />
        </div>
        <div className="mt-6 flex justify-end">
          <Button type="submit" variant="primary" disabled={busy}>
            {text.submit}
          </Button>
        </div>
      </Panel>
    </form>
  );
}
