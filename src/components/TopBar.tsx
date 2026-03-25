import { useCallback, useRef } from 'react';

export function TopBar() {
  const notionBtnRef = useRef<HTMLButtonElement>(null);

  const shareLink = useCallback(() => {
    navigator.clipboard.writeText(window.location.href).catch(() => {});
    const btn = document.activeElement as HTMLButtonElement;
    const original = btn.textContent;
    btn.textContent = 'Lien copié !';
    setTimeout(() => { btn.textContent = original; }, 2000);
  }, []);

  const saveToNotion = useCallback(async () => {
    const btn = notionBtnRef.current;
    if (!btn) return;
    btn.textContent = 'Création en cours…';
    btn.disabled = true;

    await new Promise((r) => setTimeout(r, 1400));

    const mockNotionUrl = 'https://www.notion.so/leather-yard-6b5/CTH-R-gion-31ba970066028075b081e9bc763a69de';

    btn.textContent = '✓ Page créée';
    btn.style.background = '#1a6b42';
    btn.style.color = 'white';
    btn.style.borderColor = '#1a6b42';

    const toast = document.createElement('div');
    toast.style.cssText =
      'position:fixed;bottom:90px;left:50%;transform:translateX(-50%);background:#1a1917;color:white;padding:12px 20px;border-radius:8px;font-size:0.78rem;z-index:300;display:flex;align-items:center;gap:10px;box-shadow:0 4px 20px rgba(0,0,0,0.2);';
    toast.innerHTML = `<span style="color:#4ade80">✓</span> Page Notion créée — <a href="${mockNotionUrl}" target="_blank" style="color:#f0c090;text-decoration:none;font-weight:600;">Ouvrir dans Notion →</a>`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 5000);

    setTimeout(() => {
      btn.textContent = 'Sauver dans Notion';
      btn.disabled = false;
      btn.style.background = '';
      btn.style.color = '';
      btn.style.borderColor = '';
    }, 4000);
  }, []);

  return (
    <div className="topbar">
      <div className="topbar-left">
        <div className="tl-dot" />
        <span className="tl-label">CTH Région</span>
        <span className="tl-meta">Diagnostic · 25 mars 2026</span>
      </div>
      <div className="topbar-right">
        <button className="tbtn" onClick={shareLink}>Partager</button>
        <button className="tbtn" ref={notionBtnRef} onClick={saveToNotion}>Sauver dans Notion</button>
      </div>
    </div>
  );
}
