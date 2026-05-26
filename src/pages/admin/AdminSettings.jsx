import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Admin } from "../../api/client";
import Button from "../../components/Button";

export default function AdminSettings() {
  const [s, setS] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => { Admin.settings.get().then(setS); }, []);

  const set = (k, v) => setS((prev) => ({ ...prev, [k]: v }));

  const onSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await Admin.settings.update(s);
      toast.success("Settings saved");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (!s) return <div className="p-10 text-grey-500">Loading…</div>;

  return (
    <div className="p-8 lg:p-10 max-w-2xl">
      <header className="mb-8">
        <div className="text-xs uppercase tracking-[0.18em] text-brand-orange">Configuration</div>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight">Settings</h1>
      </header>

      <form onSubmit={onSave} className="bg-white rounded-2xl border border-grey-200 p-7 grid gap-5">
        <Section title="Notifications">
          <Field label="Sales email"><input className="input" value={s.notification_email} onChange={(e) => set("notification_email", e.target.value)} /></Field>
          <Field label="WhatsApp number"><input className="input" value={s.notification_whatsapp} onChange={(e) => set("notification_whatsapp", e.target.value)} /></Field>
        </Section>

        <Section title="Quotes">
          <Field label="Quote validity (days)"><input type="number" className="input" value={s.quote_validity_days} onChange={(e) => set("quote_validity_days", parseInt(e.target.value, 10) || 7)} /></Field>
          <Field label="Terms & conditions">
            <textarea className="input" rows={4} value={s.terms_and_conditions || ""} onChange={(e) => set("terms_and_conditions", e.target.value)} />
          </Field>
        </Section>

        <Section title="Sizing constants">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Peak sun hours (PSH)"><input type="number" step="0.1" className="input" value={s.calc_psh} onChange={(e) => set("calc_psh", parseFloat(e.target.value) || 0)} /></Field>
            <Field label="Depth of discharge"><input type="number" step="0.01" className="input" value={s.calc_dod} onChange={(e) => set("calc_dod", parseFloat(e.target.value) || 0)} /></Field>
            <Field label="System efficiency"><input type="number" step="0.01" className="input" value={s.calc_system_eff} onChange={(e) => set("calc_system_eff", parseFloat(e.target.value) || 0)} /></Field>
            <Field label="Inverter surge"><input type="number" step="0.01" className="input" value={s.calc_inverter_surge} onChange={(e) => set("calc_inverter_surge", parseFloat(e.target.value) || 0)} /></Field>
            <Field label="Panel oversize"><input type="number" step="0.01" className="input" value={s.calc_panel_oversize} onChange={(e) => set("calc_panel_oversize", parseFloat(e.target.value) || 0)} /></Field>
          </div>
        </Section>

        <Button type="submit" variant="dark" loading={saving} className="self-start">
          Save changes
        </Button>
      </form>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-[0.18em] text-grey-500 mb-3">{title}</div>
      <div className="grid gap-3">{children}</div>
    </div>
  );
}
function Field({ label, children }) {
  return (
    <div>
      <label className="label">{label}</label>
      {children}
    </div>
  );
}
