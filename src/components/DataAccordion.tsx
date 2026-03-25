import { useState } from 'react';
import { KpiRow } from './KpiRow';
import { ChartPanel } from './ChartPanel';
import { chart1, chart2, chart3 } from '../data/charts';

export function DataAccordion() {
  const [acc1Open, setAcc1Open] = useState(false);
  const [acc2Open, setAcc2Open] = useState(false);

  return (
    <div className="data-accordion fade d5">
      <button
        className={`acc-trigger${acc1Open ? ' open' : ''}`}
        onClick={() => setAcc1Open((v) => !v)}
      >
        <span>📊 Voir les métriques clés (avec comparaison Year-1)</span>
        <span className="acc-icon">▾</span>
      </button>
      <div className={`acc-body${acc1Open ? ' open' : ''}`}>
        <KpiRow />
        <div className="charts-col">
          <ChartPanel config={chart1} />
          <ChartPanel config={chart2} />
        </div>
      </div>

      <button
        className={`acc-trigger${acc2Open ? ' open' : ''}`}
        onClick={() => setAcc2Open((v) => !v)}
        style={{ marginTop: 8, borderRadius: 12 }}
      >
        <span>🗺 Voir la performance par région P1</span>
        <span className="acc-icon">▾</span>
      </button>
      <div
        className={`acc-body${acc2Open ? ' open' : ''}`}
        style={{ borderRadius: '0 0 12px 12px' }}
      >
        <ChartPanel config={chart3} />
      </div>
    </div>
  );
}
