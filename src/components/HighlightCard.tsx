import type { HighlightData, Priority } from '../data/highlights';

const priorityClass: Record<Priority, string> = {
  urgent: 'p-urgent',
  watch: 'p-watch',
  good: 'p-good',
  info: 'p-info',
};

const tagClass: Record<Priority, string> = {
  urgent: 'tag-urgent',
  watch: 'tag-watch',
  good: 'tag-good',
  info: 'tag-info',
};

interface HighlightCardProps {
  data: HighlightData;
  isOpen: boolean;
  onToggle: () => void;
  isReflection?: boolean;
}

export function HighlightCard({ data, isOpen, onToggle, isReflection }: HighlightCardProps) {
  const { priority, badgeLabel, tag, title, summary, expand } = data;

  return (
    <div className={`hl-card${isOpen ? ' open' : ''}`}>
      <div className="hl-top" onClick={onToggle}>
        <div
          className={`hl-prio-badge ${priorityClass[priority]}`}
          style={isReflection ? { fontSize: '0.65rem', fontWeight: 700 } : undefined}
        >
          {badgeLabel}
        </div>
        <div className="hl-content">
          <span className={`hl-tag ${tagClass[priority]}`}>{tag}</span>
          <div className="hl-title">{title}</div>
          <div className="hl-plain">{summary}</div>
        </div>
        <div className="hl-chevron">
          <span className="chev-arrow">▾</span>
        </div>
      </div>
      <div className="hl-expand">
        <div className="hl-expand-inner">
          {expand.metaChips && (
            <div className="hl-meta-row">
              {expand.metaChips.map((chip, i) =>
                chip.url ? (
                  <a
                    key={i}
                    className="hl-meta-chip hl-meta-link"
                    href={chip.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {chip.icon} {chip.label} <span>{chip.value}</span>
                  </a>
                ) : (
                  <div key={i} className="hl-meta-chip">
                    {chip.icon} {chip.label} <span>{chip.value}</span>
                  </div>
                )
              )}
            </div>
          )}
          {expand.confidence && (
            <div className="conf-row">
              <span className="conf-label">Fiabilité</span>
              <div className="conf-bar">
                <div className={`conf-fill conf-${expand.confidence.level === 'high' ? 'high' : 'med'}`} />
              </div>
              <span className="conf-val">{expand.confidence.label}</span>
            </div>
          )}
          {expand.impactStat && (
            <div className="impact-stat">
              <span className="impact-num">{expand.impactStat.value}</span>
              <span className="impact-label">
                {expand.impactStat.label}
                <br />
                <small>{expand.impactStat.sublabel}</small>
              </span>
            </div>
          )}
          <div
            className="hl-deeper"
            dangerouslySetInnerHTML={{ __html: expand.deeperHtml }}
          />
          {expand.linkedHighlight && (
            <div className="hl-link-row">
              <span className="hl-link-label">{expand.linkedHighlight.label}</span>
              {expand.linkedHighlight.text}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
