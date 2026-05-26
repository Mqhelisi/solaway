// Mirror of backend/app/services/industrial_sizing.py for live UI preview.
// The backend remains canonical on submit.

export const INDUSTRIAL_TIERS = [30, 50, 100, 200, 500];
export const ESS_CAPACITY_KWH = { 30: 60, 50: 100, 100: 215, 200: 430, 500: 1075 };
export const MAX_CABINETS = 4;
export const PANEL_WATTAGE_OPTIONS = [500, 600];
const DIESEL_LITRES_PER_KWH = 0.27;

const DEFAULTS = {
  psh: 5.5,
  dod: 0.80,
  system_eff: 0.85,
  panel_oversize: 1.3,
};

function roundUpToTier(kw) {
  for (const t of INDUSTRIAL_TIERS) if (kw <= t) return t;
  return INDUSTRIAL_TIERS[INDUSTRIAL_TIERS.length - 1];
}

export function computeIndustrial({
  totalLoadKw,
  operatingHoursPerDay = 24,
  peakFactor = 1.3,
  backupHours = 4,
  panelWattage = 600,
  siteType = "other",
  config = {},
}) {
  if (!totalLoadKw || totalLoadKw <= 0) return null;
  const cfg = { ...DEFAULTS, ...config };
  const warnings = [];

  // PCS sizing
  const pcsRequired = totalLoadKw * peakFactor;
  const pcsKw = roundUpToTier(pcsRequired);
  const customDesignRequired = pcsRequired > INDUSTRIAL_TIERS[INDUSTRIAL_TIERS.length - 1];
  if (customDesignRequired) {
    warnings.push(
      `Your continuous load needs more than ${INDUSTRIAL_TIERS[INDUSTRIAL_TIERS.length - 1]} kW of power conversion — our engineering team will design a multi-cabinet system tailored to your site.`
    );
  }

  // ESS sizing
  const essRequired = (totalLoadKw * backupHours / cfg.system_eff) / cfg.dod;
  const cabinetKwh = ESS_CAPACITY_KWH[pcsKw];
  let cabinetCount = essRequired > 0 ? Math.max(1, Math.ceil(essRequired / cabinetKwh)) : 1;
  if (cabinetCount > MAX_CABINETS) {
    cabinetCount = MAX_CABINETS;
    warnings.push(
      "For longer backup duration we'll spec a containerised multi-cabinet ESS — get in touch and we'll quote it custom."
    );
  }
  const essTotalKwh = cabinetCount * cabinetKwh;

  // Solar farm sizing
  const annualLoadKwh = totalLoadKw * operatingHoursPerDay * 365;
  const dailyLoadKwh = totalLoadKw * operatingHoursPerDay;
  const dailyGenNeededKwh = (dailyLoadKwh * cfg.panel_oversize) / cfg.system_eff;
  const dailyYieldPerPanelKwh = (panelWattage * cfg.psh) / 1000;
  let panelCount = dailyYieldPerPanelKwh > 0 ? Math.ceil(dailyGenNeededKwh / dailyYieldPerPanelKwh) : 0;

  const maxPanelsForPcs = Math.floor((pcsKw * 1000 * 1.3) / panelWattage);
  if (panelCount > maxPanelsForPcs) {
    panelCount = maxPanelsForPcs;
    warnings.push(
      "Solar array capped by PCS DC-input rating. To raise daytime offset, we'd recommend stepping up to the next PCS tier or adding a second cabinet."
    );
  }

  const arrayDcKw = (panelCount * panelWattage) / 1000;
  const dailyYieldKwh = arrayDcKw * cfg.psh * cfg.system_eff;
  const annualYieldKwh = dailyYieldKwh * 365;
  const renewableFraction = annualLoadKwh > 0 ? Math.min(1.0, annualYieldKwh / annualLoadKwh) : 0;
  const dieselOffsetL = Math.round(annualYieldKwh * DIESEL_LITRES_PER_KWH);

  return {
    site_type: siteType,
    total_load_kw: totalLoadKw,
    operating_hours_per_day: operatingHoursPerDay,
    peak_factor: peakFactor,
    backup_hours: backupHours,
    panel_wattage: panelWattage,
    pcs_kw: pcsKw,
    pcs_required_kw: Math.round(pcsRequired * 10) / 10,
    cabinet_count: cabinetCount,
    cabinet_kwh_each: cabinetKwh,
    ess_kwh_total: essTotalKwh,
    ess_kwh_required: Math.round(essRequired * 10) / 10,
    panel_count: panelCount,
    array_dc_kw: Math.round(arrayDcKw * 10) / 10,
    daily_yield_kwh: Math.round(dailyYieldKwh * 10) / 10,
    annual_yield_kwh: Math.round(annualYieldKwh),
    annual_load_kwh: Math.round(annualLoadKwh),
    renewable_fraction: Math.round(renewableFraction * 1000) / 1000,
    diesel_offset_litres_per_year: dieselOffsetL,
    warnings,
    custom_design_required: customDesignRequired,
  };
}
