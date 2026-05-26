import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CheckCircle2, Download, ArrowRight, MessageCircle } from "lucide-react";
import { Quotes } from "../api/client";
import { useSettings, whatsappLink } from "../context/SettingsContext";
import { money, date as fmtDate, wh } from "../utils/format";
import Button from "../components/Button";
import SectionEyebrow from "../components/SectionEyebrow";

export default function QuoteView() {
  const { number } = useParams();
  const [quote, setQuote] = useState(null);
  const [error, setError] = useState(null);
  const settings = useSettings();

  useEffect(() => {
    Quotes.get(number)
      .then(setQuote)
      .catch((e) => setError(e.message));
  }, [number]);

  if (error) {
    return (
      <div className="container-wide py-20 text-center">
        <h1 className="text-display-md font-extrabold tracking-tightest">Quote not found</h1>
        <p className="mt-3 text-grey-600">{error}</p>
        <Button to="/" className="mt-6">Back home</Button>
      </div>
    );
  }
  if (!quote) {
    return (
      <div className="container-wide py-20 text-center text-grey-500">Loading…</div>
    );
  }

  return (
    <div className="bg-brand-bone min-h-screen">
      <div className="container-wide py-12 lg:py-16">
        {/* Hero confirmation */}
        <div className="text-center max-w-2xl mx-auto">
          <CheckCircle2 size={48} className="mx-auto text-success" />
          <SectionEyebrow className="mt-5 justify-center">
            Quote {quote.quote_number}
          </SectionEyebrow>
          <h1 className="mt-3 text-display-md font-extrabold tracking-tightest">
            Your quote is on its way.
          </h1>
          <p className="mt-3 text-grey-600 text-lg">
            We've emailed the PDF to <strong>{quote.customer.email}</strong>. The
            team will follow up within 1 business day.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
            <Button href={Quotes.pdfUrl(quote.quote_number)} variant="dark">
              <Download size={16} /> Download PDF
            </Button>
            <Button
              variant="primary"
              href={whatsappLink(
                settings.notification_whatsapp,
                `Hi, I just received quote ${quote.quote_number}. I'd like to chat about it.`
              )}
            >
              <MessageCircle size={16} /> Chat on WhatsApp
            </Button>
          </div>
        </div>

        {/* Summary card */}
        <div className="max-w-3xl mx-auto mt-12 bg-white rounded-2xl border border-grey-200 p-7 lg:p-9">
          <div className="flex flex-wrap items-end justify-between gap-3 pb-5 border-b border-grey-100">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-grey-500">Total</div>
              <div className="text-4xl font-extrabold tabular-nums tracking-tight">
                {money(quote.total_usd)}
              </div>
            </div>
            <div className="text-right text-sm text-grey-500">
              <div>{quote.system_type_label}</div>
              <div>Valid until {fmtDate(quote.valid_until)}</div>
            </div>
          </div>

          {quote.sizing && (
            <div className="grid grid-cols-3 gap-3 py-6 border-b border-grey-100 text-center">
              <Metric label="Daily use" value={`${quote.sizing.daily_kwh.toFixed(1)} kWh`} />
              <Metric label="Inverter" value={`${quote.sizing.inverter_kw} kW`} />
              <Metric label="Panels" value={`${quote.sizing.panel_count}`} />
            </div>
          )}

          <h3 className="text-sm font-bold mt-6 mb-3">What's in your quote</h3>
          <div className="divide-y divide-grey-100 -mt-2">
            {quote.items.map((i, idx) => (
              <div key={idx} className="flex items-center justify-between py-3">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{i.product_name}</div>
                  <div className="text-xs text-grey-500">
                    {i.quantity} × {money(i.unit_price)}
                  </div>
                </div>
                <div className="text-sm font-semibold tabular-nums">{money(i.subtotal)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-10">
          <Link
            to="/"
            className="text-sm text-grey-500 hover:text-brand-black inline-flex items-center gap-1.5"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.18em] text-grey-500">{label}</div>
      <div className="text-xl font-bold tabular-nums mt-0.5">{value}</div>
    </div>
  );
}
