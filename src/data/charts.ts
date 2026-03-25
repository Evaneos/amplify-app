import type { ChartData, ChartOptions } from 'chart.js';

const gridColor = 'rgba(0,0,0,0.05)';

export interface ChartConfig {
  id: string;
  type: 'bar' | 'line' | 'bubble';
  title: string;
  subtitle: string;
  amplitudeUrl: string;
  data: ChartData<'bar'> | ChartData<'line'> | ChartData<'bubble'>;
  options: ChartOptions<'bar'> | ChartOptions<'line'> | ChartOptions<'bubble'>;
  height: number;
}

const AMPLITUDE_URL = 'https://app.eu.amplitude.com/analytics/evaneos/chart/new/e-kskz02vu';

export const chart1: ChartConfig = {
  id: 'c1',
  type: 'bar',
  title: 'D\'où viennent les demandes CTH ? ↗',
  subtitle: 'Répartition par type de page · mars 2026 vs mars 2025',
  amplitudeUrl: AMPLITUDE_URL,
  height: 180,
  data: {
    labels: ['Pages Destination', 'Pages Itinéraire', 'Pages Région'],
    datasets: [
      { label: 'Mars 2026', data: [62, 20, 18], backgroundColor: '#1c1917', borderRadius: 3 },
      { label: 'Mars 2025', data: [67, 18, 15], backgroundColor: 'rgba(28,25,23,0.18)', borderRadius: 3 },
    ],
  } as ChartData<'bar'>,
  options: {
    responsive: true,
    plugins: { legend: { labels: { font: { size: 11 }, boxWidth: 10 } } },
    scales: {
      x: { grid: { display: false }, ticks: { font: { size: 10 } } },
      y: { grid: { color: gridColor }, ticks: { callback: (v) => v + '%', font: { size: 10 } }, max: 80 },
    },
  } as ChartOptions<'bar'>,
};

export const chart2: ChartConfig = {
  id: 'c2',
  type: 'line',
  title: 'Le funnel "from région" se dégrade vs Y-1 ↗',
  subtitle: 'De l\'impression SEO à la request confirmée',
  amplitudeUrl: AMPLITUDE_URL,
  height: 180,
  data: {
    labels: ['Impression SEO', 'Clic page région', 'Scroll actif', 'CTA TripForm', 'Request'],
    datasets: [
      {
        label: '2026',
        data: [100, 38, 24, 8, 2.1],
        borderColor: '#c0410a',
        backgroundColor: 'rgba(192,65,10,0.06)',
        borderWidth: 2.5,
        tension: 0.35,
        fill: true,
        pointBackgroundColor: '#c0410a',
        pointRadius: 4,
      },
      {
        label: '2025',
        data: [100, 41, 28, 9.5, 2.5],
        borderColor: 'rgba(28,25,23,0.25)',
        borderWidth: 1.5,
        borderDash: [4, 3],
        tension: 0.35,
        pointBackgroundColor: 'rgba(28,25,23,0.25)',
        pointRadius: 3,
      },
    ],
  } as ChartData<'line'>,
  options: {
    responsive: true,
    plugins: { legend: { labels: { font: { size: 11 }, boxWidth: 10 } } },
    scales: {
      x: { grid: { display: false }, ticks: { font: { size: 10 } } },
      y: { grid: { color: gridColor }, ticks: { callback: (v) => v + '%', font: { size: 10 } } },
    },
  } as ChartOptions<'line'>,
};

export const chart3: ChartConfig = {
  id: 'c3',
  type: 'bubble',
  title: 'Trafic vs Conversion — régions P1 ↗',
  subtitle: 'Taille bulle = volume trafic relatif · Vert = routing actif · Rouge = pas de routing',
  amplitudeUrl: AMPLITUDE_URL,
  height: 220,
  data: {
    datasets: [
      {
        label: 'Routing actif ✓',
        data: [
          { x: 1, y: 4.8, r: 16 },
          { x: 1, y: 5.1, r: 18 },
          { x: 1, y: 4.6, r: 17 },
          { x: 1, y: 4.9, r: 14 },
          { x: 1, y: 3.8, r: 10 },
          { x: 1, y: 4.3, r: 12 },
        ],
        backgroundColor: 'rgba(26,107,66,0.18)',
        borderColor: 'rgba(26,107,66,0.5)',
        borderWidth: 1.5,
      },
      {
        label: 'Pas de routing ✗',
        data: [
          { x: 0, y: 0.8, r: 12 },
          { x: 0, y: 0.6, r: 14 },
          { x: 0, y: 0.9, r: 7 },
          { x: 0, y: 1.1, r: 15 },
          { x: 0, y: 0.5, r: 5 },
        ],
        backgroundColor: 'rgba(192,65,10,0.14)',
        borderColor: 'rgba(192,65,10,0.45)',
        borderWidth: 1.5,
      },
    ],
  } as ChartData<'bubble'>,
  options: {
    responsive: true,
    plugins: {
      legend: { labels: { font: { size: 11 }, boxWidth: 10 } },
      tooltip: {
        callbacks: {
          label: (ctx) => {
            const raw = ctx.raw as { x: number; y: number; r: number };
            return ` conv: ${raw.y}%`;
          },
        },
      },
    },
    scales: {
      x: {
        min: -0.5,
        max: 1.5,
        grid: { display: false },
        ticks: {
          callback: (v) => (v === 0 ? 'Pas de routing' : v === 1 ? 'Routing actif' : ''),
          font: { size: 10 },
        },
      },
      y: {
        grid: { color: gridColor },
        ticks: { callback: (v) => v + '%', font: { size: 10 } },
        title: { display: true, text: 'Taux conversion → request', font: { size: 10 } },
      },
    },
  } as ChartOptions<'bubble'>,
};
