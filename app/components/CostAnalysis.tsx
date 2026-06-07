'use client';

import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip } from 'chart.js';
import { Chart } from 'react-chartjs-2';
import { costByProject } from '../data';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

export default function CostAnalysis() {
  const costTimeData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      data: [290, 385, 540, 720, 810, 994],
      backgroundColor: ['#F5E6E9', '#F5E6E9', '#F5C6CE', '#E87286', '#D84060', '#C8102E'],
      borderRadius: 5,
    }],
  };

  const costTimeOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: { label: (c: any) => ' $' + c.raw.toLocaleString() },
        backgroundColor: '#1A1010',
        bodyFont: { family: 'DM Mono', size: 12 } as any,
        padding: 8,
        cornerRadius: 6,
      },
    },
    scales: {
        x: { grid: { display: false }, ticks: { font: { family: 'DM Sans', size: 11 } as any, color: '#A89898' } },
        y: {
          grid: { color: '#F0EBEB' },
        ticks: { font: { family: 'DM Mono', size: 11 } as any, color: '#A89898', callback: (v: any) => '$' + v },
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="section" id="costs">
      <div className="section-header">
        <div>
          <div className="section-title"><div className="section-dot" />Cost Analysis</div>
        </div>
      </div>
      <div className="grid-3">
        <div className="card">
          <div className="card-header"><div><div className="card-title">Total cost by project</div></div></div>
          {costByProject.map((c) => (
            <div className="cost-row" key={c.label}>
              <div className="cost-label">{c.label}</div>
              <div className="cost-track"><div className="cost-fill" style={{ width: c.pct + '%', background: c.color }} /></div>
              <div className="cost-num">${c.amount.toLocaleString()}</div>
            </div>
          ))}
          <div className="mini-stats">
            <div className="mini-stat"><div className="mini-stat-val">$466</div><div className="mini-stat-lbl">Avg/month</div></div>
            <div className="mini-stat"><div className="mini-stat-val">$11.98</div><div className="mini-stat-lbl">Per buildspace</div></div>
            <div className="mini-stat"><div className="mini-stat-val">$17.31</div><div className="mini-stat-lbl">Per user</div></div>
          </div>
        </div>
        <div className="card">
          <div className="card-header"><div><div className="card-title">Cost over time</div></div></div>
          <div style={{ height: 160 }}>
            <Chart type="bar" data={costTimeData} options={costTimeOptions as any} />
          </div>
          <div className="mini-stats">
            <div className="mini-stat"><div className="mini-stat-val">$466</div><div className="mini-stat-lbl">Avg/month</div></div>
            <div className="mini-stat"><div className="mini-stat-val">$8.72</div><div className="mini-stat-lbl">Avg/buildspace</div></div>
            <div className="mini-stat"><div className="mini-stat-val">$2.28</div><div className="mini-stat-lbl">Avg/user</div></div>
          </div>
        </div>
        <div className="card" style={{ background: 'var(--off-white)' }}>
          <div className="card-header"><div><div className="card-title">Cost vs. Value</div></div></div>
          <div className="val-row"><div className="val-label">FRS documents produced</div><div className="val-value" style={{ color: 'var(--gray-800)' }}>312</div></div>
          <div className="val-row"><div className="val-label">Manual effort replaced</div><div className="val-value" style={{ color: 'var(--gray-800)' }}>2,496 hrs</div></div>
          <div className="val-row"><div className="val-label">Estimated manual cost</div><div className="val-value" style={{ color: 'var(--red)' }}>$92,352</div></div>
          <div className="val-row"><div className="val-label">Actual AI agent cost</div><div className="val-value" style={{ color: 'var(--red)' }}>$3,739</div></div>
          <div className="val-row" style={{ borderTop: '2px solid var(--red)', paddingTop: 8, marginTop: 4 }}>
            <div className="val-label" style={{ fontWeight: 600, color: 'var(--gray-800)', fontSize: 13 }}>Net Savings</div>
            <div className="val-value" style={{ color: '#059669', fontSize: 17 }}>$88,613</div>
          </div>
          <div style={{ marginTop: 10, background: 'var(--red-light)', borderRadius: 7, padding: '10px 12px', textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: 'var(--red)', fontWeight: 600, letterSpacing: '.05em', textTransform: 'uppercase', marginBottom: 2 }}>Speed Multiplier</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--red)', fontFamily: '"DM Mono",monospace' }}>24×</div>
            <div style={{ fontSize: 11, color: 'var(--gray-400)' }}>faster than manual FRS</div>
          </div>
        </div>
      </div>
    </div>
  );
}
