import { copy } from '@/config/copy';
import { projectNameExists } from './data';

const namePattern = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** Returns an error message for an invalid project name, or undefined when valid. */
export function validateProjectName(name: string): string | undefined {
  const errors = copy.projects.create.errors;
  if (!name) return errors.nameRequired;
  if (!namePattern.test(name)) return errors.nameInvalid;
  if (projectNameExists(name)) return errors.nameTaken;
  return undefined;
}
