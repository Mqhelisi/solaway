import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, RefreshCw, Sparkles } from "lucide-react";
import cx from "clsx";
import LoadTable from "./LoadTable";
import AddDeviceForm from "./AddDeviceForm";
import Button from "../components/Button";
import { wh } from "../utils/format";
import { compute } from "./sizingClient";
import { Calculator as CalcAPI } from "../api/client";

export default function StagePresets({
  systemType,
  loads,
  setLoads,
  backupHours,
  setBackupHours,
  concurrency,
  setConcurrency,
  onSubmit,
  submitting,
}) {
  const [presets, setPresets] = useState([]);
  const [activePreset, setActivePreset] = useState("Essentials");
  const [advancedOpen, setAdvancedOpen] = useState(false);

  useEffect(() => {
    CalcAPI.presets().then(setPresets).catch(() => setPresets([]));
  }, []);

  const applyPreset = (preset) => {
    setActivePreset(preset.name);
    setLoads(
      preset.items.map((it) => ({
        device_name: it.device_name,
        watts: it.watts,
        hours_per_day: it.hours_per_day,
        duty_cycle: it.duty_cycle ?? 1.0,
      }))
    );
  };

  // Auto-apply Essentials on first render
  useEffect(() => {
    if (loads.length === 0 && presets.length > 0) {
      const essentials = presets.find((p) => p.name === "Essentials") || presets[0];
      applyPreset(essentials);
    }
  }, [presets]); // eslint-disable-line

  // Live preview (client-side only — for the running summary; modal calls server)
  const live = compute({
    loads,
    systemType,
    backupHours,
    concurrency,
  });

  return (
    <div className="grid gap-6">
      {/* Presets */}
      <div>
        <div className="text-xs font-bold uppercase tracking-[0.18em] text-grey-500 mb-3">
          Pick a starting point
        </div>
        <div className="flex flex-wrap gap-2">
          {presets.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p)}
              className={cx(
                "chip",
                activePreset === p.name && "chip-active"
              )}
            >
              <Sparkles size={14} />
              {p.name}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setActivePreset("Custom");
              setLoads([]);
            }}
            className={cx(
              "chip",
              activePreset === "Custom" && "chip-active"
            )}
          >
            <RefreshCw size={14} /> Custom
          </button>
        </div>
      </div>

      {/* Load table */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-grey-500">
            Your devices
          </div>
          {live && (
            <div className="text-sm text-grey-600 tabular-nums">
              <span className="font-bold text-brand-black">{wh(live.daily_wh)}</span>
              <span className="text-grey-500"> / day · </span>
              <span className="font-bold text-brand-black">{live.peak_w} W</span>
              <span className="text-grey-500"> peak</span>
            </div>
          )}
        </div>
        <LoadTable
          loads={loads}
          onChange={(idx, next) =>
            setLoads((prev) => prev.map((l, i) => (i === idx ? next : l)))
          }
          onRemove={(idx) => setLoads((prev) => prev.filter((_, i) => i !== idx))}
        />
        <div className="mt-3">
          <AddDeviceForm onAdd={(l) => setLoads((prev) => [...prev, l])} />
        </div>
      </div>

      {/* Advanced */}
      <div className="border-t border-grey-200 pt-5">
        <button
          type="button"
          onClick={() => setAdvancedOpen((o) => !o)}
          className="flex items-center gap-2 text-sm font-semibold text-grey-700 hover:text-brand-black"
        >
          Advanced settings
          <ChevronDown
            size={16}
            className={cx("transition", advancedOpen && "rotate-180")}
          />
        </button>
        {advancedOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="grid sm:grid-cols-2 gap-6 mt-5"
          >
            <div>
              <label className="label">
                Backup duration —{" "}
                <span className="text-brand-black tabular-nums">
                  {backupHours}h
                </span>
              </label>
              <input
                type="range"
                min={2}
                max={24}
                step={1}
                value={backupHours}
                onChange={(e) => setBackupHours(parseInt(e.target.value, 10))}
                className="w-full accent-brand-orange"
              />
              <div className="flex justify-between text-xs text-grey-500 mt-1 tabular-nums">
                <span>2h</span><span>10h</span><span>24h</span>
              </div>
            </div>
            <div>
              <label className="label">When are devices on?</label>
              <div className="flex flex-col gap-2">
                {[
                  ["simultaneous", "All on at once", "Worst-case sizing"],
                  ["mixed", "Mostly mixed", "Realistic typical use"],
                  ["staggered", "Rarely overlap", "Smallest, lightest system"],
                ].map(([id, title, sub]) => (
                  <label
                    key={id}
                    className={cx(
                      "flex items-start gap-3 p-3 rounded-xl border cursor-pointer",
                      concurrency === id
                        ? "border-brand-orange bg-brand-orange/5"
                        : "border-grey-200 hover:border-grey-400"
                    )}
                  >
                    <input
                      type="radio"
                      name="concurrency"
                      value={id}
                      checked={concurrency === id}
                      onChange={() => setConcurrency(id)}
                      className="mt-0.5 accent-brand-orange"
                    />
                    <span>
                      <div className="text-sm font-semibold">{title}</div>
                      <div className="text-xs text-grey-500">{sub}</div>
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Submit */}
      <div className="flex flex-col-reverse sm:flex-row sm:justify-between sm:items-center gap-3 pt-4 border-t border-grey-200">
        <p className="text-xs text-grey-500 max-w-md">
          Indicative numbers only. A real site survey is included with every install.
        </p>
        <Button
          onClick={onSubmit}
          variant="primary"
          size="lg"
          loading={submitting}
          disabled={loads.length === 0}
        >
          See my recommended system →
        </Button>
      </div>
    </div>
  );
}
