'use client';

import { useState, useEffect } from 'react';

export default function RoiCalculator() {
  const [hrs, setHrs] = useState(8);
  const [rate, setRate] = useState(37);
  const [frs, setFrs] = useState(312);
  const [aiCost, setAiCost] = useState(3739);
  const [agentHrs, setAgentHrs] = useState(0.07);

  const manual = Math.round(frs * hrs * rate);
  const save = Math.round(manual - aiCost);
  const cpf = (aiCost / frs).toFixed(2);
  const spd = Math.round(hrs / agentHrs);

  return (
    <div className="section" id="roi">
      <div className="section-header">
        <div>
          <div className="section-title"><div className="section-dot" />ROI Calculator</div>
        </div>
      </div>
      <div className="roi-section">
        <div className="roi-title">Return on Investment</div>
        <div className="roi-inputs">
          <div className="roi-input-group">
            <label>Manual hrs / FRS</label>
            <input type="number" value={hrs} min={1} max={100} onChange={(e) => setHrs(parseFloat(e.target.value) || 8)} />
          </div>
          <div className="roi-input-group">
            <label>Hourly rate ($)</label>
            <input type="number" value={rate} min={5} max={500} onChange={(e) => setRate(parseFloat(e.target.value) || 37)} />
          </div>
          <div className="roi-input-group">
            <label>FRS docs produced</label>
            <input type="number" value={frs} min={1} onChange={(e) => setFrs(parseFloat(e.target.value) || 312)} />
          </div>
          <div className="roi-input-group">
            <label>Actual AI cost ($)</label>
            <input type="number" value={aiCost} min={0} onChange={(e) => setAiCost(parseFloat(e.target.value) || 0)} />
          </div>
          <div className="roi-input-group">
            <label>Agent hrs / FRS</label>
            <input type="number" value={agentHrs} step={0.01} min={0.01} onChange={(e) => setAgentHrs(parseFloat(e.target.value) || 0.07)} />
          </div>
        </div>
        <div className="roi-outputs">
          <div className="roi-out-card">
            <div className="roi-out-label">Manual equivalent</div>
            <div className="roi-out-val red-v">${manual.toLocaleString()}</div>
          </div>
          <div className="roi-out-card">
            <div className="roi-out-label">AI cost</div>
            <div className="roi-out-val white">${Math.round(aiCost).toLocaleString()}</div>
          </div>
          <div className="roi-out-card" style={{ borderColor: 'rgba(52,211,153,.2)', background: 'rgba(52,211,153,.05)' }}>
            <div className="roi-out-label">Net savings</div>
            <div className="roi-out-val green">${save.toLocaleString()}</div>
          </div>
          <div className="roi-out-card">
            <div className="roi-out-label">Cost per FRS</div>
            <div className="roi-out-val yellow">${cpf}</div>
          </div>
          <div className="roi-out-card" style={{ borderColor: 'rgba(96,165,250,.2)', background: 'rgba(96,165,250,.05)' }}>
            <div className="roi-out-label">Speed multiplier</div>
            <div className="roi-out-val blue">{spd}×</div>
          </div>
        </div>
      </div>
    </div>
  );
}
