import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import momentImg from "./assets/IMG_2475.jpeg";

// Easy customization
const HER_NAME = "Simran";

const stepVariants = {
  initial: { opacity: 0, y: 10, scale: 0.985, filter: "blur(2px)" },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.32, ease: [0.2, 0.8, 0.2, 1] },
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 0.99,
    filter: "blur(2px)",
    transition: { duration: 0.22, ease: "easeOut" },
  },
};

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function App() {
  const [step, setStep] = useState(1);
  const [thanks, setThanks] = useState(false);
  const [hearts, setHearts] = useState([]);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const teaseWrapRef = useRef(null);
  const nahiRef = useRef(null);

  useEffect(() => {
    document.title = `For ${HER_NAME}`;
  }, []);

  const hint = useMemo(() => {
    if (step === 2) return "Bas ek honest answer… 😌";
    if (step === 4) return "Slowly. Softly. Honestly. 🥺";
    if (step >= 6) return "Little hearts incoming… 💖";
    return "I love you";
  }, [step]);

  const moveNahi = () => {
    const wrap = teaseWrapRef.current;
    const btn = nahiRef.current;
    if (!wrap || !btn) return;

    const pad = 10;
    const c = wrap.getBoundingClientRect();
    const t = btn.getBoundingClientRect();
    const maxX = Math.max(pad, c.width - t.width - pad);
    const maxY = Math.max(pad, c.height - t.height - pad);

    const x = clamp(rand(pad, maxX), pad, maxX);
    const y = clamp(rand(pad, maxY), pad, maxY);

    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;
    btn.style.transform = "translate(0, 0)";
  };

  useEffect(() => {
    if (step === 2) {
      const t = window.setTimeout(moveNahi, 220);
      return () => window.clearTimeout(t);
    }
  }, [step]);

  const burstHearts = (count) => {
    const emojis = ["💖", "💗", "💓", "💕", "❤️"];
    const w = window.innerWidth;
    const batch = Array.from({ length: count }).map((_, i) => {
      const left = rand(10, Math.max(10, w - 20));
      const drift = rand(-90, 90);
      const dur = rand(1700, 2800);
      const size = rand(16, 28);
      const delay = rand(0, 260);
      return {
        id: `${Date.now()}-${i}-${Math.random().toString(16).slice(2)}`,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        left,
        drift,
        dur,
        size,
        delay,
      };
    });

    setHearts((prev) => [...prev, ...batch]);
    window.setTimeout(() => {
      setHearts((prev) => prev.filter((h) => !batch.some((b) => b.id === h.id)));
    }, 3300);
  };

  const onClose = () => {
    setThanks(true);
    burstHearts(26);
    window.setTimeout(() => burstHearts(18), 220);
    window.setTimeout(() => burstHearts(14), 520);
  };

  return (
    <main className="romantic-bg relative min-h-svh overflow-hidden">
      <div className="pointer-events-none absolute inset-[-60px] glow-layer" />
      <div className="pointer-events-none absolute inset-[-80px] sparkles" />

      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        {hearts.map((h) => (
          <div
            key={h.id}
            className="heart"
            style={{
              left: `${h.left}px`,
              fontSize: `${h.size}px`,
              animationDelay: `${h.delay}ms`,
              ["--drift"]: `${h.drift}px`,
              ["--dur"]: `${h.dur}ms`,
            }}
          >
            {h.emoji}
          </div>
        ))}
      </div>

      <AnimatePresence>
        {isPreviewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 grid place-items-center bg-black/70 px-4 py-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Image preview"
            onClick={() => setIsPreviewOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.98, y: 8, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.98, y: 8, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative w-full max-w-[520px] overflow-hidden rounded-3xl border border-white/15 bg-black/30 shadow-[0_30px_90px_rgba(0,0,0,0.45)]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setIsPreviewOpen(false)}
                className="absolute right-3 top-3 z-10 rounded-full bg-white/15 px-3 py-2 text-xs font-extrabold text-white/90 backdrop-blur-md transition hover:bg-white/20 active:scale-[0.98]"
              >
                Close ✕
              </button>

              <div className="grid place-items-center p-3">
                <img
                  src={momentImg}
                  alt="Full image"
                  className="max-h-[78svh] w-full -rotate-90 object-contain"
                  draggable="false"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 grid min-h-svh place-items-center px-4 py-5">
        <section className="w-full max-w-[520px] rounded-[28px] border border-white/60 bg-white/70 shadow-[0_18px_60px_rgba(255,79,145,0.18),0_10px_26px_rgba(140,92,255,0.14)] backdrop-blur-xl">
          <header className="flex items-center justify-between px-4 pb-2 pt-4">
            <div className="inline-flex select-none items-center rounded-full border border-pink-400/20 bg-white/70 px-3 py-2 text-sm font-bold tracking-tight text-slate-800 shadow-[0_10px_24px_rgba(255,79,145,0.08)]">
              {HER_NAME}
            </div>
            <div className="text-xs font-semibold text-slate-700/55">just vibes</div>
          </header>

          <div className="px-4 pb-2">
            <div className="relative mx-auto flex min-h-[520px] w-full max-w-[460px] items-center justify-center py-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  variants={stepVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="w-full text-center"
                >
                  {step === 1 && (
                    <>
                      <h1 className="mx-auto mt-2 max-w-[18ch] text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Hey Chimlan I know tum mese gucha gucha ho chalo fir mekko daat do ache se
                      </h1>
                      <p className="mx-auto mt-3 max-w-[42ch] text-[15px] leading-relaxed text-slate-700/70">
                        🥺
                      </p>
                      <div className="mt-5 flex flex-wrap justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="active:scale-[0.98] rounded-2xl bg-gradient-to-br from-pink-500 to-violet-600 px-5 py-3 text-[15px] font-bold text-white shadow-[0_16px_30px_rgba(255,79,145,0.24)] transition hover:brightness-[1.03]"
                        >
                          Click me 🥺
                        </button>
                      </div>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <h1 className="mx-auto mt-2 max-w-[18ch] text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Ek question hai…
                      </h1>
                      <p className="mx-auto mt-3 max-w-[42ch] text-[15px] leading-relaxed text-slate-700/70">
                        Tu mujhse thoda sa bhi pyaar karti hai? 😌
                      </p>

                      <div className="mt-5 flex flex-wrap justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="active:scale-[0.98] rounded-2xl bg-gradient-to-br from-pink-500 to-violet-600 px-5 py-3 text-[15px] font-bold text-white shadow-[0_16px_30px_rgba(255,79,145,0.24)] transition hover:brightness-[1.03]"
                        >
                          Haan ❤️
                        </button>
                      </div>

                      <div
                        ref={teaseWrapRef}
                        className="relative mx-auto mt-4 h-[132px] w-full max-w-[360px] select-none"
                      >
                        <button
                          ref={nahiRef}
                          type="button"
                          onPointerEnter={moveNahi}
                          onPointerDown={(e) => {
                            e.preventDefault();
                            moveNahi();
                          }}
                          onTouchStart={(e) => {
                            e.preventDefault();
                            moveNahi();
                          }}
                          className="absolute left-1/2 top-[68%] -translate-x-1/2 -translate-y-1/2 active:scale-[0.98] rounded-2xl border border-pink-400/20 bg-white/75 px-5 py-3 text-[15px] font-bold text-slate-800 shadow-[0_12px_20px_rgba(255,79,145,0.08)] transition hover:brightness-[1.01]"
                          style={{ touchAction: "manipulation" }}
                        >
                          Nahi 😒
                        </button>
                      </div>

                      <p className="mt-2 text-[13px] font-semibold text-slate-700/55">
                        
                      </p>
                    </>
                  )}

                  {step === 3 && (
                    <>
                      <h1 className="mx-auto mt-2 max-w-[20ch] text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Mujhe pata hai…
                      </h1>
                      <p className="mx-auto mt-3 max-w-[42ch] whitespace-pre-line text-[16px] leading-relaxed text-slate-800/70">
                        tu gussa hai 😔{"\n\n"}Aur honestly… hona bhi chahiye
                      </p>
                      <div className="mt-5 flex flex-wrap justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => setStep(4)}
                          className="active:scale-[0.98] rounded-2xl bg-gradient-to-br from-pink-500 to-violet-600 px-5 py-3 text-[15px] font-bold text-white shadow-[0_16px_30px_rgba(255,79,145,0.24)] transition hover:brightness-[1.03]"
                        >
                          Par Bauaa 🥺
                        </button>
                      </div>
                    </>
                  )}

                  {step === 4 && (
                    <>
                      <h1 className="mx-auto mt-2 max-w-[20ch] text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        I’m really sorry…
                      </h1>
                      <p className="mx-auto mt-3 max-w-[46ch] whitespace-pre-line text-[16px] leading-relaxed text-slate-800/70">
                      {`baua yaar i know muje itna rudly nahi bolna chahiye tha but mera bas yahi tha ki tumhe baat nhi krni thik hai mat kro koe baat nhi mood khrab hota hai ik , But fir tum dusre se baat krr rhi . Han meko nhi psnd tum kisi se v baat kro IDK why samne wala kuch v soche aese bound nhi laga raha but i know what boys think of . Baaki i geniuenly care and i love you choo much aab to gucha gucha chor do nhh baua.
                       Baua I Love You soo much nhh🫶❤️🫂`}
                      </p>
                      <div className="mt-5 flex flex-wrap justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => setStep(5)}
                          className="active:scale-[0.98] rounded-2xl bg-gradient-to-br from-pink-500 to-violet-600 px-5 py-3 text-[15px] font-bold text-white shadow-[0_16px_30px_rgba(255,79,145,0.24)] transition hover:brightness-[1.03]"
                        >
                          Ab bhi gussa ho? 😢
                        </button>
                      </div>
                    </>
                  )}

                  {step === 5 && (
                    <>
                      <h1 className="mx-auto mt-2 max-w-[22ch] text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Mah girl🥺❤️
                      </h1>
                      <p className="mx-auto mt-3 max-w-[44ch] text-[15px] leading-relaxed text-slate-700/70">
                        Bas ek chhota sa cute sa moment… 🥺
                      </p>

                      <div className="mt-4 -mx-4">
                        <button
                          type="button"
                          onClick={() => setIsPreviewOpen(true)}
                          className="w-full transition active:scale-[0.995]"
                          aria-label="Open full image"
                        >
                          <img
                            src={momentImg}
                            alt="Us moment"
                            className="block w-full -rotate-90 object-contain"
                            style={{ maxHeight: "52svh" }}
                            loading="eager"
                          />
                        </button>
                      </div>

                      <div className="mt-3 text-[12px] font-semibold text-slate-700/55">
                        (Tap photo to view full 👀)
                      </div>

                      <div className="mt-4 flex flex-wrap justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => setStep(6)}
                          className="active:scale-[0.98] rounded-2xl bg-gradient-to-br from-pink-500 to-violet-600 px-5 py-3 text-[15px] font-bold text-white shadow-[0_16px_30px_rgba(255,79,145,0.24)] transition hover:brightness-[1.03]"
                        >
                          Next… 😌
                        </button>
                      </div>
                    </>
                  )}

                  {step === 6 && (
                    <>
                      <h1 className="mx-auto mt-2 max-w-[22ch] text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Thodu sa toh maaf kardo na 🥺❤️
                      </h1>
                      <p className="mx-auto mt-3 max-w-[42ch] text-[15px] leading-relaxed text-slate-700/70">
                        aab v gucha ho
                      </p>
                      <div className="mt-5 flex flex-wrap justify-center gap-3">
                        <button
                          type="button"
                          onClick={onClose}
                          className="active:scale-[0.98] rounded-2xl bg-gradient-to-br from-pink-500 to-violet-600 px-5 py-3 text-[15px] font-bold text-white shadow-[0_16px_30px_rgba(255,79,145,0.24)] transition hover:brightness-[1.03]"
                        >
                          Haan 😌
                        </button>
                        <button
                          type="button"
                          onClick={onClose}
                          className="active:scale-[0.98] rounded-2xl border border-pink-400/20 bg-white/75 px-5 py-3 text-[15px] font-bold text-slate-800 shadow-[0_12px_20px_rgba(255,79,145,0.08)] transition hover:brightness-[1.01]"
                        >
                          Soch rahi hu 😏
                        </button>
                      </div>

                      <AnimatePresence>
                        {thanks && (
                          <motion.p
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="mt-5 text-[15px] font-extrabold text-slate-800/75"
                          >
                            Thank you ❤️
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <footer className="px-4 pb-4 pt-1 text-center text-xs font-semibold text-slate-700/55">
            {hint}
          </footer>
        </section>
      </div>
    </main>
  );
}

export default App;
