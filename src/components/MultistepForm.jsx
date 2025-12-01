import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import Progress from './Progress';
import StepPersonal from './StepPersonal';
import StepAccount from './StepAccount';
import StepPreferences from './StepPreferences';
import StepSummary from './StepSummary';
import { AnimatePresence, motion } from 'framer-motion';

const validators = {
  required: (value) =>
    value === undefined || value === null || value === '' ? 'Majburiy' : '',

  email: (value) => (/\S+@\S+\.\S+/.test(value) ? '' : 'Noto‘g‘ri email'),
  minLen: (len) => (value) =>
    value && value.length >= len
      ? ''
      : `Kamida ${len} belgidan iborat bo‘lishi kerak`,
};

const MultistepForm = () => {
  const totalSteps = 4;
  const [step, setStep] = useState(() => {
    const savedStep = parseInt(localStorage.getItem('msf-step') || '0', 10);
    return isNaN(savedStep) ? 0 : savedStep;
  });
  const [data, setData] = useState(() =>
    JSON.parse(localStorage.getItem('msf-data') || '{}'),
  );
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    localStorage.setItem('msf-data', JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    localStorage.setItem('msf-step', step.toString());
  }, [step]);

  const handleChange = (key, value) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: '' }));
  };

  const validateStep = (s = step) => {
    const e = {};

    if (s === 0) {
      e.fullName = validators.required(data.fullName);
      e.email = validators.required(data.email) || validators.email(data.email);
    }
    if (s === 1) {
      e.username =
        validators.required(data.username) ||
        validators.minLen(3)(data.username);
      e.password =
        validators.required(data.password) ||
        validators.minLen(8)(data.password);
      e.passwordConfirm =
        data.password === data.passwordConfirm ? '' : 'Parollar mos emas';
    }
    if (s === 2) {
      e.plan = validators.required(data.plan);
    }

    setErrors(e);
    return Object.values(e).every((v) => v === '');
  };

  const next = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(s + 1, totalSteps - 1));
  };

  const back = () => {
    setStep((s) => Math.max(s - 1, 0));
  };

  const submit = async () => {
    if (!validateStep(step)) return;
    setSubmitting(true);
    try {
      await new Promise((res) => setTimeout(res, 1000));
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
      setComplete(true);
      localStorage.removeItem('msf-data');
      localStorage.removeItem('msf-step');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setData({});
    setStep(0);
    localStorage.removeItem('msf-data');
    localStorage.removeItem('msf-step');
  };

  const steps = [
    {
      id: 'personal',
      title: 'Shaxsiy ma’lumotlar',
      component: (
        <StepPersonal data={data} errors={errors} onChange={handleChange} />
      ),
    },
    {
      id: 'account',
      title: 'Hisob',
      component: (
        <StepAccount data={data} errors={errors} onChange={handleChange} />
      ),
    },
    {
      id: 'prefs',
      title: 'Sozlamalar',
      component: (
        <StepPreferences data={data} errors={errors} onChange={handleChange} />
      ),
    },
    {
      id: 'summary',
      title: 'Yakunda',
      component: <StepSummary data={data} />,
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-3xl border rounded-xl">
        <div className="card shadow-xl">
          <div className="card-body p-6 md:p-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                Hisob yaratish
              </h2>
              <p className="text-sm text-gray-300 mb-3">
                Zamonaviy ko‘p bosqichli forma validatsiya, animatsiya va
                confetti bilan.
              </p>
            </div>
            <Progress step={step} />
            <div className="relative min-h-80">
              <AnimatePresence mode="wait">
                <motion.div
                  key={steps[step].id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.2 }}
                >
                  {steps[step].component}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <div>
                <button className="btn btn-secondary" onClick={resetForm}>
                  Qayta boshlash
                </button>
              </div>
              <div className="flex items-center justify-end w-full gap-3">
                {step > 0 && (
                  <button className="btn btn-secondary" onClick={back}>
                    Orqaga
                  </button>
                )}
                {step < totalSteps - 1 && (
                  <button onClick={next} className="btn btn-primary">
                    Keyingi
                  </button>
                )}

                {step === totalSteps - 1 && (
                  <button
                    className="btn btn-primary"
                    onClick={submit}
                    disabled={submitting || complete}
                  >
                    {submitting && <span className="loading loading-sm"></span>}
                    {!submitting && (complete ? 'Tugallandi' : 'Yuborish')}
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 text-xs text-gray-500">
              Maslahat: Formani istalgan vaqtda "Qayta boshlash" tugmasini
              bosish orqali boshlashingiz mumkin.
            </div>
          </div>
        </div>

        <AnimatePresence>
          {complete && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 flex items-center justify-center p-6"
            >
              <motion.div
                className="bg-white rounded-2xl p-8 shadow-xl w-full max-w-md text-center"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
              >
                <h3 className="text-3xl font-bold mb-4 text-gray-800">
                  🎉 Hisob yaratildi!
                </h3>
                <p className="mb-6 text-center text-gray-600">
                  Sizning hisobingiz muvaffaqiyatli yaratildi. Tasdiqlash emaili{' '}
                  <strong>{data.email}</strong> manziliga yuboriladi.
                </p>
                <div>
                  <button
                    className="btn btn-primary w-full"
                    onClick={() => {
                      setComplete(false);
                      resetForm();
                    }}
                  >
                    Yopish
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MultistepForm;
