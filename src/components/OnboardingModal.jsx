import { useState } from 'react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  Store,
  FileEdit,
  Eye,
  Send,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

const STEP_META = [
  { icon: Store, color: 'bg-indigo-100 text-indigo-700' },
  { icon: FileEdit, color: 'bg-blue-100 text-blue-700' },
  { icon: Eye, color: 'bg-emerald-100 text-emerald-700' },
  { icon: Send, color: 'bg-amber-100 text-amber-700' },
];

export default function OnboardingModal({ isOpen, onClose, t }) {
  const [step, setStep] = useState(0); // 0 = welcome, 1..4 = steps

  if (!isOpen) return null;

  const steps = t.onboardingSteps.map((item, idx) => ({
    ...item,
    ...STEP_META[idx],
  }));

  const handleClose = () => {
    setStep(0);
    onClose();
  };

  const current = step > 0 ? steps[step - 1] : null;
  const IconComp = current?.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 print:hidden">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 bg-slate-50">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span className="font-headline text-xs font-bold text-slate-800 uppercase tracking-wider">
              {t.onboardingBadge}
            </span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors"
            aria-label={t.onboardingSkip}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 0 ? (
            <div className="flex flex-col items-center text-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-200">
                <Sparkles className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <h2 className="font-headline text-lg font-bold text-slate-900">
                  {t.onboardingTitle}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t.onboardingSubtitle}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full sm:w-auto flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  {t.onboardingSkip}
                </button>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors shadow-sm"
                >
                  {t.onboardingStart}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              {/* Progress bars */}
              <div className="flex items-center gap-1.5">
                {steps.map((_, idx) => (
                  <div
                    key={idx}
                    className={`h-1.5 flex-1 rounded-full transition-colors ${
                      idx + 1 <= step ? 'bg-indigo-600' : 'bg-slate-200'
                    }`}
                  />
                ))}
              </div>

              <div className="flex flex-col items-start gap-3">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${current.color}`}>
                  <IconComp className="w-5 h-5" />
                </div>
                <h3 className="font-headline text-base font-bold text-slate-900">
                  {current.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {current.desc}
                </p>
                <div className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-600">{current.tip}</span>
                </div>
              </div>

              {/* Navigation buttons */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  {t.onboardingBack}
                </button>

                {step < steps.length ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s + 1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors"
                  >
                    {t.onboardingNext}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {t.onboardingDone}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}