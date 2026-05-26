import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Minus, Plus, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext";
import { Quotes } from "../api/client";
import { money } from "../utils/format";
import Button from "../components/Button";
import SectionEyebrow from "../components/SectionEyebrow";

const schema = z.object({
  name: z.string().min(2, "Please tell us your name."),
  email: z.string().email("That email doesn't look right."),
  phone: z.string().min(8, "Phone number too short.").max(20),
});

export default function Order() {
  const navigate = useNavigate();
  const { items, setQty, remove, subtotal, clear } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      const res = await Quotes.create({
        source: "ordering",
        customer: data,
        items: items.map((i) => ({
          product_id: i.product_id,
          quantity: i.quantity,
        })),
      });
      toast.success("Quote on its way to your inbox.");
      clear();
      navigate(`/quote/${res.quote.quote_number}`);
    } catch (e) {
      toast.error(e.message || "Couldn't create your quote. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="bg-brand-bone min-h-screen">
        <div className="container-wide py-20 lg:py-28 text-center">
          <div className="w-16 h-16 rounded-full bg-brand-orange/10 text-brand-orange mx-auto flex items-center justify-center">
            <ShoppingBag size={28} />
          </div>
          <h1 className="mt-6 font-display text-display-md font-extrabold tracking-tightest">
            Your cart is quiet.
          </h1>
          <p className="mt-3 text-grey-600 max-w-md mx-auto">
            Browse products to add items, or let our sizing tool spec the full system for you.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Button to="/products" variant="dark">
              Browse products
            </Button>
            <Button to="/sizing" variant="primary">
              Use the sizing tool <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-brand-bone min-h-screen">
      <div className="container-wide py-12 lg:py-16">
        <SectionEyebrow>Cart</SectionEyebrow>
        <h1 className="mt-3 font-display text-display-md font-extrabold tracking-tightest leading-[1.02]">
          Your order.
        </h1>

        {/* Delivery note — Sol-A-Way delivers in and around Bulawayo */}
        <div className="mt-6 inline-flex items-start gap-3 rounded-2xl bg-brand-orange/10 border border-brand-orange/20 px-4 py-3 text-sm text-grey-800">
          <span className="w-7 h-7 rounded-full bg-brand-orange text-white flex items-center justify-center shrink-0 text-xs font-bold">
            🚚
          </span>
          <span>
            <strong className="text-brand-orange-dark">Delivery included</strong> in
            and around Bulawayo. Outside the city? Mention it in your notes —
            we'll quote delivery separately.
          </span>
        </div>

        <div className="mt-10 grid lg:grid-cols-[1.6fr_1fr] gap-8">
          {/* Cart items */}
          <div className="space-y-3">
            {items.map((i) => (
              <div
                key={i.product_id}
                className="bg-white rounded-2xl border border-grey-200 p-4 flex gap-4 items-center"
              >
                {i.image_url ? (
                  <img
                    src={i.image_url}
                    alt=""
                    className="w-20 h-20 rounded-xl object-cover bg-grey-100 shrink-0"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-xl bg-grey-100 shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="text-[10px] uppercase tracking-[0.18em] text-brand-orange">
                    {i.type}
                  </div>
                  <h3 className="font-semibold leading-tight truncate">{i.name}</h3>
                  <div className="text-sm text-grey-500 tabular-nums">
                    {money(i.unit_price)} ea
                  </div>
                </div>
                <div className="flex items-center gap-1 border border-grey-300 rounded-full px-1.5">
                  <button
                    className="p-1.5 hover:text-brand-orange transition"
                    onClick={() => setQty(i.product_id, i.quantity - 1)}
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-6 text-center text-sm font-semibold tabular-nums">
                    {i.quantity}
                  </span>
                  <button
                    className="p-1.5 hover:text-brand-orange transition"
                    onClick={() => setQty(i.product_id, i.quantity + 1)}
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <div className="text-right w-24 shrink-0">
                  <div className="font-semibold tabular-nums">
                    {money(Number(i.unit_price) * i.quantity)}
                  </div>
                </div>
                <button
                  onClick={() => remove(i.product_id)}
                  className="p-2 text-grey-400 hover:text-danger transition"
                  aria-label={`Remove ${i.name}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>

          {/* Customer details + summary */}
          <div className="bg-white rounded-2xl border border-grey-200 p-7 self-start sticky top-24">
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-brand-orange mb-2">
              Order summary
            </div>
            <div className="flex justify-between items-baseline mb-6">
              <span className="text-grey-600">Subtotal (incl. VAT)</span>
              <span className="text-2xl font-extrabold tabular-nums">{money(subtotal)}</span>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="grid gap-3">
              <div>
                <label className="label">Your name</label>
                <input className="input" {...register("name")} />
                {errors.name && (
                  <p className="text-xs text-danger mt-1">{errors.name.message}</p>
                )}
              </div>
              <div>
                <label className="label">Email</label>
                <input className="input" type="email" {...register("email")} />
                {errors.email && (
                  <p className="text-xs text-danger mt-1">{errors.email.message}</p>
                )}
              </div>
              <div>
                <label className="label">Phone</label>
                <input className="input" type="tel" placeholder="+263 …" {...register("phone")} />
                {errors.phone && (
                  <p className="text-xs text-danger mt-1">{errors.phone.message}</p>
                )}
              </div>
              <Button type="submit" variant="primary" size="lg" loading={submitting} className="mt-2 w-full justify-center">
                Email me my quote
              </Button>
              <p className="text-xs text-grey-500 text-center">
                We'll email you a branded PDF. No payment taken now.
              </p>
            </form>

            <Link
              to="/products"
              className="mt-5 block text-sm text-grey-500 hover:text-brand-black text-center"
            >
              ← Keep browsing
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
