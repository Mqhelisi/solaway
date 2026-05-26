import React, { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import toast from "react-hot-toast";
import { Admin } from "../../api/client";
import Button from "../../components/Button";
import { money } from "../../utils/format";

const EMPTY = {
  name: "",
  type: "panel",
  unit_price: 0,
  wattage: "",
  voltage: "",
  capacity_ah: "",
  description: "",
  image_url: "",
  sort_order: 0,
  is_active: true,
};

export default function AdminProducts() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);

  const load = () => Admin.products.list().then(setItems);
  useEffect(() => { load(); }, []);

  const onSave = async (data) => {
    try {
      if (data.id) {
        await Admin.products.update(data.id, data);
        toast.success("Product updated");
      } else {
        await Admin.products.create(data);
        toast.success("Product added");
      }
      setEditing(null);
      load();
    } catch (e) {
      toast.error(e.message);
    }
  };

  const onDelete = async (id) => {
    if (!window.confirm("Mark this product as inactive?")) return;
    try {
      await Admin.products.remove(id);
      toast.success("Product deactivated");
      load();
    } catch (e) {
      toast.error(e.message);
    }
  };

  return (
    <div className="p-8 lg:p-10">
      <header className="flex items-end justify-between mb-8">
        <div>
          <div className="text-xs uppercase tracking-[0.18em] text-brand-orange">Catalog</div>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight">Products</h1>
        </div>
        <Button variant="dark" onClick={() => setEditing({ ...EMPTY })}>
          <Plus size={16} /> Add product
        </Button>
      </header>

      <div className="bg-white rounded-2xl border border-grey-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-grey-50 text-grey-500 text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left px-4 py-3 font-semibold">Name</th>
              <th className="text-left px-4 py-3 font-semibold">Type</th>
              <th className="text-right px-4 py-3 font-semibold">Price</th>
              <th className="text-right px-4 py-3 font-semibold">W</th>
              <th className="text-right px-4 py-3 font-semibold">V</th>
              <th className="text-right px-4 py-3 font-semibold">Ah</th>
              <th className="text-center px-4 py-3 font-semibold">Active</th>
              <th className="px-2 py-3 w-24"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-grey-100">
            {items.map((p) => (
              <tr key={p.id} className={p.is_active ? "" : "opacity-50"}>
                <td className="px-4 py-3 font-medium">{p.name}</td>
                <td className="px-4 py-3 text-grey-600">{p.type}</td>
                <td className="px-4 py-3 text-right tabular-nums">{money(p.unit_price)}</td>
                <td className="px-4 py-3 text-right tabular-nums">{p.wattage ?? "—"}</td>
                <td className="px-4 py-3 text-right tabular-nums">{p.voltage ?? "—"}</td>
                <td className="px-4 py-3 text-right tabular-nums">{p.capacity_ah ?? "—"}</td>
                <td className="px-4 py-3 text-center">
                  <span className={p.is_active ? "text-success" : "text-grey-400"}>
                    {p.is_active ? "Yes" : "No"}
                  </span>
                </td>
                <td className="px-2 py-2 text-right">
                  <button onClick={() => setEditing(p)} className="p-1.5 text-grey-500 hover:text-brand-black">
                    <Pencil size={14} />
                  </button>
                  <button onClick={() => onDelete(p.id)} className="p-1.5 text-grey-500 hover:text-danger">
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <ProductModal
          initial={editing}
          onClose={() => setEditing(null)}
          onSave={onSave}
        />
      )}
    </div>
  );
}

function ProductModal({ initial, onClose, onSave }) {
  const [form, setForm] = useState(initial);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      unit_price: parseFloat(form.unit_price) || 0,
      wattage: form.wattage ? parseInt(form.wattage, 10) : null,
      voltage: form.voltage ? parseInt(form.voltage, 10) : null,
      capacity_ah: form.capacity_ah ? parseInt(form.capacity_ah, 10) : null,
      sort_order: parseInt(form.sort_order, 10) || 0,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-brand-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <form onSubmit={submit} className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-auto">
        <div className="flex items-center justify-between p-5 border-b border-grey-100">
          <h2 className="font-bold">{form.id ? "Edit product" : "New product"}</h2>
          <button type="button" onClick={onClose} className="p-1.5 text-grey-500 hover:text-brand-black">
            <X size={18} />
          </button>
        </div>
        <div className="p-5 grid grid-cols-2 gap-3">
          <Field className="col-span-2" label="Name">
            <input className="input" value={form.name} onChange={(e) => set("name", e.target.value)} required />
          </Field>
          <Field label="Type">
            <select className="input" value={form.type} onChange={(e) => set("type", e.target.value)}>
              <option value="panel">panel</option>
              <option value="inverter">inverter</option>
              <option value="battery">battery</option>
              <option value="appliance">appliance</option>
              <option value="sundry">sundry</option>
            </select>
          </Field>
          <Field label="Unit price (USD)">
            <input type="number" step="0.01" className="input" value={form.unit_price} onChange={(e) => set("unit_price", e.target.value)} required />
          </Field>
          <Field label="Wattage"><input type="number" className="input" value={form.wattage ?? ""} onChange={(e) => set("wattage", e.target.value)} /></Field>
          <Field label="Voltage"><input type="number" className="input" value={form.voltage ?? ""} onChange={(e) => set("voltage", e.target.value)} /></Field>
          <Field label="Capacity (Ah)"><input type="number" className="input" value={form.capacity_ah ?? ""} onChange={(e) => set("capacity_ah", e.target.value)} /></Field>
          <Field label="Sort order"><input type="number" className="input" value={form.sort_order} onChange={(e) => set("sort_order", e.target.value)} /></Field>
          <Field className="col-span-2" label="Description">
            <textarea className="input" rows={2} value={form.description ?? ""} onChange={(e) => set("description", e.target.value)} />
          </Field>
          <Field className="col-span-2" label="Image URL">
            <input className="input" value={form.image_url ?? ""} onChange={(e) => set("image_url", e.target.value)} />
          </Field>
          <Field className="col-span-2" label="">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.is_active} onChange={(e) => set("is_active", e.target.checked)} className="accent-brand-orange" />
              Active (visible in catalog)
            </label>
          </Field>
        </div>
        <div className="flex justify-end gap-2 p-5 border-t border-grey-100">
          <Button variant="ghost" type="button" onClick={onClose}>Cancel</Button>
          <Button variant="primary" type="submit">{form.id ? "Save changes" : "Create"}</Button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, className, children }) {
  return (
    <div className={className}>
      {label && <label className="label">{label}</label>}
      {children}
    </div>
  );
}
