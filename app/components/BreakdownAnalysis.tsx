'use client';

import { useState, useMemo } from 'react';
import { breakdownData, aggregateByOrg, aggregateByProject, aggregateByUser } from '../data';

type Tab = 'org' | 'project' | 'user';

const PAGE_SIZE = 5;

export default function BreakdownAnalysis() {
  const [tab, setTab] = useState<Tab>('org');
  const [orgFilter, setOrgFilter] = useState('all');
  const [projFilter, setProjFilter] = useState('all');
  const [userFilter, setUserFilter] = useState('all');
  const [page, setPage] = useState(1);

  const orgs = [...new Set(breakdownData.map((r) => r.org))];
  const projects = [...new Set(breakdownData.map((r) => r.project))];
  const users = [...new Set(breakdownData.map((r) => r.user))];

  const filtered = useMemo(() => {
    let rows = breakdownData;
    if (orgFilter !== 'all') rows = rows.filter((r) => r.org === orgFilter);
    if (projFilter !== 'all') rows = rows.filter((r) => r.project === projFilter);
    if (userFilter !== 'all') rows = rows.filter((r) => r.user === userFilter);
    return rows;
  }, [orgFilter, projFilter, userFilter]);

  const orgRows = useMemo(() => aggregateByOrg(filtered), [filtered]);
  const projRows = useMemo(() => aggregateByProject(filtered), [filtered]);
  const userRows = useMemo(() => aggregateByUser(filtered), [filtered]);

  const currentData = tab === 'org' ? orgRows : tab === 'project' ? projRows : userRows;
  const totalPages = Math.ceil(currentData.length / PAGE_SIZE);
  const slice = currentData.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const qColor = (q: number) => q >= 80 ? '#059669' : q >= 70 ? '#D97706' : '#DC2626';

  const tabs: { key: Tab; label: string }[] = [
    { key: 'org', label: 'Org Breakdown' },
    { key: 'project', label: 'Project Breakdown' },
    { key: 'user', label: 'User Breakdown' },
  ];

  return (
    <div className="section" id="breakdown">
      <div className="section-header">
        <div>
          <div className="section-title"><div className="section-dot" />Breakdown Analysis</div>
        </div>
      </div>
      <div className="card">
        <div className="breakdown-filters" style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <div className="tab-bar">
            {tabs.map((t) => (
              <div
                key={t.key}
                className={`tab ${tab === t.key ? 'active' : ''}`}
                onClick={() => { setTab(t.key); setPage(1); }}
              >
                {t.label}
              </div>
            ))}
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <select className="filter-select" value={orgFilter} onChange={(e) => { setOrgFilter(e.target.value); setPage(1); }}>
              <option value="all">All Orgs</option>
              {orgs.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
            <select className="filter-select" value={projFilter} onChange={(e) => { setProjFilter(e.target.value); setPage(1); }}>
              <option value="all">All Projects</option>
              {projects.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
            <select className="filter-select" value={userFilter} onChange={(e) => { setUserFilter(e.target.value); setPage(1); }}>
              <option value="all">All Users</option>
              {users.map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {tab === 'org' && <th>Org</th>}
                {tab === 'project' && <th>Project</th>}
                {tab === 'user' && <><th>User</th><th>Org</th><th>Project</th></>}
                <th className="td-right">Buildspaces</th>
                <th className="td-right">FRS Created</th>
                <th className="td-right">FRS Approved</th>
                <th className="td-right">Avg Quality</th>
                <th className="td-right">Total Cost</th>
                <th className="td-right">Est. Savings</th>
              </tr>
            </thead>
            <tbody>
              {slice.length === 0 ? (
                <tr>
                  <td colSpan={9}>
                    <div className="zero-state" style={{ padding: '32px 16px', textAlign: 'center', color: 'var(--gray-400)' }}>
                      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ marginBottom: 8 }}>
                        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                      </svg>
                      <p style={{ fontSize: 12, lineHeight: 1.5 }}>No results match your filters.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                slice.map((r: any, i) => (
                  <tr key={i}>
                    {tab === 'org' && <td className="td-name">{r.org}</td>}
                    {tab === 'project' && <td className="td-name">{r.project}</td>}
                    {tab === 'user' && <><td className="td-name">{r.user}</td><td>{r.org}</td><td>{r.project}</td></>}
                    <td className="td-right">{r.bs}</td>
                    <td className="td-right" style={{ color: 'var(--red)', fontWeight: 600 }}>{r.frsC}</td>
                    <td className="td-right">{r.frsA}</td>
                    <td className="td-right"><span style={{ color: qColor(r.q), fontWeight: 600 }}>{r.q}</span></td>
                    <td className="td-right">${r.cost.toLocaleString()}</td>
                    <td className="td-right" style={{ color: '#059669', fontWeight: 600 }}>${r.save.toLocaleString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {currentData.length > PAGE_SIZE && (
          <div className="pagination">
            <span className="pag-info">
              Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, currentData.length)} of {currentData.length}
            </span>
            <div className="pag-btns">
              <button className="pag-btn" onClick={() => setPage(page - 1)} disabled={page === 1}>‹</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button key={p} className={`pag-btn ${p === page ? 'active' : ''}`} onClick={() => setPage(p)}>{p}</button>
              ))}
              <button className="pag-btn" onClick={() => setPage(page + 1)} disabled={page === totalPages}>›</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
