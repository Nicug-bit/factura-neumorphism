"use client";

type CompanyInfo = {
  name: string;
  address: string;
  cui: string;
  regCom: string;
  iban: string;
  bank: string;
};

type InvoiceInfo = {
  number: string;
  issueDate: string;
  dueDate: string;
};

type InvoiceHeaderProps = {
  company: CompanyInfo;
  invoice: InvoiceInfo;
};

export function InvoiceHeader({ company, invoice }: InvoiceHeaderProps) {
  return (
    <div className="rounded-2xl bg-[#e8edf5] shadow-neu p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-1 text-sm text-slate-700">
        <h3 className="text-lg font-semibold text-slate-900">
          Furnizor: {company.name}
        </h3>
        <p>{company.address}</p>
        <p>
          <span className="font-medium">CUI:</span> {company.cui}
        </p>
        <p>
          <span className="font-medium">Reg. Com.:</span> {company.regCom}
        </p>
        <p>
          <span className="font-medium">IBAN:</span> {company.iban}
        </p>
        <p>
          <span className="font-medium">Banca:</span> {company.bank}
        </p>
      </div>

      <div className="space-y-2 text-sm text-slate-700 md:text-right">
        <h3 className="text-lg font-semibold text-slate-900">Factură</h3>
        <p>
          <span className="font-medium">Număr:</span> {invoice.number}
        </p>
        <p>
          <span className="font-medium">Data emiterii:</span> {invoice.issueDate}
        </p>
        <p>
          <span className="font-medium">Scadență:</span> {invoice.dueDate}
        </p>
      </div>
    </div>
  );
}
