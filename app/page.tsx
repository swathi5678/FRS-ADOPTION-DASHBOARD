'use client';

import { useState } from 'react';
import Sidebar from './components/Sidebar';
import ExecutiveSummary from './components/ExecutiveSummary';
import TopPerformers from './components/TopPerformers';
import BreakdownAnalysis from './components/BreakdownAnalysis';
import TrendAnalysis from './components/TrendAnalysis';
import CostAnalysis from './components/CostAnalysis';
import QualityMetrics from './components/QualityMetrics';
import RoiCalculator from './components/RoiCalculator';
import PipelineOverview from './components/PipelineOverview';
import { kpiByFilter } from './data';
import './globals.css';

export default function Home() {
  const [activeSection, setActiveSection] = useState('summary');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [orgFilter, setOrgFilter] = useState('all');
  const [projFilter, setProjFilter] = useState('all');
  const [periodFilter, setPeriodFilter] = useState('monthly');

  const kpi = kpiByFilter[projFilter !== 'all' ? projFilter : orgFilter] ?? kpiByFilter.all;
  const hasFilter = orgFilter !== 'all' || projFilter !== 'all';

  const getLabel = (val: string) => {
    const orgLabels: Record<string, string> = { all: 'All Organisations', kaartech: 'kaartech.com', ktern: 'ktern.com', pwc: 'pwc.com', gmail: 'gmail.com' };
    const projLabels: Record<string, string> = { all: 'All Projects', sap: 'SAP Migration', data: 'Data Platform', ui: 'UI Modernize', abap: 'ABAP Rewrite' };
    return { ...orgLabels, ...projLabels }[val] ?? val;
  };

  const filterParts: string[] = [];
  if (orgFilter !== 'all') filterParts.push(getLabel(orgFilter));
  if (projFilter !== 'all') filterParts.push(getLabel(projFilter));

  return (
    <div style={{ display: 'flex', minHeight: '100vh', overflow: 'hidden' }}>
      <div style={{
        width: sidebarCollapsed ? 0 : 220,
        overflow: 'hidden',
        flexShrink: 0,
        transition: 'width .25s ease',
      }}>
        <Sidebar activeId={activeSection} onNavigate={setActiveSection} />
      </div>

      <main style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', minHeight: '100vh', overflow: 'auto' }}>
        <div style={{
          background: 'var(--white)', borderBottom: '1px solid var(--gray-100)',
          padding: '0 28px', height: 58,
          display: 'flex', alignItems: 'center', gap: 12,
          position: 'sticky', top: 0, zIndex: 50,
        }}>
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            aria-label="Toggle menu"
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'none', border: 'none', borderRadius: 6, padding: 6,
              cursor: 'pointer', color: 'var(--gray-500)', flexShrink: 0,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--gray-900)', letterSpacing: '.02em' }}>
              FRS Adoption Dashboard
            </div>
            <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 2 }}>Last updated: Jun 06, 2026 · 10:21 PM IST</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <select
              value={orgFilter}
              onChange={(e) => setOrgFilter(e.target.value)}
              style={{
                fontFamily: '"DM Sans",sans-serif', fontSize: 12, padding: '6px 10px', borderRadius: 7,
                border: `1px solid ${orgFilter !== 'all' ? 'var(--red)' : 'var(--gray-200)'}`,
                background: 'var(--white)', color: orgFilter !== 'all' ? 'var(--red)' : 'var(--gray-700)',
                cursor: 'pointer', outline: 'none',
              }}
            >
              <option value="all">All Organisations</option>
              <option value="kaartech">kaartech.com</option>
              <option value="ktern">ktern.com</option>
              <option value="pwc">pwc.com</option>
              <option value="gmail">gmail.com</option>
            </select>
            <select
              value={projFilter}
              onChange={(e) => setProjFilter(e.target.value)}
              style={{
                fontFamily: '"DM Sans",sans-serif', fontSize: 12, padding: '6px 10px', borderRadius: 7,
                border: `1px solid ${projFilter !== 'all' ? 'var(--red)' : 'var(--gray-200)'}`,
                background: 'var(--white)', color: projFilter !== 'all' ? 'var(--red)' : 'var(--gray-700)',
                cursor: 'pointer', outline: 'none',
              }}
            >
              <option value="all">All Projects</option>
              <option value="sap">SAP Migration</option>
              <option value="data">Data Platform</option>
              <option value="ui">UI Modernize</option>
              <option value="abap">ABAP Rewrite</option>
            </select>
            <select
              value={periodFilter}
              onChange={(e) => setPeriodFilter(e.target.value)}
              style={{
                fontFamily: '"DM Sans",sans-serif', fontSize: 12, padding: '6px 10px', borderRadius: 7,
                border: '1px solid var(--gray-200)', background: 'var(--white)',
                color: 'var(--gray-700)', cursor: 'pointer', outline: 'none',
              }}
            >
              <option value="yearly">Yearly</option>
              <option value="monthly">Monthly</option>
              <option value="weekly">Weekly</option>
              <option value="daily">Daily</option>
            </select>
            <button style={{
              padding: '6px 14px', borderRadius: 7, fontSize: 12, fontWeight: 500,
              background: 'var(--red)', color: 'var(--white)', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 5, minWidth: 86, justifyContent: 'center',
            }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <polyline points="23 4 23 10 17 10" />
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
              </svg>
              Refresh
            </button>
          </div>
        </div>

        <div style={{ padding: '24px 28px', flex: 1 }}>
          {hasFilter && (
            <div style={{
              background: 'var(--red-light)', border: '1px solid rgba(200,16,46,.2)',
              borderRadius: 8, padding: '10px 14px', marginBottom: 14,
              fontSize: 12, color: 'var(--red)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8,
            }}>
              <span>Filtered: {filterParts.join(' · ')}</span>
              <button onClick={() => { setOrgFilter('all'); setProjFilter('all'); }} style={{
                background: 'none', border: '1px solid rgba(200,16,46,.3)', color: 'var(--red)',
                cursor: 'pointer', fontSize: 11, fontWeight: 500, whiteSpace: 'nowrap',
                padding: '2px 8px', borderRadius: 4,
              }}>Clear filters</button>
            </div>
          )}

          <ExecutiveSummary kpi={kpi} period={periodFilter} />
          <TopPerformers />
          <BreakdownAnalysis />
          <TrendAnalysis />
          <CostAnalysis />
          <QualityMetrics />
          <RoiCalculator />
          <PipelineOverview />
        </div>
      </main>
    </div>
  );
}
