import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import cx from "clsx";
import { Factory, Cpu, Battery, Sun, TrendingUp, Fuel } from "lucide-react";
import Button from "../components/Button";
import { computeIndustrial, PANEL_WATTAGE_OPTIONS } from "./industrialSizingClient";
import { api } from "../api/client";

export default function StageIndustrial({
  siteType,
  setSiteType,
  totalLoadKw,
  setTotalLoadKw,
  operatingHours,
  setOperatingHours,
  peakFactor,
  setPeakFactor,
  backupHours,
  setBackupHours,
  panelWattage,
  setPanelWattage,
  onSubmit,
  submitting,
}) {
  const [presets, setPresets] = useState([]);

  useEffect(() => {
    api
      .get("/api/calculator/industrial-presets")
      .then((d) => setPresets(d.presets || []))
      .catch(() => setPresets([]));
  }, []);

  // Apply a preset's starting values when picked
  const applyPreset = (p) => {
    setSiteType(p.id);
    setTotalLoadKw(p.total_load_kw);
    setOperatingHours(p.operating_hours_per_day);
    setPeakFactor(p.peak_factor);
    setBackupHours(p.backup_hours);
  };

  // Live preview — same algorithm the backend uses on submit
  const live = computeIndustrial({
    totalLoadKw: parseFloat(totalLoadKw) || 0,
    operatingHoursPerDay: operatingHours,
    peakFactor,
    backupHours,
    panelWattage,
    siteType,
  });

  const activePreset = presets.find((p) => p.id === siteType);

  return (
    <div className="grid gap-6">
      {/* Site type chips */}
      <div>
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-grey-500 mb-3">
          Pick your site type
        </div>
        <div className="flex flex-wrap gap-2">
          {presets.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p)}
              className={cx("chip", siteType === p.id && "chip-active")}
            >
              <Factory size={14} />
              {p.label}
            </button>
          ))}
        </div>
        {activePreset?.note && (
          <p className="mt-2 text-xs text-grey-500">{activePreset.note}</p>
        )}
      </div>

      {/* Inputs grid */}
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <label className="label">
            Continuous operational load
          </label>
          <div className="relative">
            <input
              type="number"
              min={1}
              max={2000}
              step={10}
              value={totalLoadKw}
              onChange={(e) => setTotalLoadKw(e.target.value)}
              className="input pr-14 text-2xl font-extrabold tracking-tight tabular-nums"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-grey-500">
              kW
            </span>
          </div>
          <p className="text-xs text-grey-500 mt-2">
            The average power your site draws while running.
          </p>
        </div>

        <div className="card p-5">
          <label className="label">
            Operating hours per day —{" "}
            <span className="tabular-nums text-brand-black font-semibold">
              {operatingHours}h
            </span>
          </label>
          <input
            type="range"
            min={4}
            max={24}
            step={1}
            value={operatingHours}
            onChange={(e) => setOperatingHours(parseInt(e.target.value, 10))}
            className="w-full accent-brand-orange"
          />
          <div className="flex justify-between text-xs text-grey-500 mt-1 tabular-nums">
            <span>4h (single shift)</span>
            <span>16h</span>
            <span>24h (continuous)</span>
          </div>
        </div>

        <div className="card p-5">
          <label className="label">
            Peak demand factor —{" "}
            <span className="tabular-nums text-brand-black font-semibold">
              ×{peakFactor.toFixed(2)}
            </span>
          </label>
          <input
            type="range"
            min={1.0}
            max={2.0}
            step={0.05}
            value={peakFactor}
            onChange={(e) => setPeakFactor(parseFloat(e.target.value))}
            className="w-full accent-brand-orange"
          />
          <div className="flex justify-between text-xs text-grey-500 mt-1">
            <span>Steady</span>
            <span>Mixed</span>
            <span>Heavy spikes</span>
          </div>
        </div>

        <div className="card p-5">
          <label className="label">
            Required backup duration —{" "}
            <span className="tabular-nums text-brand-black font-semibold">
              {backupHours}h
            </span>
          </label>
          <div className="flex flex-wrap gap-2">
            {[1, 2, 4, 8, 12, 24].map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setBackupHours(h)}
                className={cx(
                  "chip text-sm",
                  backupHours === h && "chip-active"
                )}
              >
                {h}h
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Panel preference */}
      <div className="card p-5">
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-grey-500 mb-3">
          Panel preference
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {PANEL_WATTAGE_OPTIONS.map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => setPanelWattage(w)}
              className={cx(
                "p-4 rounded-xl border-2 text-left transition",
                panelWattage === w
                  ? "border-brand-orange bg-brand-orange/5"
                  : "border-grey-200 hover:border-grey-400"
              )}
            >
              <div className="text-xl font-bold tabular-nums">{w} W</div>
              <div className="text-xs text-grey-500 mt-0.5">
                {w === 500
                  ? "Mono PERC bifacial — cost-effective workhorse"
                  : "N-type TOPCon bifacial — highest yield per rack"}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Live preview */}
      {live && live.pcs_kw > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-brand-black text-white rounded-2xl p-6 relative overflow-hidden"
        >
          <div className="absolute -top-12 -right-12 w-56 h-56 bg-sun-radial rounded-full blur-2xl opacity-30 pointer-events-none" />
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange-light mb-3">
            Live preview
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 relative">
            <PreviewStat icon={Cpu} label="PCS" value={`${live.pcs_kw} kW`} />
            <PreviewStat
              icon={Battery}
              label="ESS storage"
              value={`${live.ess_kwh_total.toLocaleString()} kWh`}
              hint={
                live.cabinet_count > 1
                  ? `${live.cabinet_count} cabinets`
                  : "1 cabinet"
              }
            />
            <PreviewStat
              icon={Sun}
              label="Solar farm"
              value={`${live.array_dc_kw.toLocaleString()} kW`}
              hint={`${live.panel_count.toLocaleString()} × ${live.panel_wattage}W`}
            />
            <PreviewStat
              icon={TrendingUp}
              label="Renewable"
              value={`${Math.round(live.renewable_fraction * 100)}%`}
              hint={`${(live.annual_yield_kwh / 1000).toFixed(0)} MWh/yr`}
            />
          </div>
          {live.diesel_offset_litres_per_year > 0 && (
            <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-2 text-sm text-grey-300">
              <Fuel size={14} className="text-brand-orange-light" />
              Displaces ~
              <span className="font-bold text-white tabular-nums">
                {live.diesel_offset_litres_per_year.toLocaleString()} L
              </span>{" "}
              of diesel per year.
            </div>
          )}
          {live.warnings.length > 0 && (
            <div className="mt-3 space-y-1.5">
              {live.warnings.map((w, i) => (
                <div
                  key={i}
                  className="text-xs text-brand-orange-light leading-relaxed"
                >
                  · {w}
                </div>
              ))}
            </div>
          )}
        </motion.div>
      )}

      {/* Submit */}
      <div className="flex flex-col-reverse sm:flex-row sm:justify-between sm:items-center gap-3 pt-2">
        <p className="text-xs text-grey-500 max-w-md">
          Indicative pricing only. Industrial designs always include a site
          survey, custom engineering and commissioning.
        </p>
        <Button
          onClick={onSubmit}
          variant="primary"
          size="lg"
          loading={submitting}
          disabled={!totalLoadKw || parseFloat(totalLoadKw) <= 0}
        >
          See my indicative system →
        </Button>
      </div>
    </div>
  );
}

function PreviewStat({ icon: Icon, label, value, hint }) {
  return (
    <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10">
      <Icon size={14} className="text-brand-orange-light mb-2" />
      <div className="text-[10px] uppercase tracking-[0.18em] text-grey-400">
        {label}
      </div>
      <div className="text-xl font-bold tabular-nums tracking-tight">
        {value}
      </div>
      {hint && (
        <div className="text-[11px] text-grey-400 mt-0.5">{hint}</div>
      )}
    </div>
  );
}
