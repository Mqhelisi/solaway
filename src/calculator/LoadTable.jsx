import React from "react";
import { Trash2 } from "lucide-react";
import cx from "clsx";

export default function LoadTable({ loads, onChange, onRemove }) {
  if (loads.length === 0) {
    return (
      <div className="p-6 text-center text-grey-500 text-sm border border-dashed border-grey-300 rounded-xl">
        No devices yet. Add one below or pick a preset above.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-grey-200">
      <table className="w-full text-sm">
        <thead className="bg-grey-50 text-grey-500 text-xs uppercase tracking-wider">
          <tr>
            <th className="text-left px-4 py-2.5 font-semibold">Device</th>
            <th className="text-right px-3 py-2.5 font-semibold w-24">Watts</th>
            <th className="text-right px-3 py-2.5 font-semibold w-24">Hrs/day</th>
            <th className="text-right px-3 py-2.5 font-semibold w-24" title="What share of the hours is the device actually drawing power (e.g. fridge compressor ~40%)">
              Duty
            </th>
            <th className="px-2 py-2.5 w-10"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-grey-200 bg-white">
          {loads.map((l, idx) => (
            <tr key={idx}>
              <td className="px-3 py-1.5">
                <input
                  value={l.device_name}
                  onChange={(e) =>
                    onChange(idx, { ...l, device_name: e.target.value })
                  }
                  className={cx("input input-sm border-transparent bg-transparent hover:border-grey-300 focus:bg-white")}
                  placeholder="Device name"
                />
              </td>
              <td className="px-3 py-1.5 text-right">
                <NumInput
                  value={l.watts}
                  onChange={(v) => onChange(idx, { ...l, watts: v })}
                  step={10}
                  min={0}
                  align="right"
                />
              </td>
              <td className="px-3 py-1.5 text-right">
                <NumInput
                  value={l.hours_per_day}
                  onChange={(v) => onChange(idx, { ...l, hours_per_day: v })}
                  step={0.5}
                  min={0}
                  max={24}
                  align="right"
                />
              </td>
              <td className="px-3 py-1.5 text-right">
                <NumInput
                  value={l.duty_cycle}
                  onChange={(v) => onChange(idx, { ...l, duty_cycle: v })}
                  step={0.1}
                  min={0.1}
                  max={1.0}
                  align="right"
                />
              </td>
              <td className="px-2 py-1.5 text-center">
                <button
                  onClick={() => onRemove(idx)}
                  className="p-1.5 text-grey-400 hover:text-danger transition"
                  aria-label="Remove"
                >
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function NumInput({ value, onChange, align = "left", step = 1, min = 0, max }) {
  return (
    <input
      type="number"
      value={value}
      step={step}
      min={min}
      max={max}
      onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
      className={cx(
        "input input-sm border-transparent bg-transparent hover:border-grey-300 focus:bg-white",
        align === "right" && "text-right"
      )}
    />
  );
}
