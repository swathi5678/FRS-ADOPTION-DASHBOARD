import { topOrgs, topProjects, topUsers } from '../data';

export default function TopPerformers() {
  const badgeClass = (cls: string) => {
    const map: Record<string, React.CSSProperties> = {
      'badge-green': { background: '#D1FAE5', color: '#065F46' },
      'badge-blue': { background: '#DBEAFE', color: '#1E40AF' },
      'badge-amber': { background: '#FEF3C7', color: '#92400E' },
    };
    return map[cls] ?? {};
  };

  return (
    <div className="section" id="top-tables">
      <div className="section-header">
        <div>
          <div className="section-title"><div className="section-dot" />Top Performers</div>
        </div>
      </div>
      <div className="grid-2" style={{ marginBottom: 14 }}>
        <div className="card">
          <div className="card-header"><div><div className="card-title">Top 5 Organisations</div></div></div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>#</th><th>Org</th><th className="td-right">Users</th><th className="td-right">Buildspaces</th><th className="td-right">FRS</th><th className="td-right">Cost</th></tr></thead>
              <tbody>
                {topOrgs.map((r) => (
                  <tr key={r.name}>
                    <td><span className={`rank-badge ${r.rank === 1 ? 'rank-1' : ''}`}>{r.rank}</span></td>
                    <td className="td-name">{r.name}</td>
                    <td className="td-right">{r.users}</td>
                    <td className="td-right">{r.bs}</td>
                    <td className="td-right" style={{ color: 'var(--red)', fontWeight: 600 }}>{r.frs}</td>
                    <td className="td-right">{r.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <div className="card-header"><div><div className="card-title">Top 5 Projects</div></div></div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>#</th><th>Project</th><th className="td-right">Users</th><th className="td-right">Buildspaces</th><th className="td-right">FRS</th><th className="td-right">Cost</th></tr></thead>
              <tbody>
                {topProjects.map((r) => (
                  <tr key={r.name}>
                    <td><span className={`rank-badge ${r.rank === 1 ? 'rank-1' : ''}`}>{r.rank}</span></td>
                    <td className="td-name">{r.name} <span className="badge" style={badgeClass(r.badgeClass)}>{r.badge}</span></td>
                    <td className="td-right">{r.users}</td>
                    <td className="td-right">{r.bs}</td>
                    <td className="td-right" style={{ color: 'var(--red)', fontWeight: 600 }}>{r.frs}</td>
                    <td className="td-right">{r.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="card">
        <div className="card-header"><div><div className="card-title">Top 5 Users</div></div></div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>#</th><th>User</th><th>Email</th><th className="td-right">Buildspaces</th><th className="td-right">FRS</th><th className="td-right">Cost</th><th className="td-right">Avg Runtime</th></tr></thead>
            <tbody>
              {topUsers.map((r) => (
                <tr key={r.name}>
                  <td><span className={`rank-badge ${r.rank === 1 ? 'rank-1' : ''}`}>{r.rank}</span></td>
                  <td className="td-name">{r.name}</td>
                  <td style={{ fontSize: 11, color: 'var(--gray-400)' }}>{r.email}</td>
                  <td className="td-right">{r.bs}</td>
                  <td className="td-right" style={{ color: 'var(--red)', fontWeight: 600 }}>{r.frs}</td>
                  <td className="td-right">{r.cost}</td>
                  <td className="td-right">{r.runtime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
