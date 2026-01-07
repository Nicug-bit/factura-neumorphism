"use client";

import { useState, useEffect } from "react";
import { InvoiceHeader } from "./components/invoice/InvoiceHeader";
import { ClientSelector } from "./components/invoice/ClientSelector";
import { InvoiceTable } from "./components/invoice/InvoiceTable";
import { InvoiceTotals } from "./components/invoice/InvoiceTotals";

export default function Home() {
  /* -------------------------------
     THEME (Dark / Light)
  --------------------------------*/
  useEffect(() => {
    const saved = typeof window !== "undefined"
      ? localStorage.getItem("theme")
      : null;
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    localStorage.setItem(
      "theme",
      document.documentElement.classList.contains("dark") ? "dark" : "light"
    );
  };

  /* -------------------------------
     CLIENT SELECTOR (with persistence)
  --------------------------------*/
  const [selectedClient, setSelectedClient] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("invoice_client") || "";
    }
    return "";
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("invoice_client", selectedClient);
    }
  }, [selectedClient]);

  const clients = [
    {
      name: "Client SRL",
      address: "Str. Exemplu 22, București",
      cui: "RO99887766",
      regCom: "J40/9876/2024",
    },
    {
      name: "Tech Vision SRL",
      address: "Bd. Unirii 10, București",
      cui: "RO11223344",
      regCom: "J40/1122/2023",
    },
  ];

  /* -------------------------------
     INVOICE ITEMS (with persistence)
  --------------------------------*/
  const [items, setItems] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("invoice_items");
      if (saved) return JSON.parse(saved);
    }
    return [
      {
        id: 1,
        description: "",
        quantity: 1,
        unit: "buc",
        price: 0,
        tva: 19,
      },
    ];
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("invoice_items", JSON.stringify(items));
    }
  }, [items]);

  /* -------------------------------
     EXPORT PDF (jsPDF + autoTable)
  --------------------------------*/
  const exportPDF = async () => {
    const { jsPDF } = await import("jspdf");
    const autoTable = (await import("jspdf-autotable")).default;

    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();

    // Date firmă
    const company = {
      name: "Nume Companie SRL",
      address: "Str. Exemplu nr. 10, București",
      cui: "RO12345678",
      regCom: "J40/1234/2024",
      iban: "RO49AAAA1B31007593840000",
      bank: "Banca Exemplu",
    };

    const invoice = {
      number: "2026-0001",
      issueDate: "07.01.2026",
      dueDate: "21.01.2026",
    };

    const client = clients.find((c) => c.name === selectedClient);

    let y = 10;

    // Titlu
    pdf.setFontSize(18);
    pdf.text("FACTURĂ", pageWidth / 2, y, { align: "center" });
    y += 10;

    // Furnizor
    pdf.setFontSize(11);
    pdf.setFont("helvetica", "bold");
    pdf.text("Furnizor:", 10, y);
    pdf.setFont("helvetica", "normal");
    pdf.text(company.name, 35, y);
    y += 5;
    pdf.text(company.address, 35, y);
    y += 5;
    pdf.text(`CUI: ${company.cui}`, 35, y);
    y += 5;
    pdf.text(`Reg. Com.: ${company.regCom}`, 35, y);
    y += 5;
    pdf.text(`IBAN: ${company.iban}`, 35, y);
    y += 5;
    pdf.text(`Banca: ${company.bank}`, 35, y);

    // Factură info
    pdf.setFont("helvetica", "bold");
    pdf.text("Factură:", pageWidth - 60, 22);
    pdf.setFont("helvetica", "normal");
    pdf.text(`Număr: ${invoice.number}`, pageWidth - 60, 27);
    pdf.text(`Data: ${invoice.issueDate}`, pageWidth - 60, 32);
    pdf.text(`Scadență: ${invoice.dueDate}`, pageWidth - 60, 37);

    y += 15;

    // Client
    pdf.setFont("helvetica", "bold");
    pdf.text("Client:", 10, y);
    pdf.setFont("helvetica", "normal");

    if (client) {
      pdf.text(client.name, 35, y);
      y += 5;
      pdf.text(client.address, 35, y);
      y += 5;
      pdf.text(`CUI: ${client.cui}`, 35, y);
      y += 5;
      pdf.text(`Reg. Com.: ${client.regCom}`, 35, y);
      y += 10;
    } else {
      pdf.text("Neselectat", 35, y);
      y += 10;
    }

    // Tabel articole
    const tableBody = items.map((item, index) => {
      const value = item.quantity * item.price;
      const tvaValue = (value * item.tva) / 100;
      const total = value + tvaValue;

      return [
        (index + 1).toString(),
        item.description || "-",
        item.quantity.toString(),
        item.unit,
        item.price.toFixed(2),
        `${item.tva}%`,
        value.toFixed(2),
        tvaValue.toFixed(2),
        total.toFixed(2),
      ];
    });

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

    autoTable(pdf, {
      startY: y,
      head: [
        [
          "Nr.",
          "Descriere",
          "Cant.",
          "UM",
          "Preț",
          "TVA",
          "Valoare",
          "TVA Lei",
          "Total",
        ],
      ],
      body: tableBody,
      styles: {
        fontSize: 10,
        cellPadding: 3,
      },
      headStyles: {
        fillColor: [242, 242, 242],
        textColor: 0,
        lineWidth: 0.3,
      },
      bodyStyles: {
        lineWidth: 0.2,
      },
    });

    type JsPDFWithAutoTable = typeof pdf & {
      lastAutoTable?: {
        finalY?: number;
      };
    };
    const pdfWithAutoTable = pdf as JsPDFWithAutoTable;
    const finalY = pdfWithAutoTable.lastAutoTable?.finalY || y + 10;

    // Totaluri
    pdf.setFont("helvetica", "bold");
    pdf.text("Subtotal fără TVA:", pageWidth - 80, finalY + 10);
    pdf.text("TVA:", pageWidth - 80, finalY + 16);
    pdf.text("Total de plată:", pageWidth - 80, finalY + 24);

    pdf.setFont("helvetica", "normal");
    pdf.text(`${subtotal.toFixed(2)} lei`, pageWidth - 25, finalY + 10, {
      align: "right",
    });
    pdf.text(`${totalTVA.toFixed(2)} lei`, pageWidth - 25, finalY + 16, {
      align: "right",
    });
    pdf.text(`${total.toFixed(2)} lei`, pageWidth - 25, finalY + 24, {
      align: "right",
    });

    // Semnături
    pdf.setFontSize(10);
    pdf.text("Semnătura și ștampila furnizorului", 10, finalY + 40);
    pdf.text("Semnătura de primire", pageWidth - 70, finalY + 40);

    pdf.save("factura.pdf");
  };

  /* -------------------------------
     RESET INVOICE
  --------------------------------*/
  const resetInvoice = () => {
    if (confirm("Ești sigur că vrei să resetezi factura?")) {
      setItems([
        {
          id: 1,
          description: "",
          quantity: 1,
          unit: "buc",
          price: 0,
          tva: 19,
        },
      ]);

      setSelectedClient("");

      if (typeof window !== "undefined") {
        localStorage.removeItem("invoice_items");
        localStorage.removeItem("invoice_client");
      }
    }
  };

  /* -------------------------------
     RENDER
  --------------------------------*/
  return (
    <main className="min-h-screen flex justify-center py-10">
      <div
        id="invoice-area"
        className="w-full max-w-5xl px-4 space-y-8 print-invoice"
      >
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold text-[var(--text-color)]">
            Factură Neumorphism
          </h1>

          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-xl bg-[var(--neu-bg)] shadow-neu text-[var(--text-color)] font-medium"
          >
            Toggle Dark Mode
          </button>
        </div>

        <InvoiceHeader
          company={{
            name: "Nume Companie SRL",
            address: "Str. Exemplu nr. 10, București",
            cui: "RO12345678",
            regCom: "J40/1234/2024",
            iban: "RO49AAAA1B31007593840000",
            bank: "Banca Exemplu",
          }}
          invoice={{
            number: "2026-0001",
            issueDate: "07.01.2026",
            dueDate: "21.01.2026",
          }}
        />

        <ClientSelector
          clients={clients}
          selectedClient={selectedClient}
          onChange={setSelectedClient}
        />

        <InvoiceTable items={items} setItems={setItems} />

        <InvoiceTotals items={items} />

        <div className="flex gap-4 pt-4">
          <button
            onClick={exportPDF}
            className="px-4 py-2 rounded-xl bg-[var(--neu-bg)] shadow-neu text-[var(--text-color)] font-medium"
          >
            Exportă PDF
          </button>

          <button
            onClick={resetInvoice}
            className="px-4 py-2 rounded-xl bg-[var(--neu-bg)] shadow-neu text-red-600 font-medium"
          >
            Resetare Factură
          </button>
        </div>
      </div>
    </main>
  );
}
