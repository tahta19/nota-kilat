import { useState, useRef } from 'react';
import { X, Upload, Trash2, Store, Save, PenTool } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';

export default function BusinessSettingsModal({ isOpen, onClose, business, onSave }) {
  const [form, setForm] = useState(business);
  const [error, setError] = useState('');
  const [sigError, setSigError] = useState('');
  const [sigTab, setSigTab] = useState('draw'); // 'draw' | 'upload'
  const [isDrawing, setIsDrawing] = useState(false);

  const fileInputRef = useRef(null);
  const sigFileInputRef = useRef(null);
  const canvasRef = useRef(null);

  if (!isOpen) return null;

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleBankChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      bank: { ...prev.bank, [field]: value },
    }));
  };

  // --- Upload Logo ---
  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('File harus berupa gambar (PNG, JPG, atau WebP).');
      return;
    }
    if (file.size > 1.5 * 1024 * 1024) {
      setError('Ukuran logo maksimal 1.5 MB agar aman disimpan di browser.');
      return;
    }
    setError('');
    const reader = new FileReader();
    reader.onloadend = () => handleChange('logoUrl', reader.result);
    reader.readAsDataURL(file);
  };

  const handleRemoveLogo = () => {
    handleChange('logoUrl', '');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // --- Upload TTD ---
  const handleSigUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setSigError('File TTD harus berupa gambar (PNG/JPG/WebP).');
      return;
    }
    if (file.size > 1 * 1024 * 1024) {
      setSigError('Ukuran file TTD maksimal 1 MB.');
      return;
    }
    setSigError('');
    const reader = new FileReader();
    reader.onloadend = () => handleChange('signatureUrl', reader.result);
    reader.readAsDataURL(file);
  };

  // --- Gambar TTD di Canvas ---
  const getCoords = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * (canvas.width / rect.width),
      y: (clientY - rect.top) * (canvas.height / rect.height),
    };
  };

  const startDraw = (e) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const { x, y } = getCoords(e);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const { x, y } = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDraw = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const dataUrl = canvasRef.current.toDataURL('image/png');
    handleChange('signatureUrl', dataUrl);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    handleChange('signatureUrl', '');
    if (sigFileInputRef.current) sigFileInputRef.current.value = '';
  };

  const handleResetDefault = () => {
    setForm({ ...BUSINESS_CONFIG, logoUrl: '', signatureUrl: '' });
    setError('');
    setSigError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
    onClose();
  };

  const inputClass =
    'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900 transition-colors';
  const labelClass = 'text-xs font-medium text-slate-700';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 print:hidden">
      <div className="w-full max-w-xl max-h-[90vh] flex flex-col bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
        {/* Header Modal */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center">
              <Store className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-headline text-sm font-bold text-slate-900">
                Pengaturan Profil Toko
              </h2>
              <p className="text-[11px] text-slate-500">
                Tersimpan otomatis di browser Anda
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Upload Logo */}
          <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="w-16 h-16 rounded-xl bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
              {form.logoUrl ? (
                <img
                  src={form.logoUrl}
                  alt="Logo Usaha"
                  className="w-full h-full object-contain p-1"
                />
              ) : (
                <Store className="w-6 h-6 text-slate-400" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-slate-900">Logo Usaha</p>
              <p className="text-[11px] text-slate-500 mb-2">
                PNG/JPG/WebP, maks. 1.5 MB
              </p>
              <div className="flex items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Pilih Logo
                </button>
                {form.logoUrl && (
                  <button
                    type="button"
                    onClick={handleRemoveLogo}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 text-rose-700 text-xs font-medium hover:bg-rose-100 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Hapus
                  </button>
                )}
              </div>
              {error && <p className="text-[11px] text-rose-600 mt-1.5">{error}</p>}
            </div>
          </div>

          {/* Identitas Toko */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1">
              <span className={labelClass}>Nama Usaha / Toko</span>
              <input
                type="text"
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className={inputClass}
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className={labelClass}>No. WhatsApp Usaha</span>
              <input
                type="text"
                value={form.whatsapp}
                onChange={(e) => handleChange('whatsapp', e.target.value)}
                className={`${inputClass} font-mono`}
              />
            </label>
            <label className="flex flex-col gap-1 sm:col-span-2">
              <span className={labelClass}>Alamat Lengkap</span>
              <textarea
                rows={2}
                value={form.address}
                onChange={(e) => handleChange('address', e.target.value)}
                className={`${inputClass} resize-none`}
              />
            </label>
          </div>

          {/* Info Bank */}
          <div className="pt-4 border-t border-slate-100">
            <h3 className="text-xs font-semibold text-slate-900 mb-3">
              Rekening Pembayaran
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="flex flex-col gap-1">
                <span className={labelClass}>Nama Bank</span>
                <input
                  type="text"
                  value={form.bank.name}
                  onChange={(e) => handleBankChange('name', e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className={labelClass}>No. Rekening</span>
                <input
                  type="text"
                  value={form.bank.accountNumber}
                  onChange={(e) => handleBankChange('accountNumber', e.target.value)}
                  className={`${inputClass} font-mono`}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className={labelClass}>Atas Nama</span>
                <input
                  type="text"
                  value={form.bank.accountHolder}
                  onChange={(e) => handleBankChange('accountHolder', e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>
          </div>

          {/* Syarat & Tanda Tangan */}
          <div className="pt-4 border-t border-slate-100 space-y-4">
            <label className="flex flex-col gap-1">
              <span className={labelClass}>Syarat &amp; Ketentuan</span>
              <textarea
                rows={2}
                value={form.terms}
                onChange={(e) => handleChange('terms', e.target.value)}
                className={`${inputClass} resize-none`}
              />
            </label>

            {/* Tanda Tangan (Gambar / Upload) */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-900">
                  Tanda Tangan (Opsional)
                </span>
                <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-[11px] font-medium">
                  <button
                    type="button"
                    onClick={() => setSigTab('draw')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors ${
                      sigTab === 'draw'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <PenTool className="w-3 h-3" />
                    Gambar
                  </button>
                  <button
                    type="button"
                    onClick={() => setSigTab('upload')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors ${
                      sigTab === 'upload'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Upload className="w-3 h-3" />
                    Upload
                  </button>
                </div>
              </div>

              {sigTab === 'draw' ? (
                <div className="space-y-2">
                  <canvas
                    ref={canvasRef}
                    width={460}
                    height={130}
                    onMouseDown={startDraw}
                    onMouseMove={draw}
                    onMouseUp={stopDraw}
                    onMouseLeave={stopDraw}
                    onTouchStart={startDraw}
                    onTouchMove={draw}
                    onTouchEnd={stopDraw}
                    className="w-full h-28 bg-white rounded-lg border border-dashed border-slate-300 cursor-crosshair touch-none"
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-slate-500">
                      Goreskan tanda tangan di kotak putih di atas.
                    </span>
                    <button
                      type="button"
                      onClick={clearCanvas}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-rose-600 hover:text-rose-700"
                    >
                      <Trash2 className="w-3 h-3" />
                      Hapus TTD
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-4">
                  <div className="w-32 h-16 rounded-lg bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
                    {form.signatureUrl ? (
                      <img
                        src={form.signatureUrl}
                        alt="Preview TTD"
                        className="w-full h-full object-contain p-1"
                      />
                    ) : (
                      <span className="text-[11px] text-slate-400">Belum ada</span>
                    )}
                  </div>
                  <div className="flex-1 space-y-1.5">
                    <input
                      ref={sigFileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleSigUpload}
                      className="hidden"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => sigFileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        Pilih File TTD
                      </button>
                      {form.signatureUrl && (
                        <button
                          type="button"
                          onClick={clearCanvas}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 text-rose-700 text-xs font-medium hover:bg-rose-100"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Hapus
                        </button>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Disarankan PNG transparan, maks. 1 MB.
                    </p>
                    {sigError && (
                      <p className="text-[11px] text-rose-600">{sigError}</p>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className={labelClass}>Teks Pengganti TTD (jika kosong)</span>
                <input
                  type="text"
                  value={form.signatureShort}
                  onChange={(e) => handleChange('signatureShort', e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className={labelClass}>Nama Penandatangan</span>
                <input
                  type="text"
                  value={form.signatureName}
                  onChange={(e) => handleChange('signatureName', e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>
          </div>

          {/* Footer Modal */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={handleResetDefault}
              className="text-xs font-medium text-slate-500 hover:text-slate-800"
            >
              Reset ke Default
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Batal
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800"
              >
                <Save className="w-3.5 h-3.5" />
                Simpan Profil
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}