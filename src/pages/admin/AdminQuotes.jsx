import React, { useEffect, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import toast from "react-hot-toast";
import { Admin, Quotes } from "../../api/client";
import { money, datetime } from "../../utils/format";
import cx from "clsx";

const STATUSES = ["pending", "contacted", "won", "lost"];
const STATUS_COLOR = {
  pending: "bg-grey-200 text-grey-700",
  contacted: "bg-brand-orange/20 text-brand-orange-dark",
  won: "bg-success/15 text-success",
  lost: "bg-danger/15 text-danger",
};

export default function AdminQuotes() {
  const [filters, setFilters] = useState({ status: "", source: "" });
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(null);
  const [detail, setDetail] = useState(null);

  const load = () => Admin.quotes.list(filters).then(setItems);
  useEffect(() => { load(); }, [filters]);

  useEffect(() => {
    if (open) {
      Admin.quotes.get(open.id).then(setDetail);
    } else {
      setDetail(null);
    }
  }, [open]);

  const setStatus = async (q, newStatus) => {
    try {
      await Admin.quotes.setStatus(q.id, newStatus);
      toast.success(`Marked ${newStatus}`);
      load();
      if (open?.id === q.id) setOpen({ ...open, status: newStatus });
    } catch (e) {
      toast.error(e.message);
    }
  };

  return (
    <div className="p-8 lg:p-10">
      <header className="mb-8 flex items-end justify-between flex-wrap gap-4">
        <div>
          <div className="text-xs uppercase tracking-[0.18em] text-brand-orange">Pipeline</div>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight">Quotes</h1>
        </div>
        <div className="flex gap-2">
          <select className="input input-sm" value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
            <option value="">All statuses</option>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <select className="input input-sm" value={filters.source} onChange={(e) => setFilters({ ...filters, source: e.target.value })}>
            <option value="">All sources</option>
            <option value="calculator">Calculator</option>
            <option value="ordering">Ordering</option>
          </select>
        </div>
      </header>

      <div className="bg-white rounded-2xl border border-grey-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-grey-50 text-grey-500 text-xs uppercase tracking-wider">
            <tr>
              <th className="text-left px-4 py-3 font-semibold">Quote #</th>
              <th className="text-left px-4 py-3 font-semibold">Customer</th>
              <th className="text-left px-4 py-3 font-semibold">Source</th>
              <th className="text-right px-4 py-3 font-semibold">Total</th>
              <th className="px-4 py-3 font-semibold text-center">Status</th>
              <th className="text-left px-4 py-3 font-semibold">Created</th>
              <th className="px-2 py-3 w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-grey-100">
            {items.map((q) => (
              <tr key={q.id} className="hover:bg-grey-50 cursor-pointer" onClick={() => setOpen(q)}>
                <td className="px-4 py-3 font-semibold tabular-nums">{q.quote_number}</td>
                <td className="px-4 py-3">
                  <div className="font-medium">{q.customer.name || "—"}</div>
                  <div className="text-xs text-grey-500">{q.customer.email}</div>
                </td>
                <td className="px-4 py-3 text-grey-600">{q.source}</td>
                <td className="px-4 py-3 text-right tabular-nums font-semibold">{money(q.total_usd)}</td>
                <td className="px-4 py-3 text-center">
                  <span className={cx("text-xs font-semibold px-2 py-1 rounded-full", STATUS_COLOR[q.status])}>{q.status}</span>
                </td>
                <td className="px-4 py-3 text-grey-600 text-xs">{datetime(q.created_at)}</td>
                <td className="px-2 py-3 text-right">
                  <ExternalLink size={14} className="text-grey-400" />
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan={7} className="px-4 py-12 text-center text-grey-500">No quotes match these filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {open && detail && (
        <Drawer onClose={() => setOpen(null)}>
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] text-brand-orange">{detail.source}</div>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight">{detail.quote_number}</h2>
              <div className="text-sm text-grey-500 mt-1">{detail.customer.name} · {detail.customer.email}</div>
              {detail.customer.phone && <div className="text-sm text-grey-500">{detail.customer.phone}</div>}
            </div>
            <button onClick={() => setOpen(null)} className="p-2 text-grey-500 hover:text-brand-black"><X size={18} /></button>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6">
            <Stat label="Total" value={money(detail.total_usd)} />
            <Stat label="System" value={detail.system_type_label} />
          </div>

          {detail.sizing && (
            <div className="grid grid-cols-3 gap-2 mb-6 text-center">
              <Stat compact label="Daily Wh" value={(detail.sizing.daily_wh / 1000).toFixed(1) + " kWh"} />
              <Stat compact label="Inverter" value={detail.sizing.inverter_kw + " kW"} />
              <Stat compact label="Panels" value={detail.sizing.panel_count} />
            </div>
          )}

          <h3 className="font-bold text-sm mb-2">Line items</h3>
          <div className="border border-grey-200 rounded-xl overflow-hidden mb-6">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-grey-100">
                {detail.items.map((it, i) => (
                  <tr key={i}>
                    <td className="px-3 py-2">{it.product_name}</td>
                    <td className="px-3 py-2 text-right text-grey-500">×{it.quantity}</td>
                    <td className="px-3 py-2 text-right font-semibold tabular-nums">{money(it.subtotal)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="font-bold text-sm mb-2">Update status</h3>
          <div className="flex flex-wrap gap-2 mb-6">
            {STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => setStatus(detail, s)}
                className={cx(
                  "chip",
                  detail.status === s ? "chip-active" : ""
                )}
              >
                {s}
              </button>
            ))}
          </div>

          <a
            href={Quotes.pdfUrl(detail.quote_number)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline w-full justify-center"
          >
            Open PDF →
          </a>
        </Drawer>
      )}
    </div>
  );
}

function Drawer({ children, onClose }) {
  return (
    <>
      <div className="fixed inset-0 bg-brand-black/40 z-40" onClick={onClose} />
      <aside className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-white border-l border-grey-200 overflow-y-auto p-8">
        {children}
      </aside>
    </>
  );
}

function Stat({ label, value, compact }) {
  return (
    <div className={cx("bg-grey-50 rounded-xl", compact ? "p-3" : "p-4")}>
      <div className="text-[10px] uppercase tracking-[0.18em] text-grey-500">{label}</div>
      <div className={cx("font-bold tabular-nums tracking-tight mt-0.5", compact ? "text-base" : "text-2xl")}>{value}</div>
    </div>
  );
}
