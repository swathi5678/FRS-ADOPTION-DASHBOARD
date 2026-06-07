import { funnelStages, techStack } from '../data';

export default function PipelineOverview() {
  return (
    <div className="section" id="pipeline">
      <div className="section-header">
        <div>
          <div className="section-title"><div className="section-dot" />Pipeline Overview</div>
        </div>
      </div>
      <div className="grid-2">
        <div className="card">
          <div className="card-header"><div><div className="card-title">FRS lifecycle funnel</div></div></div>
          {funnelStages.map((s) => (
            <div className="funnel-stage" key={s.label} style={{ background: s.bg, color: s.color }}>
              <span>{s.label}</span>
              <div className="funnel-right">
                <span style={{ fontFamily: '"DM Mono",monospace' }}>{s.count}</span>
                <span className="funnel-pct">{s.pct}</span>
                {s.drop && <span className="funnel-drop">{s.drop}</span>}
              </div>
            </div>
          ))}
          <div style={{ marginTop: 12, background: 'var(--red-light)', borderRadius: 7, padding: '10px 12px', fontSize: 11, color: 'var(--red)' }}>
            <strong>43 buildspaces</strong> started generation but never produced a document — the largest single drop-off.
          </div>
        </div>
        <div className="card">
          <div className="card-header"><div><div className="card-title">Tech stack &amp; context signals</div></div></div>
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--gray-400)', letterSpacing: '.06em', textTransform: 'uppercase', marginBottom: 8 }}>Tech stack distribution</div>
            {techStack.map((t) => (
              <div className="cost-row" key={t.label}>
                <div className="cost-label">{t.label}</div>
                <div className="cost-track"><div className="cost-fill" style={{ width: t.pct + '%', background: t.color }} /></div>
                <div className="cost-num">{t.pct}%</div>
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--gray-400)', letterSpacing: '.06em', textTransform: 'uppercase', marginBottom: 8 }}>Reference document impact</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 8 }}>
              <div className="mini-stat"><div className="mini-stat-val">2.4</div><div className="mini-stat-lbl">Avg docs / buildspace</div></div>
              <div className="mini-stat"><div className="mini-stat-val" style={{ color: '#059669' }}>+9 pts</div><div className="mini-stat-lbl">Quality with docs</div></div>
              <div className="mini-stat"><div className="mini-stat-val" style={{ color: 'var(--red)' }}>31%</div><div className="mini-stat-lbl">Zero docs uploaded</div></div>
              <div className="mini-stat"><div className="mini-stat-val">28%</div><div className="mini-stat-lbl">3+ docs uploaded</div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
