import { useCallback, useState } from 'react';
import { HighlightCard } from './HighlightCard';
import type { HighlightData } from '../data/highlights';

interface HighlightStackProps {
  items: HighlightData[];
  isReflection?: boolean;
}

export function HighlightStack({ items, isReflection }: HighlightStackProps) {
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  const toggle = useCallback((id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  return (
    <div className="hl-stack">
      {items.map((item) => (
        <HighlightCard
          key={item.id}
          data={item}
          isOpen={openIds.has(item.id)}
          onToggle={() => toggle(item.id)}
          isReflection={isReflection}
        />
      ))}
    </div>
  );
}
