import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, User, Phone } from "lucide-react";
import Button from "../components/Button";

const schema = z.object({
  name: z.string().min(2, "Please tell us your name."),
  email: z.string().email("That email doesn't look right."),
  phone: z
    .string()
    .min(8, "Phone number too short.")
    .max(20, "Phone number too long."),
});

export default function EmailGateForm({ onSubmit, submitting }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-3">
      <div>
        <div className="relative">
          <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-grey-400" />
          <input
            {...register("name")}
            placeholder="Your name"
            className="input pl-10"
          />
        </div>
        {errors.name && (
          <p className="text-xs text-danger mt-1">{errors.name.message}</p>
        )}
      </div>
      <div>
        <div className="relative">
          <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-grey-400" />
          <input
            {...register("email")}
            type="email"
            placeholder="Email address"
            className="input pl-10"
          />
        </div>
        {errors.email && (
          <p className="text-xs text-danger mt-1">{errors.email.message}</p>
        )}
      </div>
      <div>
        <div className="relative">
          <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-grey-400" />
          <input
            {...register("phone")}
            type="tel"
            placeholder="+263 …"
            className="input pl-10"
          />
        </div>
        {errors.phone && (
          <p className="text-xs text-danger mt-1">{errors.phone.message}</p>
        )}
      </div>
      <Button type="submit" variant="primary" size="lg" loading={submitting} className="w-full justify-center">
        Email me my quote
      </Button>
      <p className="text-xs text-center text-grey-500">
        We'll only contact you about your enquiry. No spam.
      </p>
    </form>
  );
}
