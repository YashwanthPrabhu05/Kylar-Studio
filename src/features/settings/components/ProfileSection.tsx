import { useEffect, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { Input } from '@/components/ui/Input';
import { Panel } from '@/components/ui/Panel';
import { copy } from '@/config/copy';
import { updateCurrentUser } from '@/features/session/data';
import { useSession } from '@/features/session/useSession';
import { useToast } from '@/hooks/useToast';

const text = copy.settings.profile;

export function ProfileSection() {
  const { user } = useSession();
  const toast = useToast();
  const [name, setName] = useState(user?.name ?? '');
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user) setName(user.name);
  }, [user]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) {
      setError(text.nameError);
      return;
    }
    setError(undefined);
    setBusy(true);
    await updateCurrentUser(name.trim());
    setBusy(false);
    toast({ message: text.saved });
  };

  return (
    <Panel title={text.title}>
      <form onSubmit={submit} noValidate className="max-w-120">
        <Field label={text.nameLabel} error={error}>
          {(control) => <Input {...control} value={name} autoComplete="name" onChange={(event) => setName(event.target.value)} />}
        </Field>
        <Field label={text.emailLabel} hint={text.emailHint}>
          {(control) => <Input {...control} value={user?.email ?? ''} readOnly disabled />}
        </Field>
        <Button type="submit" variant="primary" disabled={busy}>
          {text.save}
        </Button>
      </form>
    </Panel>
  );
}
