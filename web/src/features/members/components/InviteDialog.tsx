import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { copy } from '@/config/copy';
import { roles, type Role } from '@/features/session/types';
import { useToast } from '@/hooks/useToast';
import { useMemberActions } from '../useMembers';
import { validateInviteEmail } from '../validateInvite';

const roleOptions = roles.map((value) => ({ value, label: copy.roles[value] }));
const text = copy.members.invite;

interface InviteDialogProps {
  open: boolean;
  onClose: () => void;
}

export function InviteDialog({ open, onClose }: InviteDialogProps) {
  const actions = useMemberActions();
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<Role>('designer');
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  const close = () => {
    setEmail('');
    setRole('designer');
    setError(undefined);
    onClose();
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const problem = validateInviteEmail(email);
    setError(problem);
    if (problem) return;
    setBusy(true);
    await actions.invite(email, role);
    setBusy(false);
    toast({ message: copy.members.toasts.invited(email.trim()) });
    close();
  };

  return (
    <Modal open={open} onClose={close} title={text.title} description={text.description}>
      <form onSubmit={submit} noValidate className="flex flex-col gap-1">
        <Field label={text.emailLabel} error={error}>
          {(control) => (
            <Input {...control} type="email" value={email} autoComplete="off" onChange={(event) => setEmail(event.target.value)} data-autofocus />
          )}
        </Field>
        <Field label={text.roleLabel}>
          {(control) => (
            <Select {...control} wrapperClassName="w-full" options={roleOptions} value={role} onChange={(event) => setRole(event.target.value as Role)} />
          )}
        </Field>
        <div className="mt-4 flex justify-end gap-2">
          <Button onClick={close}>{copy.common.cancel}</Button>
          <Button type="submit" variant="primary" disabled={busy}>
            {text.submit}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
