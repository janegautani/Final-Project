// Small formatting helpers for numbers and currency
export function formatCurrency(value) {
  const n = Number(value);
  if (Number.isNaN(n)) return "$0.00";
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}

export function formatNumber(value) {
  const n = Number(value);
  if (Number.isNaN(n)) return "0";
  return new Intl.NumberFormat(undefined).format(n);
}
