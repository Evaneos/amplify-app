import { report } from '../data/report';

export function VerdictHero() {
  return (
    <div className="verdict-hero fade d1">
      <div className="vh-context">{report.context}</div>
      <div className="vh-question">{report.question}</div>
      <div className="verdict-box">
        <div className="verdict-label">{report.verdict.label}</div>
        <div
          className="verdict-text"
          dangerouslySetInnerHTML={{ __html: report.verdict.html }}
        />
      </div>
    </div>
  );
}
