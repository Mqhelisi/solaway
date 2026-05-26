import React, { useEffect, useState } from "react";
import { Plus, Check, Info } from "lucide-react";
import toast from "react-hot-toast";
import { Products as ProductsAPI } from "../api/client";
import SectionEyebrow from "../components/SectionEyebrow";
import Button from "../components/Button";
import { useCart } from "../context/CartContext";
import { money } from "../utils/format";
import cx from "clsx";

const TABS = [
  { id: "", label: "All" },
  { id: "inverter", label: "Inverters" },
  { id: "battery", label: "Batteries" },
  { id: "panel", label: "Panels" },
  { id: "sundry", label: "Sundries" },
  { id: "appliance", label: "Appliances" },
];

export default function Products() {
  const [type, setType] = useState("");
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { add } = useCart();
  const [justAdded, setJustAdded] = useState(null);

  useEffect(() => {
    setLoading(true);
    ProductsAPI.list(type)
      .then(setItems)
      .finally(() => setLoading(false));
  }, [type]);

  const handleAdd = (p) => {
    add(p, 1);
    setJustAdded(p.id);
    setTimeout(() => setJustAdded(null), 1500);
    toast.success(`Added ${p.name} to cart`);
  };

  return (
    <div className="bg-brand-bone min-h-screen">
      <div className="bg-brand-black text-white">
        <div className="container-wide py-16 lg:py-20">
          <SectionEyebrow theme="dark">Catalog</SectionEyebrow>
          <h1 className="mt-3 font-display text-display-lg font-extrabold tracking-tightest leading-[0.95]">
            Tier-1 components,<br />
            <span className="text-brand-orange">no nonsense.</span>
          </h1>
          <p className="mt-4 text-grey-400 max-w-xl text-lg">
            Browse what we stock. Add items to your cart for a quick quote, or use
            the sizing tool if you'd like us to spec it for you.
          </p>
        </div>
      </div>

      {/* Indicative pricing banner */}
      <div className="bg-brand-orange/10 border-b border-brand-orange/20">
        <div className="container-wide py-3 flex flex-col sm:flex-row sm:items-center gap-2 text-sm">
          <div className="flex items-center gap-2 text-brand-orange-dark font-semibold">
            <Info size={16} /> Indicative pricing
          </div>
          <span className="text-grey-700">
            Prices shown in USD. Final pricing confirmed at quote stage —
            <span className="ml-1">ZWG conversion on request.</span>
          </span>
        </div>
      </div>

      <div className="container-wide py-10">
        <div className="flex flex-wrap gap-2 mb-8">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setType(t.id)}
              className={cx("chip", type === t.id && "chip-active")}
            >
              {t.label}
            </button>
          ))}
        </div>

        {loading ? (
          <ProductGridSkeleton />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((p) => (
              <article
                key={p.id}
                className="bg-white rounded-2xl border border-grey-200 overflow-hidden hover:shadow-card-lg transition group"
              >
                {p.image_url ? (
                  <div className="aspect-[4/3] overflow-hidden bg-grey-100">
                    <img
                      src={p.image_url}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="aspect-[4/3] bg-grey-50 flex items-center justify-center text-grey-300 text-xs uppercase tracking-wider">
                    {p.type}
                  </div>
                )}
                <div className="p-5">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-brand-orange mb-1.5">
                    {p.type}
                  </div>
                  <h3 className="font-bold leading-tight">{p.name}</h3>
                  {p.description && (
                    <p className="mt-1.5 text-sm text-grey-600 line-clamp-2">
                      {p.description}
                    </p>
                  )}
                  <div className="mt-5 flex items-center justify-between">
                    <div className="text-xl font-extrabold tabular-nums">
                      {money(p.unit_price)}
                    </div>
                    <button
                      onClick={() => handleAdd(p)}
                      className={cx(
                        "btn btn-dark text-sm py-2",
                        justAdded === p.id && "bg-success hover:bg-success"
                      )}
                    >
                      {justAdded === p.id ? (
                        <>
                          <Check size={14} /> Added
                        </>
                      ) : (
                        <>
                          <Plus size={14} /> Add
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {!loading && items.length === 0 && (
          <p className="text-grey-500 text-center py-20">No products in this category.</p>
        )}
      </div>
    </div>
  );
}

function ProductGridSkeleton() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="bg-white rounded-2xl border border-grey-200 overflow-hidden">
          <div className="aspect-[4/3] bg-grey-100 animate-pulse" />
          <div className="p-5 space-y-3">
            <div className="h-3 w-16 bg-grey-100 rounded animate-pulse" />
            <div className="h-5 w-3/4 bg-grey-100 rounded animate-pulse" />
            <div className="h-4 w-full bg-grey-100 rounded animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}
