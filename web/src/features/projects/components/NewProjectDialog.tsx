import { useState, type FormEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { copy } from '@/config/copy';
import { usePermission } from '@/features/session/usePermission';
import { useToast } from '@/hooks/useToast';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { useProjectActions } from '../hooks';
import { sourceMeta } from '../sources';
import type { ProjectSource } from '../types';
import { validateProjectName } from '../validateProject';

const sourceOptions = (['figma', 'claude'] as const).map((value) => ({ value, label: sourceMeta[value].label }));

/** Opens when the URL has `?new=1`, so the sidebar menu and page buttons can link to it. */
export function NewProjectDialog() {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const toast = useToast();
  const allowed = usePermission('create_project');
  const { create } = useProjectActions();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [source, setSource] = useState<ProjectSource>('figma');
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  const open = params.get('new') === '1' && allowed;

  const close = () => {
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        next.delete('new');
        return next;
      },
      { replace: true },
    );
    setName('');
    setDescription('');
    setError(undefined);
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const problem = validateProjectName(name);
    setError(problem);
    if (problem) return;
    setBusy(true);
    const project = await create({ name, description: description.trim(), source });
    setBusy(false);
    toast({ message: copy.projects.toastCreated(project.name) });
    navigate(`/projects/${project.slug}`);
  };

  return (
    <Modal open={open} onClose={close} title={copy.projects.create.title} description={copy.projects.create.description}>
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-1">
        <Field label={copy.projects.create.nameLabel} hint={copy.projects.create.nameHint} error={error}>
          {(control) => (
            <Input
              {...control}
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="off"
              data-autofocus
            />
          )}
        </Field>
        <Field label={copy.projects.create.descriptionLabel}>
          {(control) => <Textarea {...control} value={description} onChange={(event) => setDescription(event.target.value)} />}
        </Field>
        <Field label={copy.projects.create.sourceLabel}>
          {(control) => (
            <Select
              {...control}
              options={sourceOptions}
              value={source}
              wrapperClassName="w-full"
              onChange={(event) => setSource(event.target.value as ProjectSource)}
            />
          )}
        </Field>
        <div className="mt-4 flex justify-end gap-2">
          <Button onClick={close}>{copy.common.cancel}</Button>
          <Button type="submit" variant="primary" disabled={busy}>
            {copy.projects.create.submit}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
