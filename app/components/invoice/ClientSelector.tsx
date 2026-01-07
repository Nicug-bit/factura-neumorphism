"use client";

type Client = {
  name: string;
  address: string;
  cui: string;
  regCom: string;
};

type ClientSelectorProps = {
  clients: Client[];
  selectedClient: string;
  onChange: (value: string) => void;
};

export function ClientSelector({
  clients,
  selectedClient,
  onChange,
}: ClientSelectorProps) {
  const client = clients.find((c) => c.name === selectedClient);

  return (
    <div className="rounded-2xl bg-[#e8edf5] shadow-neu p-6 space-y-4">
      <h3 className="text-lg font-semibold text-slate-900">Client</h3>

      <select
        value={selectedClient}
        onChange={(e) => onChange(e.target.value)}
        className="w-full p-3 rounded-xl bg-[#e8edf5] shadow-neu-inset text-slate-800 text-sm outline-none"
      >
        <option value="">Selectează un client...</option>
        {clients.map((c) => (
          <option key={c.name} value={c.name}>
            {c.name}
          </option>
        ))}
      </select>

      {client && (
        <div className="space-y-1 text-sm text-slate-700">
          <p>
            <span className="font-medium text-slate-800">Adresă:</span>{" "}
            {client.address}
          </p>
          <p>
            <span className="font-medium text-slate-800">CUI:</span>{" "}
            {client.cui}
          </p>
          <p>
            <span className="font-medium text-slate-800">Reg. Com.:</span>{" "}
            {client.regCom}
          </p>
        </div>
      )}
    </div>
  );
}
