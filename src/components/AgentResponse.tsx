interface AgentResponseProps {
  isVisible: boolean;
  isLoading: boolean;
  responseHtml: string;
  onClose: () => void;
}

export function AgentResponse({ isVisible, isLoading, responseHtml, onClose }: AgentResponseProps) {
  return (
    <div className={`agent-response${isVisible ? ' visible' : ''}`}>
      <div className="ar-header">
        <div className="ar-label">
          {isLoading ? 'Agent data · Analyse en cours…' : 'Agent data · Réponse'}
        </div>
        <button className="ar-close" onClick={onClose}>
          ✕
        </button>
      </div>
      <div className="ar-scroll">
        {isLoading ? (
          <div className="ar-text" style={{ opacity: 0.4 }}>…</div>
        ) : (
          <div
            className="ar-text"
            dangerouslySetInnerHTML={{ __html: responseHtml }}
          />
        )}
      </div>
    </div>
  );
}
