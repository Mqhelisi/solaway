// Format a USD number with 2 decimals and thousand separators.
export const money = (n) =>
  "$" +
  (Number(n) || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export const money0 = (n) =>
  "$" +
  Math.round(Number(n) || 0).toLocaleString();

export const watts = (n) => {
  const v = Number(n) || 0;
  if (v >= 1000) return (v / 1000).toFixed(v % 1000 === 0 ? 0 : 1) + " kW";
  return v + " W";
};

export const wh = (n) => {
  const v = Number(n) || 0;
  if (v >= 1000) return (v / 1000).toFixed(1) + " kWh";
  return v + " Wh";
};

export const date = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export const datetime = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const initials = (name) => {
  if (!name) return "??";
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");
};
