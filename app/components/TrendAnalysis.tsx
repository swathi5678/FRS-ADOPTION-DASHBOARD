'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, Filler, Tooltip, Legend,
} from 'chart.js';
import { Chart } from 'react-chartjs-2';
import { trendData, metricColors, metricLabels } from '../data';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Filler, Tooltip, Legend);

const metrics = ['frs', 'cost', 'users', 'runtime', 'avgcost'] as const;
const periods = [
  { key: 'yearly' as const, label: 'Yearly' },
  { key: 'monthly' as const, label: 'Monthly' },
  { key: 'weekly' as const, label: 'Weekly' },
  { key: 'daily' as const, label: 'Daily' },
];
const chartTypes = [
  { key: 'line' as const, label: 'Line' },
  { key: 'bar' as const, label: 'Bar' },
];

export default function TrendAnalysis() {
  const [metric, setMetric] = useState('frs');
  const [period, setPeriod] = useState<'yearly' | 'monthly' | 'weekly' | 'daily'>('monthly');
  const [chartType, setChartType] = useState<'line' | 'bar'>('line');
  const chartRef = useRef<ChartJS>(null);

  const d = trendData[metric]?.[period] ?? { labels: [], data: [] };
  const color = metricColors[metric] ?? '#C8102E';
  const meta = metricLabels[metric] ?? { label: '', unit: '', isCurrency: false };

  const data = {
    labels: d.labels,
    datasets: [{
      label: meta.label,
      data: d.data,
      borderColor: color,
      backgroundColor: chartType === 'bar' ? color + 'CC' : color + '18',
      fill: chartType !== 'bar',
      tension: 0.4,
      pointBackgroundColor: d.data.map((v: number) => v === 0 ? '#A89898' : color),
      pointRadius: d.data.map((v: number) => v === 0 ? 5 : 4),
      pointStyle: d.data.map((v: number) => v === 0 ? 'crossRot' : 'circle'),
      borderWidth: 2,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1A1010',
        titleFont: { family: 'DM Mono', size: 12 } as any,
        bodyFont: { family: 'DM Mono', size: 12 } as any,
        padding: 10,
        cornerRadius: 6,
        callbacks: {
          label: (ctx: any) => {
            const v = ctx.raw;
            const formatted = meta.isCurrency ? '$' + v : v + meta.unit;
            return v === 0 ? ` ${formatted} — no activity` : ` ${formatted}`;
          },
        },
      },
    },
    scales: {
      x: { grid: { display: false }, ticks: { font: { family: 'DM Sans', size: 11 } as any, color: '#A89898' } },
      y: {
        grid: { color: '#F0EBEB' },
        ticks: {
          font: { family: 'DM Mono', size: 11 } as any,
          color: '#A89898',
          callback: (v: any) => meta.isCurrency ? '$' + v : v + meta.unit,
        },
        beginAtZero: true,
      },
    },
  };

  const nonZero = d.data.filter((v: number) => v > 0);
  const peakIdx = d.data.indexOf(Math.max(...d.data));
  const avg = nonZero.length ? (nonZero.reduce((a: number, b: number) => a + b, 0) / nonZero.length) : 0;
  const total = d.data.reduce((a: number, b: number) => a + b, 0);

  const formatVal = (v: number) => meta.isCurrency ? '$' + (Number.isInteger(v) ? v.toLocaleString() : v.toFixed(2)) : v + meta.unit;

  return (
    <div className="section" id="trends">
      <div className="section-header">
        <div>
          <div className="section-title"><div className="section-dot" />Trend Analysis</div>
        </div>
      </div>
      <div className="card">
        <div className="card-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <div className="tab-bar">
              {metrics.map((m) => (
                <div key={m} className={`tab ${metric === m ? 'active' : ''}`} onClick={() => setMetric(m)}>
                  {metricLabels[m].label}
                </div>
              ))}
            </div>
            <div className="period-tabs" style={{ display: 'flex', gap: 4 }}>
              {periods.map((p) => (
                <div
                  key={p.key}
                  className={`period-tab ${period === p.key ? 'active' : ''}`}
                  onClick={() => setPeriod(p.key)}
                  style={{
                    padding: '4px 12px', borderRadius: 6, fontSize: 11, fontWeight: 500,
                    cursor: 'pointer', border: '1px solid transparent',
                    background: period === p.key ? 'var(--red)' : undefined,
                    color: period === p.key ? 'var(--white)' : 'var(--gray-400)',
                  }}
                >
                  {p.label}
                </div>
              ))}
            </div>
            <div className="tab-bar">
              {chartTypes.map((t) => (
                <div key={t.key} className={`tab ${chartType === t.key ? 'active' : ''}`} onClick={() => setChartType(t.key)}>
                  {t.label}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 14 }}>
          <div style={{ background: 'var(--gray-50)', borderRadius: 8, padding: '10px 14px' }}>
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.05em', textTransform: 'uppercase', color: 'var(--gray-400)', marginBottom: 3 }}>Peak Period</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--gray-900)' }}>{d.labels[peakIdx]} — {formatVal(d.data[peakIdx])}</div>
            <div style={{ fontSize: 10, color: 'var(--gray-400)', marginTop: 1 }}>Highest activity</div>
          </div>
          <div style={{ background: 'var(--gray-50)', borderRadius: 8, padding: '10px 14px' }}>
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.05em', textTransform: 'uppercase', color: 'var(--gray-400)', marginBottom: 3 }}>Avg / Period</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--gray-900)' }}>{formatVal(parseFloat(avg.toFixed(2)))}</div>
            <div style={{ fontSize: 10, color: 'var(--gray-400)', marginTop: 1 }}>Active periods only</div>
          </div>
          <div style={{ background: 'var(--gray-50)', borderRadius: 8, padding: '10px 14px' }}>
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.05em', textTransform: 'uppercase', color: 'var(--gray-400)', marginBottom: 3 }}>Total This View</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--gray-900)' }}>{formatVal(parseFloat(total.toFixed(2)))}</div>
            <div style={{ fontSize: 10, color: 'var(--gray-400)', marginTop: 1 }}>Across all periods</div>
          </div>
        </div>
        <div style={{ height: 240 }}>
          <Chart ref={chartRef} type={chartType} data={data} options={options as any} />
        </div>
      </div>
    </div>
  );
}
