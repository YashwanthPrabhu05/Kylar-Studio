export type IntegrationId = 'figma' | 'claude' | 'slack';

export interface Integration {
  id: IntegrationId;
  connected: boolean;
}
