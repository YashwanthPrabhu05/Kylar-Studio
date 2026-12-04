import { copy } from '@/config/copy';
import { emailInUse } from './data';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Returns a message for an unusable address, or undefined when it is fine. */
export function validateInviteEmail(email: string): string | undefined {
  const value = email.trim();
  if (!value) return copy.members.invite.errors.required;
  if (!EMAIL_PATTERN.test(value)) return copy.members.invite.errors.invalid;
  if (emailInUse(value)) return copy.members.invite.errors.taken;
  return undefined;
}
