import { soloStat } from '../data/report';

export function SoloStat() {
  return (
    <div className="solo-stat fade d2">
      <div className="ss-number">{soloStat.value}</div>
      <div
        className="ss-context"
        dangerouslySetInnerHTML={{ __html: soloStat.html }}
      />
    </div>
  );
}
