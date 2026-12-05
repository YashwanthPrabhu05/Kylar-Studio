import { useMemo, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { AsyncView } from '@/components/ui/AsyncView';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { EmptyState } from '@/components/ui/EmptyState';
import { Field } from '@/components/ui/Field';
import { Input } from '@/components/ui/Input';
import { Panel } from '@/components/ui/Panel';
import { Select } from '@/components/ui/Select';
import { Skeleton } from '@/components/ui/Skeleton';
import { copy } from '@/config/copy';
import type { Label } from '@/config/labels';
import { LabelPicker } from '@/features/discussion/components/LabelPicker';
import { MarkdownField } from '@/features/discussion/components/MarkdownField';
import { useProjectMembers } from '@/features/members/useMembers';
import { useProjects, useProjectScreens } from '@/features/projects/hooks';
import { useReleases } from '@/features/releases/hooks';
import { usePermission } from '@/features/session/usePermission';
import { useToast } from '@/hooks/useToast';
import { useActor, useReviewActions } from '../hooks';

const text = copy.reviews.create;

function GroupError({ message }: { message?: string }) {
  return (
    <p role="alert" className="min-h-4 text-xs text-danger">
      {message}
    </p>
  );
}

interface NewReviewFormProps {
  /** Fixed project; when omitted the person chooses one. */
  slug?: string;
}

type Errors = Partial<Record<'project' | 'title' | 'screens' | 'reviewers', string>>;

export function NewReviewForm({ slug }: NewReviewFormProps) {
  const allowed = usePermission('submit_review');
  const projects = useProjects();
  if (!allowed) {
    return (
      <Panel>
        <EmptyState title={copy.permissions.denied.submit_review} />
      </Panel>
    );
  }
  return (
    <AsyncView state={projects} loading={<Skeleton className="h-96 rounded-panel" />}>
      {(list) => <FormBody slug={slug} projectSlugs={list.map((item) => ({ slug: item.slug, id: item.id }))} />}
    </AsyncView>
  );
}

interface FormBodyProps {
  slug?: string;
  projectSlugs: readonly { slug: string; id: string }[];
}

function FormBody({ slug: fixedSlug, projectSlugs }: FormBodyProps) {
  const navigate = useNavigate();
  const toast = useToast();
  const actions = useReviewActions();
  const actor = useActor();
  const [slug, setSlug] = useState(fixedSlug ?? '');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [screenIds, setScreenIds] = useState<string[]>([]);
  const [reviewerIds, setReviewerIds] = useState<string[]>([]);
  const [labels, setLabels] = useState<Label[]>([]);
  const [target, setTarget] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);

  const projectId = projectSlugs.find((item) => item.slug === slug)?.id ?? '';
  const screens = useProjectScreens(projectId);
  const members = useProjectMembers(slug);
  const releases = useReleases();
  const releaseOptions = useMemo(
    () => [
      { value: '', label: text.targetNone },
      ...(releases.status === 'success' ? releases.data.filter((item) => item.projectSlug === slug).map((item) => ({ value: item.tag, label: item.tag })) : []),
    ],
    [releases, slug],
  );

  const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]);

  const submit = async (event: FormEvent, draft: boolean) => {
    event.preventDefault();
    const next: Errors = {
      project: slug ? undefined : text.errors.project,
      title: title.trim() ? undefined : text.errors.title,
      screens: screenIds.length ? undefined : text.errors.screens,
      reviewers: draft || reviewerIds.length ? undefined : text.errors.reviewers,
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;
    setBusy(true);
    const review = await actions.create({
      projectSlug: slug,
      title: title.trim(),
      description: description.trim(),
      screenIds,
      reviewerIds,
      labels,
      targetRelease: target || null,
      draft,
    });
    setBusy(false);
    toast({ message: copy.reviews.toasts.created(review.title) });
    navigate(`/projects/${review.projectSlug}/reviews/${review.number}`);
  };

  const reviewerChoices = members.status === 'success' ? members.data.filter((item) => (item.role === 'manager' || item.role === 'admin') && item.id !== actor.id) : [];

  return (
    <form onSubmit={(event) => submit(event, false)} noValidate className="max-w-180">
      <Panel>
        {!fixedSlug && (
          <Field label={text.projectLabel} error={errors.project}>
            {(control) => (
              <Select
                {...control}
                wrapperClassName="w-full"
                value={slug}
                options={[{ value: '', label: text.projectLabel }, ...projectSlugs.map((item) => ({ value: item.slug, label: item.slug }))]}
                onChange={(event) => {
                  setSlug(event.target.value);
                  setScreenIds([]);
                  setReviewerIds([]);
                  setTarget('');
                }}
              />
            )}
          </Field>
        )}
        <Field label={`${text.titleLabel} ${text.titleRequired}`} error={errors.title}>
          {(control) => <Input {...control} value={title} autoComplete="off" onChange={(event) => setTitle(event.target.value)} data-autofocus />}
        </Field>
        <MarkdownField label={text.descriptionLabel} value={description} onChange={setDescription} />

        <fieldset className="mt-4">
          <legend className="mb-1 font-semibold">{text.screensTitle}</legend>
          {screens.status === 'success' &&
            (screens.data.length ? (
              <ul className="flex flex-col gap-2">
                {screens.data.map((item) => (
                  <li key={item.id}>
                    <Checkbox
                      label={`${item.name} v${item.version}${item.status === 'approved' ? ` · ${text.screenApproved}` : ''}`}
                      disabled={item.status === 'approved'}
                      checked={screenIds.includes(item.id)}
                      onChange={() => setScreenIds((list) => toggle(list, item.id))}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-fg-muted">{slug ? text.screensEmpty : ''}</p>
            ))}
          <GroupError message={errors.screens} />
        </fieldset>

        <fieldset className="mt-2">
          <legend className="mb-1 font-semibold">{text.reviewersTitle}</legend>
          <p className="mb-2 text-xs text-fg-muted">{text.reviewersHint}</p>
          <ul className="flex flex-col gap-2">
            {reviewerChoices.map((person) => (
              <li key={person.id}>
                <Checkbox
                  label={`${person.name} · ${copy.roles[person.role]}`}
                  checked={reviewerIds.includes(person.id)}
                  onChange={() => setReviewerIds((list) => toggle(list, person.id))}
                />
              </li>
            ))}
          </ul>
          <GroupError message={errors.reviewers} />
        </fieldset>

        <div className="mt-2 flex flex-col gap-4">
          <LabelPicker legend={text.labelsTitle} value={labels} onChange={setLabels} />
          <Field label={text.targetLabel}>
            {(control) => (
              <Select {...control} wrapperClassName="w-full" options={releaseOptions} value={target} onChange={(event) => setTarget(event.target.value)} />
            )}
          </Field>
        </div>

        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <Button disabled={busy} onClick={(event) => submit(event, true)}>
            {text.submitDraft}
          </Button>
          <Button type="submit" variant="primary" disabled={busy}>
            {text.submit}
          </Button>
        </div>
      </Panel>
    </form>
  );
}
