export function formatINR(value) {
    const n = typeof value === "string" ? parseFloat(value) : value;
    if (Number.isNaN(n)) return "₹0";
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(n);
}
  