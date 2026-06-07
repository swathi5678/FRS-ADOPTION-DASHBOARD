export const breakdownData = [
  { org: 'kaartech.com', project: 'SAP Migration', user: 'John Doe',    bs: 6,  frsC: 6,  frsA: 5, q: 81, cost: 550,  save: 3950 },
  { org: 'kaartech.com', project: 'SAP Migration', user: 'Rahul Raj',   bs: 1,  frsC: 1,  frsA: 1, q: 88, cost: 227,  save: 4373 },
  { org: 'kaartech.com', project: 'Data Platform', user: 'Sandra A',      bs: 2,  frsC: 2,  frsA: 2, q: 74, cost: 187,  save: 4813 },
  { org: 'kaartech.com', project: 'Data Platform', user: 'Dhivya S',          bs: 7,  frsC: 7,  frsA: 6, q: 71, cost: 104,  save: 4896 },
  { org: 'kaartech.com', project: 'UI Modernize',  user: 'Priya N',           bs: 4,  frsC: 4,  frsA: 3, q: 79, cost: 180,  save: 4820 },
  { org: 'kaartech.com', project: 'ABAP Rewrite',  user: 'Suresh P',          bs: 3,  frsC: 2,  frsA: 1, q: 66, cost: 95,   save: 4905 },
  { org: 'ktern.com',    project: 'Internal QA',   user: 'Customer Success',  bs: 145,frsC: 145,frsA: 130,q: 79,cost: 836, save: 85164 },
  { org: 'ktern.com',    project: 'Internal QA',   user: 'Williams A',           bs: 12, frsC: 10, frsA: 9, q: 77, cost: 148,  save: 5852 },
  { org: 'pwc.com',      project: 'SAP S/4 Assess',user: '—',                 bs: 5,  frsC: 2,  frsA: 1, q: 66, cost: 11,   save: 4989 },
  { org: 'gmail.com',    project: 'Personal',      user: 'Test User',         bs: 4,  frsC: 3,  frsA: 2, q: 58, cost: 20,   save: 4980 },
  { org: 'kaartech.com', project: 'Angular Portal',user: 'Sundhar Q',            bs: 9,  frsC: 8,  frsA: 7, q: 75, cost: 115,  save: 5885 },
  { org: 'kaartech.com', project: 'Angular Portal',user: 'Lakshmi K',         bs: 6,  frsC: 5,  frsA: 5, q: 80, cost: 98,   save: 5902 },
];

export type BreakdownRow = typeof breakdownData[number];

export function aggregateByOrg(rows: BreakdownRow[]) {
  const map = new Map<string, { bs: number; frsC: number; frsA: number; cost: number; save: number; qSum: number; qCount: number }>();
  for (const r of rows) {
    const acc = map.get(r.org) ?? { bs: 0, frsC: 0, frsA: 0, cost: 0, save: 0, qSum: 0, qCount: 0 };
    acc.bs += r.bs; acc.frsC += r.frsC; acc.frsA += r.frsA;
    acc.cost += r.cost; acc.save += r.save; acc.qSum += r.q; acc.qCount++;
    map.set(r.org, acc);
  }
  return Array.from(map.entries()).map(([org, v]) => ({
    org, bs: v.bs, frsC: v.frsC, frsA: v.frsA,
    cost: v.cost, save: v.save, q: Math.round(v.qSum / v.qCount),
  }));
}

export function aggregateByProject(rows: BreakdownRow[]) {
  const map = new Map<string, { bs: number; frsC: number; frsA: number; cost: number; save: number; qSum: number; qCount: number }>();
  for (const r of rows) {
    const acc = map.get(r.project) ?? { bs: 0, frsC: 0, frsA: 0, cost: 0, save: 0, qSum: 0, qCount: 0 };
    acc.bs += r.bs; acc.frsC += r.frsC; acc.frsA += r.frsA;
    acc.cost += r.cost; acc.save += r.save; acc.qSum += r.q; acc.qCount++;
    map.set(r.project, acc);
  }
  return Array.from(map.entries()).map(([project, v]) => ({
    project, bs: v.bs, frsC: v.frsC, frsA: v.frsA,
    cost: v.cost, save: v.save, q: Math.round(v.qSum / v.qCount),
  }));
}

export function aggregateByUser(rows: BreakdownRow[]) {
  const map = new Map<string, { org: string; project: string; bs: number; frsC: number; frsA: number; cost: number; save: number; qSum: number; qCount: number }>();
  for (const r of rows) {
    const acc = map.get(r.user) ?? { org: r.org, project: r.project, bs: 0, frsC: 0, frsA: 0, cost: 0, save: 0, qSum: 0, qCount: 0 };
    acc.bs += r.bs; acc.frsC += r.frsC; acc.frsA += r.frsA;
    acc.cost += r.cost; acc.save += r.save; acc.qSum += r.q; acc.qCount++;
    map.set(r.user, acc);
  }
  return Array.from(map.entries()).map(([user, v]) => ({
    user, org: v.org, project: v.project, bs: v.bs, frsC: v.frsC, frsA: v.frsA,
    cost: v.cost, save: v.save, q: Math.round(v.qSum / v.qCount),
  }));
}

export const kpiByFilter: Record<string, { orgs: number; projects: number; bs: number; frs: number; quality: number; cost: string; runtime: string; prompts: string }> = {
  all:      { orgs: 5, projects: 53, bs: 428, frs: 312, quality: 72.4, cost: '$3,739', runtime: '4.2 min', prompts: '20,688' },
  kaartech: { orgs: 1, projects: 31, bs: 234, frs: 198, quality: 74.1, cost: '$2,798', runtime: '3.9 min', prompts: '14,210' },
  ktern:    { orgs: 1, projects: 15, bs: 173, frs: 82,  quality: 71.8, cost: '$910',   runtime: '4.8 min', prompts: '4,890'  },
  pwc:      { orgs: 1, projects: 2,  bs: 5,   frs: 2,   quality: 66.0, cost: '$11',    runtime: '5.2 min', prompts: '320'    },
  gmail:    { orgs: 1, projects: 3,  bs: 4,   frs: 3,   quality: 58.0, cost: '$20',    runtime: '4.0 min', prompts: '480'    },
  sap:      { orgs: 2, projects: 8,  bs: 62,  frs: 58,  quality: 81.0, cost: '$1,140', runtime: '3.6 min', prompts: '4,100'  },
  data:     { orgs: 1, projects: 5,  bs: 44,  frs: 38,  quality: 74.0, cost: '$750',   runtime: '4.1 min', prompts: '2,890'  },
  ui:       { orgs: 1, projects: 4,  bs: 38,  frs: 35,  quality: 79.0, cost: '$520',   runtime: '3.8 min', prompts: '2,200'  },
  abap:     { orgs: 1, projects: 3,  bs: 22,  frs: 18,  quality: 66.0, cost: '$290',   runtime: '5.6 min', prompts: '1,480'  },
};

export const trendData: Record<string, Record<string, { labels: string[]; data: number[] }>> = {
  frs: {
    yearly:  { labels: ['2022','2023','2024','2025','2026'], data: [120,280,540,890,1240] },
    monthly: { labels: ['Jan','Feb','Mar','Apr','May','Jun'], data: [24,38,54,62,75,94] },
    weekly:  { labels: ['W1 Jan','W2 Jan','W3 Jan','W4 Jan','W1 Feb','W2 Feb','W3 Feb','W4 Feb','W1 Mar','W2 Mar'], data: [18,22,31,28,15,34,42,38,48,56] },
    daily:   { labels: ['May 26','May 27','May 28','May 29','May 30','May 31','Jun 01','Jun 02','Jun 03','Jun 04'], data: [4,5,7,1,0,3,6,5,8,7] },
  },
  cost: {
    yearly:  { labels: ['2022','2023','2024','2025','2026'], data: [1200,3200,6800,11200,14800] },
    monthly: { labels: ['Jan','Feb','Mar','Apr','May','Jun'], data: [290,385,540,720,810,994] },
    weekly:  { labels: ['W1','W2','W3','W4','W5','W6','W7','W8','W9','W10'], data: [68,84,120,108,58,132,162,148,186,218] },
    daily:   { labels: ['May 26','May 27','May 28','May 29','May 30','May 31','Jun 01','Jun 02','Jun 03','Jun 04'], data: [14,18,24,4,0,11,21,18,29,24] },
  },
  users: {
    yearly:  { labels: ['2022','2023','2024','2025','2026'], data: [42,98,186,280,410] },
    monthly: { labels: ['Jan','Feb','Mar','Apr','May','Jun'], data: [38,52,68,84,96,112] },
    weekly:  { labels: ['W1','W2','W3','W4','W5','W6','W7','W8','W9','W10'], data: [12,16,20,18,10,22,28,24,32,38] },
    daily:   { labels: ['May 26','May 27','May 28','May 29','May 30','May 31','Jun 01','Jun 02','Jun 03','Jun 04'], data: [4,5,7,1,0,3,6,5,8,7] },
  },
  runtime: {
    yearly:  { labels: ['2022','2023','2024','2025','2026'], data: [8.2,7.6,6.4,5.2,4.2] },
    monthly: { labels: ['Jan','Feb','Mar','Apr','May','Jun'], data: [28,42,58,72,86,104] },
    weekly:  { labels: ['W1','W2','W3','W4','W5','W6','W7','W8','W9','W10'], data: [24,32,46,40,22,50,62,56,72,84] },
    daily:   { labels: ['May 26','May 27','May 28','May 29','May 30','May 31','Jun 01','Jun 02','Jun 03','Jun 04'], data: [18,22,31,5,0,14,26,22,36,30] },
  },
  avgcost: {
    yearly:  { labels: ['2022','2023','2024','2025','2026'], data: [28.5,22.4,18.2,14.6,11.8] },
    monthly: { labels: ['Jan','Feb','Mar','Apr','May','Jun'], data: [16.2,14.8,13.6,12.8,12.2,11.8] },
    weekly:  { labels: ['W1','W2','W3','W4','W5','W6','W7','W8','W9','W10'], data: [15.2,14.8,14.1,13.9,13.2,13.0,12.8,12.6,12.4,12.2] },
    daily:   { labels: ['May 26','May 27','May 28','May 29','May 30','May 31','Jun 01','Jun 02','Jun 03','Jun 04'], data: [14.2,13.8,15.1,0,0,14.8,13.2,12.9,14.6,13.5] },
  },
};

export const metricColors: Record<string, string> = {
  frs: '#C8102E', cost: '#2563EB', users: '#059669', runtime: '#D97706', avgcost: '#7C3AED',
};

export const metricLabels: Record<string, { label: string; unit: string; isCurrency: boolean }> = {
  frs:     { label: 'FRS documents', unit: '', isCurrency: false },
  cost:    { label: 'Cost ($)',      unit: '$', isCurrency: true },
  users:   { label: 'Active users',  unit: '', isCurrency: false },
  runtime: { label: 'Runtime (hrs)', unit: ' hrs', isCurrency: false },
  avgcost: { label: 'Avg cost/FRS',  unit: '$', isCurrency: true },
};

export const costByProject = [
  { label: 'SAP Migration', pct: 82, color: 'var(--red)', amount: 1140 },
  { label: 'Data Platform', pct: 54, color: '#2563EB', amount: 750 },
  { label: 'UI Modernize', pct: 38, color: '#059669', amount: 520 },
  { label: 'ABAP Rewrite', pct: 21, color: '#D97706', amount: 290 },
  { label: 'Angular Portal', pct: 9, color: '#7C3AED', amount: 115 },
  { label: 'Other (48)', pct: 7, color: 'var(--gray-400)', amount: 924 },
];

export const topOrgs = [
  { rank: 1, name: 'kaartech.com', users: 204, bs: 234, frs: 198, cost: '$2,798' },
  { rank: 2, name: 'ktern.com', users: 8, bs: 173, frs: 82, cost: '$910' },
  { rank: 3, name: 'gmail.com', users: 8, bs: 4, frs: 3, cost: '$20' },
  { rank: 4, name: 'pwc.com', users: 1, bs: 5, frs: 2, cost: '$11' },
  { rank: 5, name: 'haascnc.com', users: 1, bs: 1, frs: 1, cost: '$0' },
];

export const topProjects = [
  { rank: 1, name: 'SAP Migration', badge: 'DevZone', badgeClass: 'badge-green', users: 62, bs: 62, frs: 58, cost: '$1,140' },
  { rank: 2, name: 'Data Platform', badge: 'Active', badgeClass: 'badge-blue', users: 44, bs: 44, frs: 38, cost: '$750' },
  { rank: 3, name: 'UI Modernize', badge: 'DevZone', badgeClass: 'badge-green', users: 38, bs: 38, frs: 35, cost: '$520' },
  { rank: 4, name: 'ABAP Rewrite', badge: 'Review', badgeClass: 'badge-amber', users: 22, bs: 22, frs: 18, cost: '$290' },
  { rank: 5, name: 'Angular Portal', badge: 'Active', badgeClass: 'badge-blue', users: 15, bs: 15, frs: 11, cost: '$115' },
];

export const topUsers = [
  { rank: 1, name: 'Customer Success | KTern.AI', email: 'cs@ktern.ai', bs: 145, frs: 145, cost: '$836', runtime: '4.1 min' },
  { rank: 2, name: 'John Doe', email: 'edson@kaartech.com', bs: 6, frs: 6, cost: '$550', runtime: '6.2 min' },
  { rank: 3, name: 'Gotham Abhishek Reddy', email: 'gotham@kaartech.com', bs: 1, frs: 1, cost: '$227', runtime: '5.8 min' },
  { rank: 4, name: 'Sandra A', email: 'mugesh@kaartech.com', bs: 2, frs: 2, cost: '$187', runtime: '3.9 min' },
  { rank: 5, name: 'Dhivya S', email: 'dhivya@kaartech.com', bs: 7, frs: 7, cost: '$104', runtime: '4.4 min' },
];

export const qualityDims = [
  { label: 'Technical', pct: 68, color: '#2563EB' },
  { label: 'Functional', pct: 75, color: '#059669' },
  { label: 'Business', pct: 74, color: '#D97706' },
  { label: 'Completeness', pct: 71, color: '#7C3AED' },
  { label: 'Clarity', pct: 78, color: '#0891B2' },
];

export const funnelStages = [
  { label: 'Buildspace created', count: 428, pct: '100%', drop: null, bg: '#FEE2E2', color: '#991B1B' },
  { label: 'FRS generation started', count: 385, pct: '90%', drop: '−43', bg: '#FECACA', color: '#991B1B' },
  { label: 'FRS document created', count: 312, pct: '73%', drop: '−73', bg: '#DBEAFE', color: '#1E40AF' },
  { label: 'FRS approved by team', count: 187, pct: '44%', drop: '−125', bg: '#D1FAE5', color: '#065F46' },
  { label: 'Moved to DevZone', count: 142, pct: '33%', drop: '−45', bg: '#EAF3DE', color: '#27500A' },
];

export const techStack = [
  { label: 'SAP EEC', pct: 32, color: '#0E7490' },
  { label: 'SAP S/4 HANA', pct: 28, color: '#2563EB' },
  { label: 'Angular', pct: 18, color: '#7C3AED' },
  { label: 'Node.js', pct: 12, color: '#059669' },
  { label: 'Python', pct: 10, color: '#D97706' },
];
