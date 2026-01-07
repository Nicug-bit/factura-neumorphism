"use client";

type Item = {
  id: number;
  description: string;
  quantity: number;
  unit: string;
  price: number;
  tva: number;
};

type InvoiceTableProps = {
  items: Item[];
  setItems: (items: Item[]) => void;
};

export function InvoiceTable({ items, setItems }: InvoiceTableProps) {
  const addRow = () => {
    setItems([
      ...items,
      {
        id: Date.now(),
        description: "",
        quantity: 1,
        unit: "buc",
        price: 0,
        tva: 19,
      },
    ]);
  };

  const updateItem = (id: number, field: keyof Item, value: any) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="rounded-2xl bg-[#e8edf5] shadow-neu p-6 space-y-4">
      <h3 className="text-lg font-semibold text-slate-900">Articole</h3>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-slate-700 border border-slate-300 print:border-black">
          <thead>
            <tr className="text-left bg-slate-200/60 print:bg-white">
              <th className="p-2">Descriere</th>
              <th className="p-2 w-20">Cant.</th>
              <th className="p-2 w-20">UM</th>
              <th className="p-2 w-28">Preț</th>
              <th className="p-2 w-20">TVA%</th>
              <th className="p-2 w-32">Valoare</th>
              <th className="p-2 w-32">TVA</th>
              <th className="p-2 w-32">Total</th>
              <th className="p-2 w-10"></th>
            </tr>
          </thead>

          <tbody>
            {items.map((item) => {
              const value = item.quantity * item.price;
              const tvaValue = (value * item.tva) / 100;
              const total = value + tvaValue;

              return (
                <tr
                  key={item.id}
                  className="border border-slate-300 print:border-black"
                >
                  <td className="p-2">
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) =>
                        updateItem(item.id, "description", e.target.value)
                      }
                      className="w-full p-2 rounded-xl bg-[#e8edf5] shadow-neu-inset outline-none"
                    />
                  </td>

                  <td className="p-2">
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) =>
                        updateItem(item.id, "quantity", Number(e.target.value))
                      }
                      className="w-full p-2 rounded-xl bg-[#e8edf5] shadow-neu-inset outline-none text-center"
                    />
                  </td>

                  <td className="p-2">
                    <input
                      type="text"
                      value={item.unit}
                      onChange={(e) =>
                        updateItem(item.id, "unit", e.target.value)
                      }
                      className="w-full p-2 rounded-xl bg-[#e8edf5] shadow-neu-inset outline-none text-center"
                    />
                  </td>

                  <td className="p-2">
                    <input
                      type="number"
                      value={item.price}
                      onChange={(e) =>
                        updateItem(item.id, "price", Number(e.target.value))
                      }
                      className="w-full p-2 rounded-xl bg-[#e8edf5] shadow-neu-inset outline-none text-center"
                    />
                  </td>

                  <td className="p-2">
                    <input
                      type="number"
                      value={item.tva}
                      onChange={(e) =>
                        updateItem(item.id, "tva", Number(e.target.value))
                      }
                      className="w-full p-2 rounded-xl bg-[#e8edf5] shadow-neu-inset outline-none text-center"
                    />
                  </td>

                  <td className="p-2 text-right">{value.toFixed(2)}</td>
                  <td className="p-2 text-right">{tvaValue.toFixed(2)}</td>
                  <td className="p-2 text-right">{total.toFixed(2)}</td>

                  <td className="p-2 text-center">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-500 font-bold"
                    >
                      ×
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <button
        onClick={addRow}
        className="px-4 py-2 rounded-xl bg-[#e8edf5] shadow-neu text-slate-800 font-medium"
      >
        + Adaugă rând
      </button>
    </div>
  );
}
