"use client";

type Item = {
  id: number;
  description: string;
  quantity: number;
  unit: string;
  price: number;
  tva: number;
};

type InvoiceTotalsProps = {
  items: Item[];
};

export function InvoiceTotals({ items }: InvoiceTotalsProps) {
  if (!items || !Array.isArray(items)) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  const totalTVA = items.reduce(
    (sum, item) =>
      sum + (item.quantity * item.price * item.tva) / 100,
    0
  );

  const total = subtotal + totalTVA;

  return (
    <div className="rounded-2xl bg-[#e8edf5] shadow-neu p-6 space-y-3 print:shadow-none print:bg-white print:border print:border-black">
      <h3 className="text-lg font-semibold text-slate-900">Totaluri</h3>

      <div className="flex justify-between text-sm text-slate-700">
        <span>Subtotal fără TVA:</span>
        <span>{subtotal.toFixed(2)} lei</span>
      </div>

      <div className="flex justify-between text-sm text-slate-700">
        <span>Total TVA:</span>
        <span>{totalTVA.toFixed(2)} lei</span>
      </div>

      <div className="flex justify-between text-base font-semibold text-slate-900 pt-2 border-t border-slate-300/40">
        <span>Total de plată:</span>
        <span>{total.toFixed(2)} lei</span>
      </div>

      <div className="pt-3 text-sm text-slate-600">
        <span className="font-medium">Total în cuvinte:</span> — (de completat)
      </div>
    </div>
  );
}
