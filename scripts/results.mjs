import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { windFluxW, turbineW, avgDailyKwh } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.speeds.map(s => ({ ...s, flux: windFluxW(s.v, data.area_m2), out: turbineW(s.v, data.area_m2, data.cp), kwh: avgDailyKwh(s.v, data.area_m2, 0.25, data.cp) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['regime,speed_ms,raw_flux_w,turbine_w,daily_kwh_25pct', ...rows.map(r => `"${r.label}",${r.v},${r.flux.toFixed(1)},${r.out.toFixed(1)},${r.kwh.toFixed(3)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Subway Wind-Turbine Free-Lunch Audit', '',
  `A 5 m/s tunnel gust over 10 m² delivers **${rows[1].out.toFixed(0)} W** peak (**${rows[1].kwh.toFixed(2)} kWh/day** at 25% duty) — while imposing extra drag on the electric train creating it.`, '',
  '## What This Calculation Cannot Say',
  '- Small harvests during train *braking* zones avoid stealing propulsion energy.', ''
].join('\n'));
console.log('Wrote subway piston wind results');
