import { kpis } from '../data/kpis';
import type { DeltaDirection } from '../data/kpis';

const deltaClass: Record<DeltaDirection, string> = {
  up: 'd-up',
  down: 'd-down',
  flat: 'd-flat',
};

export function KpiRow() {
  return (
    <div className="kpi-row" style={{ marginBottom: 20 }}>
      {kpis.map((kpi) => (
        <div key={kpi.label} className="kpi-cell">
          <div className="kpi-label">{kpi.label}</div>
          <div className="kpi-val">{kpi.value}</div>
          <span className={`delta ${deltaClass[kpi.delta.direction]}`}>{kpi.delta.text}</span>
        </div>
      ))}
    </div>
  );
}
