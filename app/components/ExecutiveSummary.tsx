const periodLabels: Record<string, string> = {
  monthly: 'this month',
  weekly: 'this week',
  daily: 'today',
  yearly: 'this year',
};

interface Props {
  kpi: { orgs: number; projects: number; bs: number; frs: number; quality: number; cost: string; runtime: string; prompts: string };
  period: string;
}

export default function ExecutiveSummary({ kpi, period }: Props) {
  const p = periodLabels[period] ?? 'this period';
  const cards = [
    { label: 'Organisations', val: kpi.orgs, sub: `+2 ${p}`, icon: 'org', color: '#6B7280' },
    { label: 'Projects w/ FRS', val: kpi.projects, sub: `+11 ${p}`, icon: 'folder', color: '#60A5FA' },
    { label: 'Total Buildspaces', val: kpi.bs, sub: `+47 ${p}`, icon: 'screen', color: '#A78BFA' },
    { label: 'FRS Generated', val: kpi.frs, sub: `312 ${p}`, icon: 'file', color: '#C8102E' },
    { label: 'Avg Quality Score', val: kpi.quality, sub: `+4.2 ${p}`, icon: 'star', color: '#34D399' },
    { label: 'Total AI Cost', val: kpi.cost, sub: `$3,739 ${p}`, icon: 'dollar', color: '#FBBF24' },
    { label: 'Avg Agent Runtime', val: kpi.runtime, sub: `4.2 min ${p}`, icon: 'clock', color: '#F472B6' },
    { label: 'Total Prompts', val: kpi.prompts, sub: `+1,204 ${p}`, icon: 'message', color: '#38BDF8' },
  ];

  const icons: Record<string, React.ReactNode> = {
    org: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>,
    folder: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>,
    screen: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>,
    file: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
    star: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    dollar: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>,
    clock: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    message: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>,
  };

  return (
    <div className="section" id="summary">
      <div className="section-header">
        <div>
          <div className="section-title"><div className="section-dot" />Executive Summary</div>
        </div>
      </div>
      <div className="summary-grid">
        {cards.map((c) => (
          <div className="kpi-card" key={c.label}>
            <div className="kpi-icon" style={{ background: c.color + '18', color: c.color }}>{icons[c.icon]}</div>
            <div className="kpi-label">{c.label}</div>
            <div className="kpi-val" style={{ color: c.color }}>{c.val}</div>
            <div className="kpi-sub">{c.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
