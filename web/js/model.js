export function windFluxW(vMs, areaM2 = 10, rho = 1.2) {
  return 0.5 * rho * Math.max(0.1, areaM2) * Math.pow(Math.max(0, vMs), 3);
}
export function turbineW(vMs, areaM2 = 10, cp = 0.35, rho = 1.2) {
  return windFluxW(vMs, areaM2, rho) * Math.min(16 / 27, Math.max(0, cp));
}
export function avgDailyKwh(vMs, areaM2 = 10, dutyFrac = 0.25, cp = 0.35) {
  return (turbineW(vMs, areaM2, cp) * 24 * Math.max(0, Math.min(1, dutyFrac))) / 1000;
}
