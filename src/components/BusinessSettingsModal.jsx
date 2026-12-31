import { useState, useRef } from 'react';
import { X, Upload, Trash2, Store, Save, PenTool, Stamp } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';

export default function BusinessSettingsModal({ isOpen, onClose, business, onSave, t }) {
  const [form, setForm] = useState(business);
  const [error, setError] = useState('');
  const [sigError, setSigError] = useState('');
  const [stampError, setStampError] = useState('');
  const [sigTab, setSigTab] = useState('draw');
  const [isDrawing, setIsDrawing] = useState(false);

  const fileInputRef = useRef(null);
  const sigFileInputRef = useRef(null);
  const stampFileInputRef = useRef(null);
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
      setError('Ukuran logo maksimal 1.5 MB.');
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
      setSigError('File TTD harus berupa gambar.');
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

  // --- Upload Stempel ---
  const handleStampUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setStampError('File stempel harus berupa gambar.');
      return;
    }
    if (file.size > 1 * 1024 * 1024) {
      setStampError('Ukuran file stempel maksimal 1 MB.');
      return;
    }
    setStampError('');
    const reader = new FileReader();
    reader.onloadend = () => handleChange('stampUrl', reader.result);
    reader.readAsDataURL(file);
  };

  const handleRemoveStamp = () => {
    handleChange('stampUrl', '');
    if (stampFileInputRef.current) stampFileInputRef.current.value = '';
  };

  // --- Canvas TTD ---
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
    handleChange('signatureUrl', canvasRef.current.toDataURL('image/png'));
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
    setForm({ ...BUSINESS_CONFIG, logoUrl: '', signatureUrl: '', stampUrl: '' });
    setError('');
    setSigError('');
    setStampError('');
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
                {t.modalTitle}
              </h2>
              <p className="text-[11px] text-slate-500">{t.modalSubtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors"
            aria-label="Close"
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
                  alt="Logo"
                  className="w-full h-full object-contain p-1"
                />
              ) : (
                <Store className="w-6 h-6 text-slate-400" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-slate-900">{t.logoTitle}</p>
              <p className="text-[11px] text-slate-500 mb-2">{t.logoHint}</p>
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
                  {t.chooseLogo}
                </button>
                {form.logoUrl && (
                  <button
                    type="button"
                    onClick={handleRemoveLogo}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 text-rose-700 text-xs font-medium hover:bg-rose-100 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    {t.remove}
                  </button>
                )}
              </div>
              {error && <p className="text-[11px] text-rose-600 mt-1.5">{error}</p>}
            </div>
          </div>

          {/* Identitas Toko */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1">
              <span className={labelClass}>{t.bizName}</span>
              <input
                type="text"
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className={inputClass}
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className={labelClass}>{t.bizWa}</span>
              <input
                type="text"
                value={form.whatsapp}
                onChange={(e) => handleChange('whatsapp', e.target.value)}
                className={`${inputClass} font-mono`}
              />
            </label>
            <label className="flex flex-col gap-1 sm:col-span-2">
              <span className={labelClass}>{t.bizAddress}</span>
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
              {t.bankSection}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="flex flex-col gap-1">
                <span className={labelClass}>{t.bankName}</span>
                <input
                  type="text"
                  value={form.bank.name}
                  onChange={(e) => handleBankChange('name', e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className={labelClass}>{t.accountNum}</span>
                <input
                  type="text"
                  value={form.bank.accountNumber}
                  onChange={(e) => handleBankChange('accountNumber', e.target.value)}
                  className={`${inputClass} font-mono`}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className={labelClass}>{t.accountHolder}</span>
                <input
                  type="text"
                  value={form.bank.accountHolder}
                  onChange={(e) => handleBankChange('accountHolder', e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>
          </div>

          {/* Syarat, TTD & Stempel */}
          <div className="pt-4 border-t border-slate-100 space-y-4">
            <label className="flex flex-col gap-1">
              <span className={labelClass}>{t.terms}</span>
              <textarea
                rows={2}
                value={form.terms}
                onChange={(e) => handleChange('terms', e.target.value)}
                className={`${inputClass} resize-none`}
              />
            </label>

            {/* Tanda Tangan */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-900">
                  {t.sigTitle}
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
                    {t.sigDrawTab}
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
                    {t.sigUploadTab}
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
                    <span className="text-[11px] text-slate-500">{t.sigDrawHint}</span>
                    <button
                      type="button"
                      onClick={clearCanvas}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-rose-600 hover:text-rose-700"
                    >
                      <Trash2 className="w-3 h-3" />
                      {t.sigClear}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-4">
                  <div className="w-32 h-16 rounded-lg bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
                    {form.signatureUrl ? (
                      <img
                        src={form.signatureUrl}
                        alt="Signature"
                        className="w-full h-full object-contain p-1"
                      />
                    ) : (
                      <span className="text-[11px] text-slate-400">-</span>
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
                        {t.chooseSig}
                      </button>
                      {form.signatureUrl && (
                        <button
                          type="button"
                          onClick={clearCanvas}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 text-rose-700 text-xs font-medium hover:bg-rose-100"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          {t.remove}
                        </button>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500">{t.sigHint}</p>
                    {sigError && (
                      <p className="text-[11px] text-rose-600">{sigError}</p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Stempel Toko */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
                {form.stampUrl ? (
                  <img
                    src={form.stampUrl}
                    alt="Stamp"
                    className="w-full h-full object-contain p-1 -rotate-12"
                  />
                ) : (
                  <Stamp className="w-6 h-6 text-slate-400" />
                )}
              </div>
              <div className="flex-1 min-w-0 space-y-1.5">
                <p className="text-xs font-semibold text-slate-900">{t.stampTitle}</p>
                <div className="flex items-center gap-2">
                  <input
                    ref={stampFileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleStampUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => stampFileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    {t.chooseStamp}
                  </button>
                  {form.stampUrl && (
                    <button
                      type="button"
                      onClick={handleRemoveStamp}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 text-rose-700 text-xs font-medium hover:bg-rose-100"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      {t.remove}
                    </button>
                  )}
                </div>
                <p className="text-[11px] text-slate-500">{t.stampHint}</p>
                {stampError && (
                  <p className="text-[11px] text-rose-600">{stampError}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className={labelClass}>{t.sigShortLabel}</span>
                <input
                  type="text"
                  value={form.signatureShort}
                  onChange={(e) => handleChange('signatureShort', e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className={labelClass}>{t.sigNameLabel}</span>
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
              {t.resetDefault}
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                {t.cancel}
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800"
              >
                <Save className="w-3.5 h-3.5" />
                {t.saveProfile}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}