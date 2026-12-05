import { copy } from '@/config/copy';
import type { IconName } from '@/components/ui/iconPaths';
import type { ProjectSource } from './types';

export const sourceMeta: Record<ProjectSource, { label: string; icon: IconName }> = {
  figma: { label: copy.source.figma, icon: 'figma' },
  claude: { label: copy.source.claude, icon: 'pen' },
};
