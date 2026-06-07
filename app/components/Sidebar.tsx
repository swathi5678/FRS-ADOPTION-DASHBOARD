'use client';

const navItems = [
  { section: 'Overview', items: [
    { id: 'summary', label: 'Executive Summary', icon: 'grid' },
    { id: 'top-tables', label: 'Top Performers', icon: 'list' },
    { id: 'breakdown', label: 'Breakdown Analysis', icon: 'home' },
  ]},
  { section: 'Analytics', items: [
    { id: 'trends', label: 'Trend Analysis', icon: 'chart' },
    { id: 'costs', label: 'Cost Analysis', icon: 'dollar' },
    { id: 'quality', label: 'Quality Metrics', icon: 'star' },
    { id: 'roi', label: 'ROI Calculator', icon: 'zap' },
  ]},
  { section: 'Pipeline', items: [
    { id: 'pipeline', label: 'Pipeline Overview', icon: 'activity' },
  ]},
];

const icons: Record<string, React.ReactNode> = {
  grid: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>,
  list: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/></svg>,
  home: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>,
  chart: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  dollar: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>,
  star: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  zap: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
  activity: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>,
};

const iconPlaceholder = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="3"/></svg>;

export default function Sidebar({
  activeId, onNavigate,
}: {
  activeId: string; onNavigate: (id: string) => void;
}) {
  const scrollTo = (id: string) => {
    onNavigate(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <aside
      style={{
        width: '100%', height: '100%',
        background: 'var(--red-light)',
        display: 'flex', flexDirection: 'column',
        borderRight: '1px solid rgba(200,16,46,.15)',
      }}
    >
      <div style={{ padding: '20px 20px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <img src="/ktern-logo.png" alt="KTern.AI" style={{ width: 28, height: 28, borderRadius: 6, flexShrink: 0 }} />
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--gray-700)', lineHeight: 1.2, whiteSpace: 'nowrap' }}>KTern.AI</div>
      </div>

      <nav style={{ padding: '8px 0', flex: 1, overflowY: 'auto' }}>
        {navItems.map((group) => (
          <div key={group.section}>
            <div style={{ padding: '16px 20px 4px', fontSize: 10, fontWeight: 600, color: 'var(--gray-500)' }}>{group.section}</div>
            {group.items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '7px 20px', fontSize: 13,
                      color: isActive ? 'var(--red)' : 'var(--gray-600)',
                    fontWeight: isActive ? 500 : 400,
                    cursor: 'pointer', transition: 'all .12s',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.color = 'var(--gray-800)'; }}
                  onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.color = 'var(--gray-600)'; }}
                >
                  {(icons[item.icon] || iconPlaceholder)}
                  {item.label}
                </div>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
}
