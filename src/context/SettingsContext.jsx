import React, { createContext, useContext, useEffect, useState } from "react";
import { Settings as SettingsAPI } from "../api/client";

const Ctx = createContext(null);

const FALLBACK = {
  notification_whatsapp: "+263777240885",
  terms_and_conditions: "",
  calc: {
    psh: 5.5,
    dod: 0.8,
    system_eff: 0.85,
    inverter_surge: 1.25,
    panel_oversize: 1.3,
  },
  quote_validity_days: 7,
};

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(FALLBACK);

  useEffect(() => {
    SettingsAPI.publicSettings()
      .then((s) => setSettings(s))
      .catch(() => setSettings(FALLBACK));
  }, []);

  return <Ctx.Provider value={settings}>{children}</Ctx.Provider>;
}

export const useSettings = () => {
  const ctx = useContext(Ctx);
  return ctx ?? FALLBACK;
};

export const whatsappLink = (number, prefilled) => {
  const cleaned = (number || "").replace(/[^0-9]/g, "");
  return `https://wa.me/${cleaned}${prefilled ? `?text=${encodeURIComponent(prefilled)}` : ""}`;
};
