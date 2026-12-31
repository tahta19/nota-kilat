import { Utensils } from 'lucide-react';

export const formatRupiah = (num) => {
  const safe = Math.round(Number(num) || 0);
  return 'Rp ' + safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
};

export const formatDateIndo = (isoDate) => {
  if (!isoDate) return '-';
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
    'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
  ];
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const [y, m, d] = parts;
  return `${d} ${months[parseInt(m, 10) - 1] || m} ${y}`;
};

export default function InvoicePreview({ data, totals, business }) {
  const statusStyles = {
    Lunas: {
      badge: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
      dot: 'bg-emerald-600',
      label: 'LUNAS',
    },
    DP: {
      badge: 'bg-amber-50 text-amber-700 border border-amber-200',
      dot: 'bg-amber-500',
      label: 'DP',
    },
    'Belum Lunas': {
      badge: 'bg-rose-50 text-rose-700 border border-rose-200',
      dot: 'bg-rose-600',
      label: 'BELUM LUNAS',
    },
  };

  const currentStatus = statusStyles[data.status] || statusStyles['Belum Lunas'];

  return (
    <section
      aria-label="Pratinjau Invoice Langsung"
      className="w-full lg:w-[58%] lg:sticky lg:top-20 flex flex-col items-center print:w-full print:static print:block"
    >
      <article className="w-full max-w-[210mm] bg-white rounded-xl border border-slate-200 border-t-4 border-t-slate-900 invoice-paper-shadow p-4 sm:p-8 flex flex-col gap-5 sm:gap-6 print:min-h-[297mm] print:max-w-none print:rounded-none print:border-x-0 print:border-b-0 print:p-12">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 sm:pb-6 border-b border-slate-200 print:flex-row print:items-start">
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
              {business.logoUrl ? (
                <img
                  src={business.logoUrl}
                  alt={business.name}
                  className="w-full h-full object-contain p-1"
                />
              ) : (
                <Utensils className="w-5 h-5 text-slate-900" />
              )}
            </div>
            <div className="flex flex-col gap-0.5 min-w-0">
              <h2 className="font-headline text-sm sm:text-base font-bold text-slate-900">
                {business.name || 'Nama Usaha'}
              </h2>
              <p className="text-xs text-slate-600 max-w-xs leading-relaxed">
                {business.address || '-'}
              </p>
              <p className="font-mono text-xs text-slate-500 tabular-nums">
                WA: {business.whatsapp || '-'}
              </p>
            </div>
          </div>

          <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between gap-1.5 shrink-0 pt-2 sm:pt-0 border-t border-slate-100 sm:border-0 print:flex-col print:items-end print:border-0 print:pt-0">
            <div>
              <h1 className="font-headline text-xl sm:text-2xl font-bold text-slate-900 tracking-tight leading-none">
                INVOICE
              </h1>
              <span className="font-mono text-[11px] sm:text-xs font-medium text-slate-600 tabular-nums">
                {data.invoiceNumber || 'INV/2026/12/0001'}
              </span>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider ${currentStatus.badge}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${currentStatus.dot}`} />
              {currentStatus.label}
            </span>
          </div>
        </header>

        {/* Bill To & Dates */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 print:grid-cols-2">
          <div className="flex flex-col gap-1">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Ditagihkan Kepada
            </span>
            <p className="font-headline text-sm font-semibold text-slate-900">
              {data.clientName || '-'}
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              {data.clientAddress || '-'}
            </p>
            <p className="font-mono text-xs text-slate-500 tabular-nums">
              {data.clientPhone || '-'}
            </p>
          </div>

          <div className="flex flex-col sm:items-end print:items-end">
            <div className="grid grid-cols-2 sm:text-right gap-x-6 sm:gap-x-8 gap-y-1 p-3 sm:p-0 rounded-lg bg-slate-50 sm:bg-transparent border border-slate-100 sm:border-0 print:bg-transparent print:border-0 print:p-0 print:text-right">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Tanggal Terbit
              </span>
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Jatuh Tempo
              </span>
              <span className="font-mono text-xs font-medium text-slate-900 tabular-nums">
                {formatDateIndo(data.issueDate)}
              </span>
              <span className="font-mono text-xs font-medium text-slate-900 tabular-nums">
                {formatDateIndo(data.dueDate)}
              </span>
            </div>
          </div>
        </div>

        {/* Itemized Table */}
        <div className="w-full overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full min-w-[460px] border-collapse text-left">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="px-3 sm:px-4 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wider">
                  Deskripsi
                </th>
                <th className="px-2 sm:px-3 py-2.5 text-center text-[11px] font-semibold uppercase tracking-wider w-14">
                  Qty
                </th>
                <th className="px-2 sm:px-3 py-2.5 text-right text-[11px] font-semibold uppercase tracking-wider w-28">
                  Harga
                </th>
                <th className="px-3 sm:px-4 py-2.5 text-right text-[11px] font-semibold uppercase tracking-wider w-32">
                  Subtotal
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {data.items.map((item) => {
                const lineTotal = (Number(item.qty) || 0) * (Number(item.price) || 0);
                return (
                  <tr key={item.id}>
                    <td className="px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-slate-900">
                      {item.desc || 'Item tanpa nama'}
                    </td>
                    <td className="px-2 sm:px-3 py-2.5 sm:py-3 text-center font-mono text-xs text-slate-900 tabular-nums">
                      {item.qty || 0}
                    </td>
                    <td className="px-2 sm:px-3 py-2.5 sm:py-3 text-right font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                      {formatRupiah(item.price)}
                    </td>
                    <td className="px-3 sm:px-4 py-2.5 sm:py-3 text-right font-mono text-xs font-medium text-slate-900 tabular-nums whitespace-nowrap">
                      {formatRupiah(lineTotal)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Summary Block */}
        <div className="flex justify-end">
          <div className="w-full sm:w-80 flex flex-col gap-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Subtotal</span>
              <span className="font-mono text-slate-900 tabular-nums">
                {formatRupiah(totals.subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Diskon ({totals.discPct}%)</span>
              <span className="font-mono text-rose-600 tabular-nums">
                - {formatRupiah(totals.discAmount)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">PPN ({totals.taxPct}%)</span>
              <span className="font-mono text-slate-900 tabular-nums">
                {formatRupiah(totals.taxAmount)}
              </span>
            </div>

            <div className="border-t border-slate-200 my-1" />

            <div className="flex items-center justify-between">
              <span className="font-headline text-sm font-semibold text-slate-900">
                Total Tagihan
              </span>
              <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                {formatRupiah(totals.grandTotal)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">DP Dibayar</span>
              <span className="font-mono text-emerald-700 tabular-nums">
                - {formatRupiah(totals.dpPaid)}
              </span>
            </div>

            <div className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-slate-900 text-white mt-1">
              <span className="font-semibold">Sisa Tagihan</span>
              <span className="font-mono text-sm font-bold tabular-nums">
                {formatRupiah(totals.balance)}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="pt-5 sm:pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-6 mt-auto print:grid-cols-2">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Rekening Pembayaran
              </span>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex flex-col gap-0.5">
                <span className="font-headline text-sm font-semibold text-slate-900">
                  {business.bank.name}
                </span>
                <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {business.bank.accountNumber}
                </span>
                <span className="text-xs text-slate-600">
                  a.n. {business.bank.accountHolder}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Syarat &amp; Ketentuan
              </span>
              <p className="text-xs text-slate-600 leading-relaxed">
                {business.terms}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Catatan
              </span>
              <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                {data.notes || '-'}
              </p>
            </div>

            <div className="flex flex-col sm:items-end print:items-end gap-1.5 pt-2">
              <span className="text-xs text-slate-600">Hormat kami,</span>
              <div className="h-16 w-40 border-b border-slate-300 flex items-end justify-center pb-1">
                {business.signatureUrl ? (
                  <img
                    src={business.signatureUrl}
                    alt="Tanda Tangan"
                    className="max-h-14 max-w-full object-contain"
                  />
                ) : (
                  <span className="text-xs text-slate-400 italic">
                    {business.signatureShort}
                  </span>
                )}
              </div>
              <span className="text-xs font-medium text-slate-900">
                {business.signatureName}
              </span>
            </div>
          </div>
        </footer>
      </article>
    </section>
  );
}