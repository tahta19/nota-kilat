import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Zap,
  RotateCcw,
  MessageCircle,
  Printer,
  CheckCircle2,
  Settings,
  HelpCircle,
} from 'lucide-react';
import { BUSINESS_CONFIG } from './config/businessConfig';
import { TRANSLATIONS } from './config/translations';
import InvoiceForm from './components/InvoiceForm';
import InvoicePreview, {
  formatRupiah,
  formatDateLocale,
} from './components/InvoicePreview';
import BusinessSettingsModal from './components/BusinessSettingsModal';
import OnboardingModal from './components/OnboardingModal';

const BUSINESS_STORAGE_KEY = 'nota-kilat-business-v1';
const LANG_STORAGE_KEY = 'nota-kilat-lang-v1';
const ONBOARDING_STORAGE_KEY = 'nota-kilat-onboarding-v1';

const INITIAL_STATE = {
  invoiceNumber: 'INV/2026/12/0001',
  status: 'Belum Lunas',
  issueDate: '2026-12-31',
  dueDate: '2027-01-07',
  clientName: '',
  clientPhone: '',
  clientAddress: '',
  items: [{ id: 1, desc: 'Produk / Jasa 1', qty: 1, price: 0 }],
  discount: 0,
  tax: 0,
  dp: 0,
  notes: '',
};

const getInitialBusiness = () => {
  try {
    const saved = localStorage.getItem(BUSINESS_STORAGE_KEY);
    if (saved) {
      return {
        ...BUSINESS_CONFIG,
        logoUrl: '',
        signatureUrl: '',
        stampUrl: '',
        ...JSON.parse(saved),
      };
    }
  } catch {
    // ignore storage errors
  }
  return { ...BUSINESS_CONFIG, logoUrl: '', signatureUrl: '', stampUrl: '' };
};

const getInitialLang = () => {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'id' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'id';
};

const normalizePhoneWA = (raw) => {
  const digits = String(raw || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) return '62' + digits.slice(1);
  if (digits.startsWith('62')) return digits;
  return '62' + digits;
};

export default function App() {
  const [lang, setLang] = useState(getInitialLang);
  const t = TRANSLATIONS[lang];

  const [business, setBusiness] = useState(getInitialBusiness);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(() => {
    try {
      return localStorage.getItem(ONBOARDING_STORAGE_KEY) !== 'done';
    } catch {
      return true;
    }
  });
  const [data, setData] = useState(INITIAL_STATE);
  const [toast, setToast] = useState(null);
  const nextIdRef = useRef(2);
  const timerRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(BUSINESS_STORAGE_KEY, JSON.stringify(business));
    } catch {
      // ignore quota errors
    }
  }, [business]);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const handleCloseOnboarding = () => {
    setIsOnboardingOpen(false);
    try {
      localStorage.setItem(ONBOARDING_STORAGE_KEY, 'done');
    } catch {
      // ignore storage errors
    }
  };

  const showToast = (message) => {
    setToast(message);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToast(null), 2600);
  };

  const totals = useMemo(() => {
    const subtotal = data.items.reduce(
      (sum, item) => sum + (Number(item.qty) || 0) * (Number(item.price) || 0),
      0
    );
    const discPct = Math.max(0, Math.min(100, Number(data.discount) || 0));
    const taxPct = Math.max(0, Math.min(100, Number(data.tax) || 0));
    const dpPaid = Math.max(0, Number(data.dp) || 0);

    const discAmount = subtotal * (discPct / 100);
    const afterDisc = subtotal - discAmount;
    const taxAmount = afterDisc * (taxPct / 100);
    const grandTotal = afterDisc + taxAmount;
    const balance = Math.max(0, grandTotal - dpPaid);

    return {
      subtotal,
      discPct,
      discAmount,
      taxPct,
      taxAmount,
      grandTotal,
      dpPaid,
      balance,
    };
  }, [data.items, data.discount, data.tax, data.dp]);

  const handleFieldChange = (field, value) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const handleItemChange = (id, field, value) => {
    setData((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const handleAddItem = () => {
    const newId = nextIdRef.current++;
    setData((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: newId,
          desc: lang === 'en' ? 'New Item / Service' : 'Item / Jasa Baru',
          qty: 1,
          price: 0,
        },
      ],
    }));
  };

  const handleRemoveItem = (id) => {
    if (data.items.length <= 1) {
      showToast(t.minOneItem);
      return;
    }
    setData((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));
  };

  const handleReset = () => {
    setData({
      ...INITIAL_STATE,
      items: INITIAL_STATE.items.map((i) => ({ ...i })),
    });
    nextIdRef.current = 2;
    showToast(t.toastReset);
  };

  const handleSaveBusiness = (updatedBusiness) => {
    setBusiness(updatedBusiness);
    showToast(t.toastProfileSaved);
  };

  const handleWhatsApp = () => {
    const waNumber = normalizePhoneWA(data.clientPhone);
    const statusLabel =
      data.status === 'Lunas'
        ? t.statusPaid
        : data.status === 'DP'
          ? t.statusDP
          : t.statusUnpaid;

    const text =
      lang === 'en'
        ? [
            `Hello ${data.clientName || 'there'},`,
            `Here is your invoice from *${business.name}*:`,
            ``,
            `Invoice No.: ${data.invoiceNumber}`,
            `Status: *${statusLabel.toUpperCase()}*`,
            `Due Date: ${formatDateLocale(data.dueDate, 'en')}`,
            `Total Amount: *${formatRupiah(totals.grandTotal)}*`,
            `Down Payment: ${formatRupiah(totals.dpPaid)}`,
            `Balance Due: *${formatRupiah(totals.balance)}*`,
            ``,
            `Please transfer payment to:`,
            `${business.bank.name} - ${business.bank.accountNumber}`,
            `Account Name: ${business.bank.accountHolder}`,
            ``,
            `Thank you!`,
          ].join('\n')
        : [
            `Halo ${data.clientName || 'Kak'},`,
            `Berikut rincian invoice dari *${business.name}*:`,
            ``,
            `No. Invoice: ${data.invoiceNumber}`,
            `Status: *${statusLabel.toUpperCase()}*`,
            `Jatuh Tempo: ${formatDateLocale(data.dueDate, 'id')}`,
            `Total Tagihan: *${formatRupiah(totals.grandTotal)}*`,
            `DP Dibayar: ${formatRupiah(totals.dpPaid)}`,
            `Sisa Tagihan: *${formatRupiah(totals.balance)}*`,
            ``,
            `Pembayaran dapat ditransfer ke:`,
            `${business.bank.name} - ${business.bank.accountNumber}`,
            `a.n. ${business.bank.accountHolder}`,
            ``,
            `Terima kasih!`,
          ].join('\n');

    const url = waNumber
      ? `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`
      : `https://wa.me/?text=${encodeURIComponent(text)}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleDownloadPdf = () => {
    const prevTitle = document.title;
    document.title = data.invoiceNumber || 'Invoice';
    window.print();
    document.title = prevTitle;
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 print:bg-white">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-xs print:hidden">
        <div className="max-w-360 mx-auto px-3 sm:px-5 lg:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0 overflow-hidden">
              {business.logoUrl ? (
                <img
                  src={business.logoUrl}
                  alt={business.name}
                  className="w-full h-full object-contain bg-white p-0.5"
                />
              ) : (
                <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
              )}
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-headline text-sm sm:text-base font-semibold text-slate-900 truncate">
                  {BUSINESS_CONFIG.appName}
                </span>
                <span className="w-1 h-1 rounded-full bg-slate-400 hidden sm:inline-block" />
                <span className="text-xs text-slate-600 hidden sm:inline-block truncate">
                  {business.name}
                </span>
              </div>
              <span className="text-[11px] text-slate-500 sm:hidden truncate">
                {business.name}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Language Toggle ID | EN */}
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setLang('id')}
                className={`px-2 py-1 rounded-md transition-colors ${
                  lang === 'id'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 rounded-md transition-colors ${
                  lang === 'en'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                EN
              </button>
            </div>

            {/* Tombol Panduan / Onboarding */}
            <button
              type="button"
              onClick={() => setIsOnboardingOpen(true)}
              className="inline-flex items-center justify-center p-2 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 transition-colors"
              aria-label={t.helpBtnAria}
              title={t.helpBtnAria}
            >
              <HelpCircle className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              className="inline-flex items-center justify-center gap-1.5 p-2 sm:px-3 sm:py-2 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 text-xs font-semibold hover:bg-slate-200/70 transition-colors"
              aria-label={t.profileBtn}
            >
              <Settings className="w-4 h-4 text-slate-600" />
              <span className="hidden md:inline">{t.profileBtn}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-1.5 p-2 sm:px-3 sm:py-2 rounded-lg bg-white text-slate-800 border border-slate-200 text-xs font-semibold hover:bg-slate-100 transition-colors"
              aria-label={t.resetBtn}
            >
              <RotateCcw className="w-4 h-4 text-slate-600" />
              <span className="hidden md:inline">{t.resetBtn}</span>
            </button>

            <button
              type="button"
              onClick={handleWhatsApp}
              className="inline-flex items-center justify-center gap-1.5 p-2 sm:px-3 sm:py-2 rounded-lg bg-green-50 text-green-700 border border-green-200 text-xs font-semibold hover:bg-green-100 transition-colors"
              aria-label={t.waBtn}
            >
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">{t.waBtn}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">{t.pdfBtn}</span>
              <span className="sm:hidden">{t.pdfBtnShort}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Split-Screen Workspace */}
      <main className="flex-1 w-full max-w-360 mx-auto px-3 sm:px-5 lg:px-6 py-4 sm:py-6 print:p-0 print:max-w-none">
        <div className="flex flex-col lg:flex-row items-start gap-5 sm:gap-6 print:block">
          <InvoiceForm
            data={data}
            t={t}
            onFieldChange={handleFieldChange}
            onItemChange={handleItemChange}
            onAddItem={handleAddItem}
            onRemoveItem={handleRemoveItem}
          />
          <InvoicePreview
            data={data}
            totals={totals}
            business={business}
            lang={lang}
            t={t}
          />
        </div>
      </main>

      {/* Modal Pengaturan Toko */}
      <BusinessSettingsModal
        key={isSettingsOpen ? 'open' : 'closed'}
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        business={business}
        t={t}
        onSave={handleSaveBusiness}
      />

      {/* Modal Onboarding / Tutorial */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={handleCloseOnboarding}
        t={t}
      />

      {/* Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-slate-900 text-white shadow-lg print:hidden"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-medium">{toast}</span>
        </div>
      )}
    </div>
  );
}