import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Sun,
  Battery,
  Cpu,
  Clock,
  Zap,
  TrendingUp,
  MessageCircle,
  Sparkles,
  AlertTriangle,
  Factory,
  Fuel,
} from "lucide-react";
import { money, money0, wh } from "../utils/format";
import { useSettings, whatsappLink } from "../context/SettingsContext";
import Button from "../components/Button";
import EmailGateForm from "./EmailGateForm";

export default function RecommendationModal({
  open,
  onClose,
  preview, // server response: { sizing, items, total_usd, system_type_label }
  onSubmit,
  submitting,
  onEditLoads,
}) {
  const settings = useSettings();
  const [showEmail, setShowEmail] = useState(false);

  if (!preview) return null;

  const { sizing, items, total_usd, system_type_label } = preview;
  const isIndustrial = preview.mode === "industrial";

  // Industrial line items
  const industrialCabinet = isIndustrial
    ? items.find((i) => i.category === "industrial")
    : null;
  const industrialPanel = isIndustrial
    ? items.find((i) => i.category === "panel")
    : null;
  const industrialBos = isIndustrial
    ? items.find((i) => i.category === "sundry")
    : null;

  // Residential line items
  const inverterRow = !isIndustrial
    ? items.find((i) => i.category === "inverter")
    : null;
  const batteryRows = !isIndustrial
    ? items.filter((i) => i.category === "battery")
    : [];
  const panelRow = !isIndustrial
    ? items.find((i) => i.category === "panel")
    : null;
  const sundryRows = !isIndustrial
    ? items.filter((i) => i.category === "sundry")
    : [];
  const sundrySubtotal = sundryRows.reduce((s, r) => s + r.subtotal, 0);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 pointer-events-none"
          >
            <div className={`bg-white w-full ${isIndustrial ? "sm:max-w-3xl" : "sm:max-w-2xl"} rounded-t-3xl sm:rounded-3xl shadow-card-lg overflow-hidden pointer-events-auto max-h-[95vh] flex flex-col`}>
              {/* Header */}
              <div className="bg-brand-black text-white p-5 sm:p-7 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-sun-radial opacity-30 rounded-full blur-2xl -translate-y-1/3 translate-x-1/3" />
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 transition"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-brand-orange-light mb-2">
                  {isIndustrial ? "Indicative microgrid design" : "Recommended system"}
                </div>
                <h2 className="text-display-sm font-extrabold leading-tight">
                  {sizing.custom_design_required ? (
                    <>Custom design needed</>
                  ) : isIndustrial ? (
                    <>
                      {sizing.pcs_kw} kW · {sizing.ess_kwh_total} kWh
                    </>
                  ) : (
                    <>
                      {sizing.inverter_kw}kW {system_type_label}
                    </>
                  )}
                </h2>
                <p className="text-grey-400 mt-1 text-sm">
                  {isIndustrial
                    ? "Scaled for industrial sites — site survey required."
                    : "Sized for your loads, ready to ship & install."}
                </p>
              </div>

              {/* Body — scrollable */}
              <div className="overflow-y-auto p-5 sm:p-7 space-y-6">
                {sizing.custom_design_required && (
                  <div className="rounded-xl bg-brand-orange/10 border border-brand-orange/40 p-5">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="text-brand-orange shrink-0 mt-0.5" size={20} />
                      <div>
                        <div className="font-bold text-brand-black">
                          Looks like you need a commercial system
                        </div>
                        <p className="mt-1.5 text-sm text-grey-700 leading-relaxed">
                          Your peak load goes beyond what our sizing tool covers
                          (it's tuned to residential and small-business up to 10&nbsp;kW).
                          Above that — schools, lodges, factories — we engineer
                          the design from a site visit rather than an algorithm.
                          Send us your details below and our team will reach
                          out within 24&nbsp;hours.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Components grid */}
                {!isIndustrial && !showEmail && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {inverterRow && (
                        <Component
                          icon={Cpu}
                          label="Inverter"
                          name={inverterRow.product_name}
                          qty={inverterRow.quantity}
                          price={inverterRow.subtotal}
                        />
                      )}
                      {batteryRows.length > 0 && (
                        <Component
                          icon={Battery}
                          label="Battery bank"
                          name={batteryRows
                            .map((b) => `${b.quantity}× ${b.product_name}`)
                            .join(" + ")}
                          qty={batteryRows.reduce((s, b) => s + b.quantity, 0)}
                          price={batteryRows.reduce((s, b) => s + b.subtotal, 0)}
                          hideQty
                        />
                      )}
                      {panelRow && (
                        <Component
                          icon={Sun}
                          label="Solar panels"
                          name={panelRow.product_name}
                          qty={panelRow.quantity}
                          price={panelRow.subtotal}
                        />
                      )}
                      {sundryRows.length > 0 && (
                        <Component
                          icon={Sparkles}
                          label="Cables · breakers · mounting"
                          name={`${sundryRows.length} items`}
                          price={sundrySubtotal}
                          hideQty
                        />
                      )}
                    </div>

                    {/* What it'll do for you (customer-friendly) */}
                    <div className="bg-grey-50 rounded-2xl p-5 grid grid-cols-3 gap-3 text-center">
                      <Metric
                        icon={Zap}
                        label="Daily power use"
                        value={`${sizing.daily_kwh.toFixed(1)} kWh`}
                      />
                      <Metric
                        icon={Clock}
                        label="Battery runtime"
                        value={`~${Math.round(sizing.estimated_runtime_hours)} hrs`}
                      />
                      <Metric
                        icon={TrendingUp}
                        label="Recharge from sun"
                        value={`~${Math.round(sizing.estimated_recharge_hours)} sun-hrs`}
                      />
                    </div>

                    {/* Warnings */}
                    {sizing.warnings?.length > 0 && (
                      <div className="space-y-2">
                        {sizing.warnings.map((w, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2 text-xs text-grey-600"
                          >
                            <AlertTriangle size={14} className="text-brand-orange mt-0.5 shrink-0" />
                            <span>{w}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Total */}
                    <div className="flex items-end justify-between pt-5 border-t border-grey-200">
                      <div>
                        <div className="text-xs uppercase tracking-wider text-grey-500">
                          Indicative total (incl. VAT)
                        </div>
                        <div className="text-4xl sm:text-5xl font-extrabold tabular-nums tracking-tight mt-1">
                          {money0(total_usd)}
                        </div>
                      </div>
                      <p className="text-xs text-grey-500 max-w-[12rem] text-right hidden sm:block">
                        Installation, commissioning & site survey included in final pricing.
                      </p>
                    </div>
                  </>
                )}

                {/* Industrial body */}
                {isIndustrial && !showEmail && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {industrialCabinet && (
                        <Component
                          icon={Factory}
                          label={`${sizing.cabinets_count}× Microgrid ESS Cabinet`}
                          name={industrialCabinet.product_name}
                          qty={industrialCabinet.quantity}
                          price={industrialCabinet.subtotal}
                        />
                      )}
                      {industrialPanel && (
                        <Component
                          icon={Sun}
                          label="Solar farm"
                          name={industrialPanel.product_name}
                          qty={industrialPanel.quantity}
                          price={industrialPanel.subtotal}
                        />
                      )}
                      {industrialBos && (
                        <Component
                          icon={Sparkles}
                          label="Balance of system"
                          name={industrialBos.product_name}
                          qty={industrialBos.quantity}
                          price={industrialBos.subtotal}
                          hideQty
                        />
                      )}
                      <Component
                        icon={Cpu}
                        label="PCS rating · DC array"
                        name={`${sizing.pcs_kw} kW PCS · ${sizing.array_dc_kw.toFixed(1)} kW DC`}
                        hideQty
                      />
                    </div>

                    {/* Industrial metrics */}
                    <div className="bg-grey-50 rounded-2xl p-5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                      <Metric
                        icon={Zap}
                        label="Peak demand"
                        value={`${Math.round(sizing.peak_kw || sizing.pcs_required_kw || 0)} kW`}
                      />
                      <Metric
                        icon={TrendingUp}
                        label="Annual yield"
                        value={`${(sizing.annual_yield_kwh / 1000).toFixed(0)} MWh`}
                      />
                      <Metric
                        icon={Sun}
                        label="Renewable fraction"
                        value={`${Math.round((sizing.renewable_fraction || 0) * 100)}%`}
                      />
                      <Metric
                        icon={Fuel}
                        label="Diesel offset"
                        value={`${((sizing.diesel_offset_litres_per_year || 0) / 1000).toFixed(0)}k L/yr`}
                      />
                    </div>

                    {sizing.warnings?.length > 0 && (
                      <div className="space-y-2">
                        {sizing.warnings.map((w, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2 text-xs text-grey-600"
                          >
                            <AlertTriangle
                              size={14}
                              className="text-brand-orange mt-0.5 shrink-0"
                            />
                            <span>{w}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex items-end justify-between pt-5 border-t border-grey-200">
                      <div>
                        <div className="text-xs uppercase tracking-wider text-grey-500">
                          Indicative total (ex-works, USD)
                        </div>
                        <div className="text-4xl sm:text-5xl font-extrabold tabular-nums tracking-tight mt-1">
                          {money0(total_usd)}
                        </div>
                      </div>
                      <p className="text-xs text-grey-500 max-w-[14rem] text-right hidden sm:block">
                        Engineering, civils, transformers & commissioning quoted after site survey.
                      </p>
                    </div>
                  </>
                )}

                {showEmail && (
                  <div>
                    <h3 className="text-xl font-bold mb-1">Where should we send it?</h3>
                    <p className="text-sm text-grey-600 mb-4">
                      You'll get a branded PDF emailed instantly. Our team will follow
                      up within 1 business day.
                    </p>
                    <EmailGateForm
                      onSubmit={onSubmit}
                      submitting={submitting}
                    />
                  </div>
                )}
              </div>

              {/* Footer actions */}
              {!showEmail && (
                <div className="border-t border-grey-200 p-4 sm:p-5 flex flex-col sm:flex-row gap-2 justify-between">
                  <Button
                    variant="ghost"
                    onClick={onEditLoads}
                    className="text-grey-700"
                  >
                    {isIndustrial ? "← Edit my site" : "← Edit my loads"}
                  </Button>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button
                      variant="outline"
                      href={whatsappLink(
                        settings.notification_whatsapp,
                        isIndustrial
                          ? `Hi, I used the industrial sizing tool. Indicative ${sizing.pcs_kw} kW microgrid for a ${preview.site_type_label || "industrial"} site. I'd like to discuss a site survey.`
                          : `Hi, I just used the sizing tool. My quote came to ${money0(total_usd)} for a ${sizing.inverter_kw}kW system. I'd like to discuss it.`
                      )}
                    >
                      <MessageCircle size={16} /> Chat on WhatsApp
                    </Button>
                    <Button variant="primary" onClick={() => setShowEmail(true)}>
                      Email me this quote →
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function Component({ icon: Icon, label, name, qty, price, hideQty }) {
  return (
    <div className="rounded-xl border border-grey-200 p-4 bg-white flex items-start gap-3">
      <div className="w-9 h-9 rounded-lg bg-brand-orange/10 text-brand-orange flex items-center justify-center shrink-0">
        <Icon size={18} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-xs uppercase tracking-wider text-grey-500">
          {label}
        </div>
        <div className="text-sm font-semibold truncate">{name}</div>
        <div className="mt-1 flex items-center justify-between text-xs text-grey-500">
          {!hideQty && qty != null && <span>Qty: {qty}</span>}
          <span className="font-semibold text-brand-black tabular-nums ml-auto">
            {money0(price)}
          </span>
        </div>
      </div>
    </div>
  );
}

function Metric({ icon: Icon, label, value }) {
  return (
    <div>
      <Icon size={16} className="text-brand-orange mx-auto mb-1" />
      <div className="text-xs text-grey-500 leading-tight">{label}</div>
      <div className="text-lg font-bold tabular-nums tracking-tight">{value}</div>
    </div>
  );
}
