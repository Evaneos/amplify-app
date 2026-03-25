export type DeltaDirection = 'up' | 'down' | 'flat';

export interface KpiData {
  label: string;
  value: string;
  delta: {
    direction: DeltaDirection;
    text: string;
  };
}

export const kpis: KpiData[] = [
  {
    label: 'TF starts from région',
    value: '18%',
    delta: { direction: 'up', text: '↑ +3pts vs Y-1' },
  },
  {
    label: 'Conversion région → request',
    value: '2,1%',
    delta: { direction: 'down', text: '↓ -0,4pts vs Y-1' },
  },
  {
    label: 'Régions P1 avec routing',
    value: '54%',
    delta: { direction: 'flat', text: 'baseline' },
  },
];
