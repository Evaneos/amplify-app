import { useCallback, useRef } from 'react';
import { suggestedChips } from '../data/agent';

interface AgentBarProps {
  onAsk: (question: string) => void;
}

export function AgentBar({ onAsk }: AgentBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const sendQuestion = useCallback(() => {
    const input = inputRef.current;
    if (!input) return;
    const q = input.value.trim();
    if (!q) return;
    onAsk(q);
    input.value = '';
  }, [onAsk]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') sendQuestion();
    },
    [sendQuestion]
  );

  return (
    <div className="agent-bar">
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div
          style={{
            fontSize: '0.58rem',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.25)',
            paddingLeft: 2,
          }}
        >
          Questions suggérées à partir du rapport
        </div>
        <div className="ab-chips">
          {suggestedChips.map((chip) => (
            <div
              key={chip.label}
              className="ab-chip"
              onClick={() => {
                onAsk(chip.question);
                if (inputRef.current) inputRef.current.value = '';
              }}
            >
              {chip.label}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <div className="ab-avatar">IA</div>
          <input
            ref={inputRef}
            className="ab-input"
            placeholder="Posez une question sur ces données…"
            onKeyDown={handleKeyDown}
          />
          <button className="ab-send" onClick={sendQuestion}>
            Envoyer
          </button>
        </div>
      </div>
    </div>
  );
}
