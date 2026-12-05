import { bumpDataVersion } from '@/hooks/useDataVersion';
import { simulateRequest } from '@/lib/delay';
import { minutesAgo } from '@/lib/time';
import type { NewProjectInput, Project, ProjectScreen, ProjectSource, ProjectStatus, ScreenStatus } from './types';

export const PROJECTS_TOPIC = 'projects';

type StoredProject = Omit<Project, 'screenCount'>;

const project = (
  id: string,
  slug: string,
  source: ProjectSource,
  status: ProjectStatus,
  starred: boolean,
  isPrivate: boolean,
  minutes: number,
  description: string,
  readme: string,
): StoredProject => ({ id, slug, name: slug, source, status, starred, isPrivate, updatedAt: minutesAgo(minutes), description, readme });

let projects: StoredProject[] = [
  project('p7', 'crea-portfolio', 'claude', 'in_review', true, false, 25, 'CREA temple metalwork portfolio: home, our works, services and enquiry pages.', '# crea-portfolio\n\nPortfolio website for CREA, temple metalwork.'),
  project('p1', 'checkout-app', 'figma', 'in_review', true, true, 127, 'Checkout flow for web and mobile: cart, payment and order summary.', '# checkout-app\n\nDesign source for the checkout flow.\n\nScreens are versioned like commits. Approved versions are locked and bundled into a release for developers.'),
  project('p2', 'onboarding', 'claude', 'draft', true, false, 300, 'First-run setup: workspace, first project and team invites.', '# onboarding\n\nThree-step setup after signup.'),
  project('p3', 'design-system', 'figma', 'approved', true, false, 1020, 'Tokens, typography and components shared by every product.', '# design-system\n\nTokens and components. Published releases are immutable.'),
  project('p4', 'settings-revamp', 'claude', 'in_review', false, false, 1500, 'Account and workspace settings redesign.', '# settings-revamp\n\nProfile, members and integrations.'),
  project('p5', 'mobile-wallet', 'figma', 'approved', false, true, 4320, 'Wallet home, top-up and transaction history for iOS and Android.', '# mobile-wallet\n\nWallet screens for the mobile app.'),
  project('p6', 'marketing-site', 'claude', 'draft', false, false, 12960, 'Public marketing pages and hero variants.', '# marketing-site\n\nLanding pages.'),
];

const screen = (id: string, projectId: string, name: string, version: number, status: ScreenStatus, minutes: number): ProjectScreen => ({
  id,
  projectId,
  name,
  version,
  status,
  updatedAt: minutesAgo(minutes),
});

const screens: ProjectScreen[] = [
  screen('s1', 'p1', 'Cart', 3, 'approved', 60),
  screen('s2', 'p1', 'Payment', 4, 'changes_requested', 25),
  screen('s3', 'p1', 'Order summary', 1, 'in_review', 900),
  screen('s4', 'p1', 'Empty cart', 1, 'draft', 186),
  screen('s5', 'p1', 'Address form', 1, 'approved', 2400),
  screen('s6', 'p2', 'Welcome screen', 2, 'draft', 186),
  screen('s7', 'p2', 'Sign up', 1, 'in_review', 600),
  screen('s8', 'p3', 'Button', 1, 'approved', 1020),
  screen('s9', 'p3', 'Tokens', 1, 'approved', 1100),
  screen('s10', 'p4', 'Profile header', 1, 'changes_requested', 1500),
  screen('s11', 'p4', 'Settings list', 1, 'in_review', 1700),
  screen('s12', 'p5', 'Wallet home', 1, 'approved', 4320),
  screen('s13', 'p6', 'Hero', 1, 'draft', 12960),
  screen('s14', 'p7', 'Home', 1, 'in_review', 25),
  screen('s15', 'p7', 'Our works', 1, 'approved', 300),
  screen('s16', 'p7', 'Services', 1, 'approved', 600),
  screen('s17', 'p7', 'Enquiry', 1, 'in_review', 900),
];

const withCounts = (list: StoredProject[]): Project[] =>
  list.map((item) => ({ ...item, screenCount: screens.filter((s) => s.projectId === item.id).length }));

/** Swap each function body for a real API call; callers stay unchanged. */
export function fetchProjects(): Promise<Project[]> {
  return simulateRequest(withCounts(projects));
}

export function fetchProject(slug: string): Promise<Project | null> {
  return simulateRequest(withCounts(projects).find((item) => item.slug === slug) ?? null);
}

export function fetchProjectScreens(projectId: string): Promise<ProjectScreen[]> {
  return simulateRequest(screens.filter((item) => item.projectId === projectId));
}

export async function setProjectStarred(id: string, starred: boolean): Promise<void> {
  await simulateRequest(null);
  projects = projects.map((item) => (item.id === id ? { ...item, starred } : item));
  bumpDataVersion(PROJECTS_TOPIC);
}

export async function createProject(input: NewProjectInput): Promise<Project> {
  await simulateRequest(null);
  const created: StoredProject = {
    id: `p${Date.now()}`,
    slug: input.name,
    name: input.name,
    description: input.description,
    source: input.source,
    status: 'draft',
    starred: false,
    isPrivate: false,
    updatedAt: new Date().toISOString(),
    readme: `# ${input.name}\n\n${input.description}`,
  };
  projects = [created, ...projects];
  bumpDataVersion(PROJECTS_TOPIC);
  return { ...created, screenCount: 0 };
}

export function projectNameExists(name: string): boolean {
  return projects.some((item) => item.slug === name);
}

/** Synchronous reads used by other features' mock data. Not for components. */
export const screensOfProject = (slug: string): ProjectScreen[] => {
  const found = projects.find((item) => item.slug === slug);
  return found ? screens.filter((item) => item.projectId === found.id) : [];
};

export function setScreensStatus(ids: readonly string[], status: ScreenStatus): void {
  screens.forEach((item, index) => {
    if (ids.includes(item.id)) screens[index] = { ...item, status };
  });
  bumpDataVersion(PROJECTS_TOPIC);
}
