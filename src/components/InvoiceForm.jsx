import {
  ReceiptText,
  User,
  UtensilsCrossed,
  Plus,
  Trash2,
  Wallet,
  ShieldCheck,
} from 'lucide-react';

export default function InvoiceForm({
  data,
  onFieldChange,
  onItemChange,
  onAddItem,
  onRemoveItem,
}) {
  const inputClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900 transition-colors';
  const labelClass = 'text-xs font-medium text-slate-700';

  return (
    <section
      aria-label="Formulir Pembuatan Invoice"
      className="w-full lg:w-[42%] flex flex-col gap-4 print:hidden"
    >
      {/* Section 1: Detail Transaksi */}
      <article className="bg-white rounded-xl border border-slate-200/80 p-5 flex flex-col gap-4">
        <header className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <ReceiptText className="w-4 h-4 text-slate-600" />
            <h2 className="font-headline text-sm font-semibold text-slate-900">
              Detail Transaksi
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-400">Otomatis</span>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1">
            <span className={labelClass}>Nomor Invoice</span>
            <input
              type="text"
              value={data.invoiceNumber}
              onChange={(e) => onFieldChange('invoiceNumber', e.target.value)}
              className={`${inputClass} font-mono tabular-nums`}
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className={labelClass}>Status Pembayaran</span>
            <select
              value={data.status}
              onChange={(e) => onFieldChange('status', e.target.value)}
              className={inputClass}
            >
              <option value="Belum Lunas">Belum Lunas</option>
              <option value="DP">DP</option>
              <option value="Lunas">Lunas</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className={labelClass}>Tanggal Terbit</span>
            <input
              type="date"
              value={data.issueDate}
              onChange={(e) => onFieldChange('issueDate', e.target.value)}
              className={`${inputClass} font-mono text-xs tabular-nums`}
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className={labelClass}>Jatuh Tempo</span>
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
      <article className="bg-white rounded-xl border border-slate-200/80 p-5 flex flex-col gap-4">
        <header className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <User className="w-4 h-4 text-slate-600" />
          <h2 className="font-headline text-sm font-semibold text-slate-900">
            Info Klien
          </h2>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1">
            <span className={labelClass}>Nama Klien / Instansi</span>
            <input
              type="text"
              value={data.clientName}
              onChange={(e) => onFieldChange('clientName', e.target.value)}
              placeholder="Nama penerima tagihan"
              className={inputClass}
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className={labelClass}>No. Telepon / WhatsApp</span>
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
            <span className={labelClass}>Alamat Pengiriman / Penagihan</span>
            <textarea
              rows={2}
              value={data.clientAddress}
              onChange={(e) => onFieldChange('clientAddress', e.target.value)}
              placeholder="Alamat lengkap klien"
              className={`${inputClass} resize-none`}
            />
          </label>
        </div>
      </article>

      {/* Section 3: Rincian Item / Jasa */}
      <article className="bg-white rounded-xl border border-slate-200/80 p-5 flex flex-col gap-4">
        <header className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <UtensilsCrossed className="w-4 h-4 text-slate-600" />
            <h2 className="font-headline text-sm font-semibold text-slate-900">
              Rincian Item / Jasa
            </h2>
          </div>
          <span className="font-mono text-xs text-slate-400 tabular-nums">
            {data.items.length} item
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
                    Deskripsi Item {index + 1}
                  </span>
                  <input
                    type="text"
                    value={item.desc}
                    onChange={(e) => onItemChange(item.id, 'desc', e.target.value)}
                    placeholder="Nama menu atau jasa"
                    className={inputClass}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => onRemoveItem(item.id)}
                  aria-label="Hapus item"
                  className="mt-5 inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-slate-600">Qty</span>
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
                    Harga Satuan (IDR)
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
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-dashed border-slate-300 bg-slate-50 text-slate-800 text-xs font-semibold hover:bg-slate-100 transition-colors"
        >
          <Plus className="w-4 h-4 text-slate-600" />
          Tambah Item
        </button>
      </article>

      {/* Section 4: Potongan & Pembayaran */}
      <article className="bg-white rounded-xl border border-slate-200/80 p-5 flex flex-col gap-4">
        <header className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Wallet className="w-4 h-4 text-slate-600" />
          <h2 className="font-headline text-sm font-semibold text-slate-900">
            Potongan &amp; Pembayaran
          </h2>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="flex flex-col gap-1">
            <span className={labelClass}>Diskon (%)</span>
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
            <span className={labelClass}>PPN (%)</span>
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
            <span className={labelClass}>DP Dibayar (IDR)</span>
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
          <span className={labelClass}>Catatan Transaksi</span>
          <textarea
            rows={2}
            value={data.notes}
            onChange={(e) => onFieldChange('notes', e.target.value)}
            placeholder="Tambahkan catatan pengiriman atau instruksi khusus"
            className={`${inputClass} resize-none`}
          />
        </label>
      </article>

      {/* Info Badge */}
      <div className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-slate-100 border border-slate-200 text-slate-600">
        <ShieldCheck className="w-4 h-4 shrink-0" />
        <span className="text-xs">Profil toko &amp; rekening bank diatur otomatis</span>
      </div>
    </section>
  );
}