export const money = n => "₹" + Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });
export const sign = n => (n > 0 ? "+" : "");
export const profitClass = n => (n > 0 ? "profit" : n < 0 ? "loss" : "");
