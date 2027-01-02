import {
  ReceiptText,
  User,
  Package,
  Plus,
  Trash2,
  Wallet,
  ShieldCheck,
} from 'lucide-react';

export default function InvoiceForm({
  data,
  t,
  onFieldChange,
  onItemChange,
  onAddItem,
  onRemoveItem,
}) {
  const inputClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-colors';
  const labelClass = 'text-xs font-medium text-slate-700';

  return (
    <section
      aria-label={t.transactionDetails}
      className="w-full lg:w-[42%] flex flex-col gap-4 print:hidden"
    >
      {/* Label Penanda Area Form */}
      <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-indigo-50 border border-indigo-200/70">
        <span className="inline-flex items-center gap-2 text-xs font-bold text-indigo-700 uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-indigo-600" />
          {t.editModeBadge}
        </span>
        <span className="text-[11px] text-indigo-600/80 font-medium">
          {t.editModeHint}
        </span>
      </div>

      {/* Section 1: Detail Transaksi */}
      <article className="bg-white rounded-xl border border-indigo-100/80 shadow-xs p-5 flex flex-col gap-4">
        <header className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <ReceiptText className="w-4 h-4 text-indigo-600" />
            <h2 className="font-headline text-sm font-semibold text-slate-900">
              {t.transactionDetails}
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-400">{t.auto}</span>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1">
            <span className={labelClass}>{t.invoiceNumber}</span>
            <input
              type="text"
              value={data.invoiceNumber}
              onChange={(e) => onFieldChange('invoiceNumber', e.target.value)}
              className={`${inputClass} font-mono tabular-nums`}
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className={labelClass}>{t.paymentStatus}</span>
            <select
              value={data.status}
              onChange={(e) => onFieldChange('status', e.target.value)}
              className={inputClass}
            >
              <option value="Belum Lunas">{t.statusUnpaid}</option>
              <option value="DP">{t.statusDP}</option>
              <option value="Lunas">{t.statusPaid}</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className={labelClass}>{t.issueDate}</span>
            <input
              type="date"
              value={data.issueDate}
              onChange={(e) => onFieldChange('issueDate', e.target.value)}
              className={`${inputClass} font-mono text-xs tabular-nums`}
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className={labelClass}>{t.dueDate}</span>
            <input
              type="date"
              value={data.dueDate}
              onChange={(e) => onFieldChange('dueDate', e.target.value)}
              className={`${inputClass} font-mono text-xs tabular-nums`}
            />
          </label>
        </div>
      </article>

      {/* Section 2: Info Klien */}
      <article className="bg-white rounded-xl border border-indigo-100/80 shadow-xs p-5 flex flex-col gap-4">
        <header className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <User className="w-4 h-4 text-indigo-600" />
          <h2 className="font-headline text-sm font-semibold text-slate-900">
            {t.clientInfo}
          </h2>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1">
            <span className={labelClass}>{t.clientName}</span>
            <input
              type="text"
              value={data.clientName}
              onChange={(e) => onFieldChange('clientName', e.target.value)}
              placeholder={t.clientNamePlaceholder}
              className={inputClass}
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className={labelClass}>{t.clientPhone}</span>
            <input
              type="tel"
              inputMode="tel"
              value={data.clientPhone}
              onChange={(e) => onFieldChange('clientPhone', e.target.value)}
              placeholder="08xx-xxxx-xxxx"
              className={`${inputClass} font-mono tabular-nums`}
            />
          </label>

          <label className="flex flex-col gap-1 sm:col-span-2">
            <span className={labelClass}>{t.clientAddress}</span>
            <textarea
              rows={2}
              value={data.clientAddress}
              onChange={(e) => onFieldChange('clientAddress', e.target.value)}
              placeholder={t.clientAddressPlaceholder}
              className={`${inputClass} resize-none`}
            />
          </label>
        </div>
      </article>

      {/* Section 3: Rincian Item */}
      <article className="bg-white rounded-xl border border-indigo-100/80 shadow-xs p-5 flex flex-col gap-4">
        <header className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Package className="w-4 h-4 text-indigo-600" />
            <h2 className="font-headline text-sm font-semibold text-slate-900">
              {t.itemDetails}
            </h2>
          </div>
          <span className="font-mono text-xs text-slate-400 tabular-nums">
            {t.itemCount(data.items.length)}
          </span>
        </header>

        <div className="flex flex-col gap-3">
          {data.items.map((item, index) => (
            <div
              key={item.id}
              className="p-3 rounded-lg border border-slate-200 bg-slate-50/70 flex flex-col gap-2.5"
            >
              <div className="flex items-start justify-between gap-2">
                <label className="flex-1 flex flex-col gap-1">
                  <span className="text-xs font-medium text-slate-600">
                    {t.itemDescLabel(index + 1)}
                  </span>
                  <input
                    type="text"
                    value={item.desc}
                    onChange={(e) => onItemChange(item.id, 'desc', e.target.value)}
                    placeholder={t.itemDescPlaceholder}
                    className={inputClass}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => onRemoveItem(item.id)}
                  aria-label={t.deleteItemAria}
                  className="mt-5 inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-slate-600">{t.qty}</span>
                  <input
                    type="number"
                    min="1"
                    inputMode="numeric"
                    value={item.qty}
                    onChange={(e) =>
                      onItemChange(item.id, 'qty', Math.max(0, Number(e.target.value)))
                    }
                    className={`${inputClass} font-mono text-xs tabular-nums`}
                  />
                </label>

                <label className="col-span-2 flex flex-col gap-1">
                  <span className="text-xs font-medium text-slate-600">
                    {t.unitPrice}
                  </span>
                  <div className="relative flex items-center">
                    <span className="absolute left-3 font-mono text-xs text-slate-400">
                      Rp
                    </span>
                    <input
                      type="number"
                      min="0"
                      step="1000"
                      inputMode="numeric"
                      value={item.price}
                      onChange={(e) =>
                        onItemChange(item.id, 'price', Math.max(0, Number(e.target.value)))
                      }
                      className={`${inputClass} pl-9 font-mono text-xs tabular-nums`}
                    />
                  </div>
                </label>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onAddItem}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-dashed border-indigo-300 bg-indigo-50/50 text-indigo-700 text-xs font-semibold hover:bg-indigo-50 transition-colors"
        >
          <Plus className="w-4 h-4" />
          {t.addItem}
        </button>
      </article>

      {/* Section 4: Potongan & Pembayaran */}
      <article className="bg-white rounded-xl border border-indigo-100/80 shadow-xs p-5 flex flex-col gap-4">
        <header className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Wallet className="w-4 h-4 text-indigo-600" />
          <h2 className="font-headline text-sm font-semibold text-slate-900">
            {t.discountsPayments}
          </h2>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="flex flex-col gap-1">
            <span className={labelClass}>{t.discount}</span>
            <input
              type="number"
              min="0"
              max="100"
              inputMode="numeric"
              value={data.discount}
              onChange={(e) => onFieldChange('discount', e.target.value)}
              className={`${inputClass} font-mono tabular-nums`}
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className={labelClass}>{t.tax}</span>
            <input
              type="number"
              min="0"
              max="100"
              inputMode="numeric"
              value={data.tax}
              onChange={(e) => onFieldChange('tax', e.target.value)}
              className={`${inputClass} font-mono tabular-nums`}
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className={labelClass}>{t.dpPaid}</span>
            <div className="relative flex items-center">
              <span className="absolute left-3 font-mono text-xs text-slate-400">
                Rp
              </span>
              <input
                type="number"
                min="0"
                step="10000"
                inputMode="numeric"
                value={data.dp}
                onChange={(e) => onFieldChange('dp', e.target.value)}
                className={`${inputClass} pl-9 font-mono tabular-nums`}
              />
            </div>
          </label>
        </div>

        <label className="flex flex-col gap-1">
          <span className={labelClass}>{t.notes}</span>
          <textarea
            rows={2}
            value={data.notes}
            onChange={(e) => onFieldChange('notes', e.target.value)}
            placeholder={t.notesPlaceholder}
            className={`${inputClass} resize-none`}
          />
        </label>
      </article>

      {/* Info Badge */}
      <div className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-slate-100 border border-slate-200 text-slate-600">
        <ShieldCheck className="w-4 h-4 shrink-0" />
        <span className="text-xs text-center">{t.autoProfileBadge}</span>
      </div>
    </section>
  );
}