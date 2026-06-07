'use client';

import { useEffect, useRef } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Filler, Tooltip, Legend } from 'chart.js';
import { Chart } from 'react-chartjs-2';
import { qualityDims } from '../data';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Filler, Tooltip, Legend);

export default function QualityMetrics() {
  const qualTrendData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      { label: 'Overall', data: [58, 63, 68, 72, 76, 81], borderColor: '#C8102E', backgroundColor: '#C8102E18', fill: true, tension: 0.4, pointBackgroundColor: '#C8102E', pointRadius: 4, borderWidth: 2 },
      { label: 'Technical', data: [52, 58, 63, 66, 70, 74], borderColor: '#2563EB', backgroundColor: 'transparent', fill: false, tension: 0.4, pointBackgroundColor: '#2563EB', pointRadius: 3, borderWidth: 1.5 },
      { label: 'Functional', data: [62, 67, 72, 75, 78, 83], borderColor: '#059669', backgroundColor: 'transparent', fill: false, tension: 0.4, pointBackgroundColor: '#059669', pointRadius: 3, borderWidth: 1.5 },
    ],
  };

  const qualTrendOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true, position: 'bottom' as const, labels: { font: { family: 'DM Sans', size: 10 } as any, boxWidth: 8, boxHeight: 8, padding: 10 } },
      tooltip: { backgroundColor: '#1A1010', bodyFont: { family: 'DM Mono', size: 11 } as any, padding: 8, cornerRadius: 6 },
    },
    scales: {
      x: { grid: { display: false }, ticks: { font: { family: 'DM Sans', size: 11 } as any, color: '#A89898' } },
      y: { min: 40, max: 100, grid: { color: '#F0EBEB' }, ticks: { font: { family: 'DM Mono', size: 11 } as any, color: '#A89898' } },
    },
  };

  const qualIterData = {
    labels: ['Turn 1', 'Turn 2', 'Turn 3', 'Turn 4', 'Turn 5', 'Turn 6+'],
    datasets: [{ data: [52, 61, 68, 73, 76, 79], backgroundColor: ['#F5E6E9', '#F5C6CE', '#E87286', '#D84060', '#C8102E', '#9B0B22'], borderRadius: 5 }],
  };

  const qualIterOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: (c: any) => ' Score: ' + c.raw }, backgroundColor: '#1A1010', bodyFont: { family: 'DM Mono', size: 12 } as any, padding: 8, cornerRadius: 6 },
    },
    scales: {
      x: { grid: { display: false }, ticks: { font: { family: 'DM Sans', size: 11 } as any, color: '#A89898' } },
      y: { min: 0, max: 100, grid: { color: '#F0EBEB' }, ticks: { font: { family: 'DM Mono', size: 11 } as any, color: '#A89898' } },
    },
  };

  return (
    <div className="section" id="quality">
      <div className="section-header">
        <div>
          <div className="section-title"><div className="section-dot" />Quality Metrics</div>
        </div>
      </div>
      <div className="grid-3">
        <div className="card">
          <div className="card-header"><div><div className="card-title">Quality score breakdown</div></div></div>
          <div style={{ textAlign: 'center', marginBottom: 16 }}>
            <div style={{ fontSize: 48, fontWeight: 700, color: 'var(--red)', fontFamily: '"DM Mono",monospace', lineHeight: 1 }}>72.4</div>
            <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 2 }}>Overall quality score / 100</div>
          </div>
          {qualityDims.map((d) => (
            <div className="quality-dim" key={d.label}>
              <div className="qdm-label">{d.label}</div>
              <div className="qdm-track"><div className="qdm-fill" style={{ width: d.pct + '%', background: d.color }} /></div>
              <div className="qdm-val">{d.pct}</div>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-header"><div><div className="card-title">Quality improvement over time</div></div></div>
          <div style={{ height: 200 }}>
            <Chart type="line" data={qualTrendData} options={qualTrendOptions as any} />
          </div>
          <div className="mini-stats">
            <div className="mini-stat"><div className="mini-stat-val" style={{ color: '#059669' }}>+14.4</div><div className="mini-stat-lbl">pts improvement</div></div>
            <div className="mini-stat"><div className="mini-stat-val">81</div><div className="mini-stat-lbl">Latest month avg</div></div>
          </div>
        </div>
        <div className="card">
          <div className="card-header"><div><div className="card-title">Quality over iterations</div></div></div>
          <div style={{ height: 200 }}>
            <Chart type="bar" data={qualIterData} options={qualIterOptions as any} />
          </div>
          <div style={{ marginTop: 10, background: 'var(--gray-50)', borderRadius: 7, padding: '10px 12px', fontSize: 11, color: 'var(--gray-500)' }}>
            3+ turns score <strong style={{ color: 'var(--gray-700)' }}>+12 pts</strong> higher on average. Reference docs add a further <strong style={{ color: 'var(--gray-700)' }}>+9 pts</strong>.
          </div>
        </div>
      </div>
    </div>
  );
}
