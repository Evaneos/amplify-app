import { Bar, Line, Bubble } from 'react-chartjs-2';
import type { ChartConfig } from '../data/charts';
import type { ChartOptions } from 'chart.js';

const chartComponents = {
  bar: Bar,
  line: Line,
  bubble: Bubble,
} as const;

export function ChartPanel({ config }: { config: ChartConfig }) {
  const Component = chartComponents[config.type];

  return (
    <div>
      <a
        className="chart-title chart-title-link"
        href={config.amplitudeUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        {config.title}
      </a>
      <div className="chart-sub">{config.subtitle}</div>
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      <Component data={config.data as any} options={config.options as ChartOptions<any>} height={config.height} />
    </div>
  );
}
