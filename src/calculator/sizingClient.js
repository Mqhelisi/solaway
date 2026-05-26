// Mirror of backend/app/services/sizing.py — for live UI preview.
// The backend remains canonical: every quote submission re-runs sizing
// server-side.

export const INVERTER_TIERS = [1, 3, 5, 10];
export const INVERTER_VOLTAGE = { 1: 12, 3: 24, 5: 48, 10: 48 };

const BATTERY_AH_OPTIONS = [200, 100];
const MAX_BATTERIES = 4;

const DEFAULTS = {
  psh: 5.5,
  dod: 0.8,
  system_eff: 0.85,
  inverter_surge: 1.25,
  panel_oversize: 1.3,
  panel_wattage: 400,
  concurrency_factors: { simultaneous: 1.0, mixed: 0.7, staggered: 0.5 },
};

function roundUpToTier(kw, tiers) {
  for (const t of tiers) if (kw <= t) return t;
  return tiers[tiers.length - 1];
}

function pickBatteryCombo(ahRequired, maxUnits = MAX_BATTERIES) {
  const combo = [];
  let totalAh = 0;
  let remaining = maxUnits;
  for (const ah of BATTERY_AH_OPTIONS) {
    if (remaining <= 0) break;
    const needed = Math.max(0, ahRequired - totalAh);
    if (needed <= 0) break;
    const n = Math.min(remaining, Math.ceil(needed / ah));
    if (n > 0) {
      combo.push({ ah, count: n });
      totalAh += ah * n;
      remaining -= n;
    }
  }
  return { combo, totalAh, capped: totalAh < ahRequired };
}

export function compute({
  loads,
  systemType = "hybrid",
  backupHours = 10,
  concurrency = "mixed",
  config = {},
}) {
  const cfg = { ...DEFAULTS, ...config };
  if (!loads || loads.length === 0) return null;

  const dailyWh = loads.reduce(
    (s, l) =>
      s + l.watts * Math.min(l.hours_per_day * (l.duty_cycle ?? 1.0), 24),
    0
  );
  if (dailyWh <= 0) return null;

  const rawPeakW = loads.reduce((s, l) => s + (l.watts || 0), 0);
  const peakW = rawPeakW * cfg.concurrency_factors[concurrency];

  const inverterRequiredW = peakW * cfg.inverter_surge;
  const inverterKwNeeded = inverterRequiredW / 1000;
  const inverterKw = roundUpToTier(inverterKwNeeded, INVERTER_TIERS);
  const customDesign = inverterKwNeeded > INVERTER_TIERS[INVERTER_TIERS.length - 1];

  const backupWhNeeded = (dailyWh * backupHours) / 24 / cfg.system_eff;
  const batteryWhRequired = backupWhNeeded / cfg.dod;
  const batteryVoltage = INVERTER_VOLTAGE[inverterKw];
  const batteryAhRequired = batteryWhRequired / batteryVoltage;
  const { combo, totalAh, capped } = pickBatteryCombo(batteryAhRequired);
  const batteryTotalWh = totalAh * batteryVoltage;

  const dailyGenNeededWh = (dailyWh * cfg.panel_oversize) / cfg.system_eff;
  const panelDailyWh = cfg.panel_wattage * cfg.psh;
  let panelCount = Math.ceil(dailyGenNeededWh / panelDailyWh);
  const maxPanels = Math.floor((inverterKw * 1000 * 1.3) / cfg.panel_wattage);
  if (panelCount > maxPanels) panelCount = maxPanels;

  const avgW = dailyWh / 24;
  const usableWh = batteryTotalWh * cfg.dod;
  const runtimeHrs = avgW > 0 ? Math.round((usableWh / avgW) * 10) / 10 : 0;
  const arrayW = panelCount * cfg.panel_wattage;
  const rechargeHrs =
    arrayW > 0
      ? Math.round(((batteryTotalWh * cfg.dod) / (arrayW * cfg.system_eff)) * 10) / 10
      : 0;

  return {
    system_type: systemType,
    backup_hours: backupHours,
    concurrency,
    daily_wh: Math.round(dailyWh),
    daily_kwh: Math.round((dailyWh / 1000) * 100) / 100,
    peak_w: Math.round(peakW),
    inverter_kw: inverterKw,
    battery_voltage: batteryVoltage,
    battery_total_wh: Math.round(batteryTotalWh),
    battery_combo: combo,
    battery_capped: capped,
    panel_count: panelCount,
    panel_wattage: cfg.panel_wattage,
    estimated_runtime_hours: runtimeHrs,
    estimated_recharge_hours: rechargeHrs,
    custom_design_required: customDesign,
  };
}
