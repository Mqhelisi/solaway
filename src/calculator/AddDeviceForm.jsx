import React, { useState } from "react";
import { Plus } from "lucide-react";
import Button from "../components/Button";

const empty = { device_name: "", watts: "", hours_per_day: "", duty_cycle: 1.0 };

export default function AddDeviceForm({ onAdd }) {
  const [row, setRow] = useState(empty);

  const submit = () => {
    if (!row.device_name.trim() || !row.watts || !row.hours_per_day) return;
    onAdd({
      device_name: row.device_name.trim(),
      watts: parseFloat(row.watts) || 0,
      hours_per_day: parseFloat(row.hours_per_day) || 0,
      duty_cycle: parseFloat(row.duty_cycle) || 1.0,
    });
    setRow(empty);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className="grid grid-cols-2 sm:grid-cols-[1fr_auto_auto_auto_auto] gap-2 p-3 bg-grey-50 rounded-xl border border-dashed border-grey-300"
    >
      <input
        className="input input-sm"
        placeholder="Device name"
        value={row.device_name}
        onChange={(e) => setRow({ ...row, device_name: e.target.value })}
      />
      <input
        type="number"
        className="input input-sm w-20 sm:w-24"
        placeholder="Watts"
        min={0}
        step={10}
        value={row.watts}
        onChange={(e) => setRow({ ...row, watts: e.target.value })}
      />
      <input
        type="number"
        className="input input-sm w-20 sm:w-24"
        placeholder="Hrs/day"
        min={0}
        max={24}
        step={0.5}
        value={row.hours_per_day}
        onChange={(e) => setRow({ ...row, hours_per_day: e.target.value })}
      />
      <input
        type="number"
        className="input input-sm w-16 sm:w-20"
        placeholder="Duty"
        min={0.1}
        max={1}
        step={0.1}
        value={row.duty_cycle}
        onChange={(e) => setRow({ ...row, duty_cycle: e.target.value })}
      />
      <Button type="submit" variant="dark" className="col-span-2 sm:col-span-1">
        <Plus size={16} /> Add
      </Button>
    </form>
  );
}
