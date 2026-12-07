import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import Lenis from "lenis";

const SITE = "https://www.wizcorp.jp/?lang=en";

const CLIPS = [
  {
    id: "clip1-one-face",
    head: "Faces that hold up close.",
    post: "This face isn't a photo. It's a game character our art team built, from the lines underneath to the lines around his eyes.",
    beats: ["This face isn’t a photo.", "Under the skin, it’s all lines.", "Down to the lines around his eyes.", "Ready to drop into a game."],
    src: "Art Demo Reel 2024 at 0:34, 0:24, 0:49, 0:16",
  },
  {
    id: "clip2-tank",
    head: "Built down to the bolts.",
    post: "This tank isn't real either. Every hatch, bolt and wheel was built and painted by our team. Tanks, weapons, robots and buildings are what we love making.",
    beats: ["This tank isn’t real either.", "Every hatch and bolt is there.", "Here are the lines under the paint.", "All the way down to the wheels."],
    src: "Art Demo Reel 2024 at 1:46, 1:52, 2:06, 2:13",
  },
  {
    id: "clip3-effects",
    head: "Effects that bring a scene to life.",
    post: "Vines, falling leaves, starry dots and flowing sand. Four small effects from our team, made in Unreal Engine.",
    beats: ["Vines that grow around anything.", "Leaves that turn from gold to red.", "Dots that join up like stars.", "Sand that flows into a new shape."],
    src: "VFX Portfolio 2026 at 0:41, 0:48, 0:54, 1:00",
  },
];

function Strip() {
  return (
    <div className="fixed inset-x-0 top-0 z-50 bg-coral text-white text-[12px] sm:text-[13px] text-center py-1.5 px-3">
      Concept by Dhruv Paleja<span className="hidden sm:inline">,</span><span className="sm:hidden"> &middot;</span> not Wizcorp&rsquo;s official site<span className="hidden sm:inline"> or social account</span>
    </div>
  );
}

function Header() {
  return (
    <header className="absolute inset-x-0 top-11 sm:top-14 z-40">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10 flex items-center justify-between">
        <a href={SITE} aria-label="Wizcorp website"><img src="./img/wizcorp-logo.png" alt="Wizcorp, a Keywords Studio" className="h-11 sm:h-14 w-auto -ml-1" /></a>
        <nav className="flex items-center gap-2 sm:gap-7 text-[15px] text-white/80 display">
          <a href="#clips" className="hidden sm:inline hover:text-white">The clips</a>
          <a href="#turn" className="hidden sm:inline hover:text-white">Turn him around</a>
          <a href="#clips" className="bg-coral text-white px-5 py-2.5 text-[15px] font-medium hover:bg-[#e84f4f]">Watch</a>
        </nav>
      </div>
    </header>
  );
}

/* Each word is drawn twice: an outline (the "mesh") and a solid copy that fills in left to right,
   the same way the reel goes from lines to the finished face. */
function Word({ w, i, reduce }) {
  return (
    <span className="relative inline-block mr-[0.24em]">
      <motion.span className="wire" aria-hidden="true" initial={reduce ? { opacity: 0 } : { opacity: 1 }} animate={{ opacity: 0 }}
        transition={{ delay: 0.5 + i * 0.12 + 0.8, duration: 0.4 }}>{w}</motion.span>
      <motion.span className="absolute inset-0 text-white"
        initial={reduce ? false : { clipPath: "inset(-20% 100% -35% -5%)" }} animate={{ clipPath: "inset(-20% -5% -35% -5%)" }}
        transition={{ delay: 0.5 + i * 0.12, duration: 0.9, ease: [0.6, 0, 0.2, 1] }}>{w}</motion.span>
    </span>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const lines = [["Three", "minutes", "of", "great", "work."], ["Fifteen", "seconds", "to", "show", "it."]];
  let k = 0;
  return (
    <section className="relative isolate overflow-hidden bg-night text-white min-h-[100svh] flex flex-col">
      <video className="absolute inset-0 -z-10 h-full w-full object-cover object-[60%_30%] opacity-60" src="./videos/hero.mp4" poster="./videos/hero.jpg" autoPlay muted loop playsInline aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#141416_0%,rgba(20,20,22,.75)_45%,rgba(20,20,22,.25)_100%)]" />
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-10 flex-1 flex flex-col justify-end pb-14 sm:pb-20 pt-40">
        <h1 className="display font-extralight text-[46px] leading-[1.04] sm:text-[84px] lg:text-[112px] tracking-[-0.02em]">
          {lines.map((ws, li) => (
            <span key={li} className="block">{ws.map((w) => { const i = k++; return <Word key={w + i} w={w} i={i} reduce={reduce} />; })}</span>
          ))}
        </h1>
        <motion.div initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: 0.7 }}
          className="mt-9 grid gap-8 lg:grid-cols-[minmax(0,600px)_auto] lg:items-end lg:justify-between">
          <p className="text-[18px] sm:text-[20px] leading-[1.55] text-fog">
            Your Art Demo Reel is three minutes long, and it opens from a button halfway down your homepage. People scrolling LinkedIn
            decide in a few seconds. So I cut your own reels into three short clips, each about one thing your team made.
          </p>
          <div className="flex flex-wrap gap-3 display">
            <a href="#clips" className="bg-coral px-7 py-3.5 text-[16px] font-medium text-white hover:bg-[#e84f4f]">Watch the three clips</a>
            <a href="#turn" className="border border-white/40 px-7 py-3.5 text-[16px] text-white hover:border-white">Turn the character</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ClipVideo({ id, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.55 });
  const [muted, setMuted] = useState(true);
  useEffect(() => { const v = ref.current; if (!v) return; if (inView) v.play().catch(() => {}); else v.pause(); }, [inView]);
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden bg-coal">
      <video ref={ref} className="h-full w-full object-cover" src={`./videos/${id}.mp4`} poster={`./videos/${id}.jpg`} muted={muted} loop playsInline preload="metadata" aria-label={label} />
      <button onClick={() => { setMuted((m) => !m); ref.current?.play().catch(() => {}); }}
        className="absolute right-3 top-3 bg-black/70 text-white text-[13px] px-3.5 py-1.5 backdrop-blur hover:bg-black">
        {muted ? "Tap for sound" : "Mute"}
      </button>
    </div>
  );
}

function Clips() {
  return (
    <section id="clips" className="bg-night border-t border-white/5">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10 py-20 sm:py-28">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end mb-12 sm:mb-16">
          <h2 className="display font-extralight text-white text-[42px] sm:text-[68px] leading-[1.02] tracking-[-0.02em]">One clip, one thing you made.</h2>
          <p className="text-[18px] leading-[1.6] text-fog max-w-[540px]">
            Every shot comes from your Art Demo Reel 2024 or your VFX Portfolio 2026. Each clip is under 20 seconds, has words on screen
            for people watching with the sound off, and ends on your logo and wizcorp.jp.
          </p>
        </div>
        <div className="grid gap-16 md:grid-cols-3 md:gap-8">
          {CLIPS.map((c, i) => (
            <article key={c.id} className="flex flex-col">
              <ClipVideo id={c.id} label={`Clip ${i + 1}: ${c.head}`} />
              <h3 className="display mt-6 text-white text-[26px] font-medium leading-[1.15]">{c.head}</h3>
              <dl className="mt-5 space-y-4 text-[16px] leading-[1.55]">
                <div><dt className="text-ash text-[14px]">Post text</dt><dd className="mt-1">{c.post}</dd></div>
                <div>
                  <dt className="text-ash text-[14px]">What&rsquo;s on screen</dt>
                  <dd className="mt-1"><ol className="space-y-1">{c.beats.map((b, j) => (
                    <li key={j} className="flex gap-2.5"><span className="text-coral tabular-nums display">{j + 1}</span><span>{b}</span></li>
                  ))}</ol></dd>
                </div>
                <div><dt className="text-ash text-[14px]">Cut from</dt><dd className="mt-1 tabular-nums">{c.src}</dd></div>
              </dl>
              <a href={`./videos/${c.id}.mp4`} download className="mt-6 self-start text-coral display font-medium hover:underline underline-offset-4">Download the MP4</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const N = 30;
const pad = (n) => String(n).padStart(2, "0");

function Turntable() {
  const reduce = useReducedMotion();
  const [f, setF] = useState(0);
  const [mode, setMode] = useState("R");
  const [touched, setTouched] = useState(false);
  const drag = useRef(null);
  const box = useRef(null);
  const inView = useInView(box, { amount: 0.4 });

  useEffect(() => { // preload both passes
    ["R", "W"].forEach((m) => { for (let i = 0; i < N; i++) { const im = new Image(); im.src = `./turn/${m}${pad(i)}.webp`; } });
  }, []);
  useEffect(() => { // slow idle spin until someone grabs it
    if (reduce || touched || !inView) return;
    const t = setInterval(() => setF((x) => (x + 1) % N), 140);
    return () => clearInterval(t);
  }, [reduce, touched, inView]);

  const onDown = (e) => { setTouched(true); drag.current = { x: e.clientX, f }; e.currentTarget.setPointerCapture(e.pointerId); };
  const onMove = (e) => {
    if (!drag.current) return;
    const w = box.current?.offsetWidth || 600;
    const steps = Math.round(((e.clientX - drag.current.x) / w) * N * 1.2);
    setF((((drag.current.f - steps) % N) + N) % N);
  };
  const onUp = () => { drag.current = null; };
  const onKey = (e) => {
    if (e.key === "ArrowLeft") { setTouched(true); setF((x) => (x + 1) % N); }
    if (e.key === "ArrowRight") { setTouched(true); setF((x) => (x - 1 + N) % N); }
  };

  return (
    <section id="turn" className="bg-coal">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10 py-20 sm:py-28 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:items-center">
        <div className="order-2 lg:order-1">
          <h2 className="display font-extralight text-white text-[42px] sm:text-[68px] leading-[1.02] tracking-[-0.02em]">Turn him around.</h2>
          <p className="mt-6 text-[18px] leading-[1.6] text-fog max-w-[520px]">
            Drag the character to spin him. Then flip to the lines underneath and spin him again. These are the frames from your reel, so
            the two always line up. A page like this lets people play with your work before they even watch.
          </p>
          <div role="group" aria-label="Which version to show" className="mt-8 inline-flex border border-white/15 display text-[15px]">
            {[["R", "Finished look"], ["W", "The lines underneath"]].map(([m, l]) => (
              <button key={m} onClick={() => setMode(m)} aria-pressed={mode === m}
                className={`px-5 py-3 transition-colors ${mode === m ? "bg-coral text-white" : "text-fog hover:text-white"}`}>{l}</button>
            ))}
          </div>
          <p className="mt-4 text-[14px] text-ash">{touched ? "Nice. Try the other version." : "Drag left or right, or use the arrow keys."}</p>
        </div>
        <div className="order-1 lg:order-2">
          <div ref={box} tabIndex={0} onKeyDown={onKey} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
            aria-label="Character turntable. Drag or use arrow keys to rotate."
            className="relative aspect-square w-full select-none touch-pan-y cursor-grab active:cursor-grabbing bg-night overflow-hidden">
            {["R", "W"].map((m) => (
              <img key={m} src={`./turn/${m}${pad(f)}.webp`} alt="" draggable={false}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${mode === m ? "opacity-100" : "opacity-0"}`} />
            ))}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-white/10">
              <div className="h-full bg-coral" style={{ width: `${((f + 1) / N) * 100}%` }} />
            </div>
          </div>
          <p className="mt-3 text-[13px] text-ash">From Art Demo Reel 2024, 0:12 to 0:33.</p>
        </div>
      </div>
    </section>
  );
}

function Who() {
  return (
    <section className="bg-night border-t border-white/5">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10 py-20 sm:py-24 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <h2 className="display font-extralight text-white text-[42px] sm:text-[68px] leading-[1.02] tracking-[-0.02em] max-w-[900px]">Want more like these?</h2>
          <p className="mt-6 text-[18px] leading-[1.6] text-fog max-w-[640px]">
            I&rsquo;m Dhruv Paleja. I&rsquo;ve built websites for five years, edited video for two, and I run ads. I can cut a few short
            clips like these from every reel and game trailer you make, and post them for you.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 display">
          <a href="https://dhruvpaleja.vercel.app" className="bg-coral px-7 py-3.5 text-[16px] font-medium text-white hover:bg-[#e84f4f]">See Dhruv&rsquo;s work</a>
          <a href="https://x.com/dhruvpaleja_19" className="border border-white/40 px-7 py-3.5 text-[16px] text-white hover:border-white">X @dhruvpaleja_19</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-night text-ash border-t border-white/10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-10 py-8 text-[13px] leading-[1.6]">
        Unofficial concept by Dhruv Paleja. Not made by, endorsed by, or affiliated with Wizcorp Inc. or Keywords Studios. All footage,
        the logo and game art belong to Wizcorp and are used here only to show the idea. Nothing on this page sells anything or collects data.
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ lerp: 0.12 });
    let id; const raf = (t) => { l.raf(t); id = requestAnimationFrame(raf); }; id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); l.destroy(); };
  }, []);
  return (
    <>
      <Strip />
      <div className="pt-7">
        <Header />
        <Hero />
        <Clips />
        <Turntable />
        <Who />
        <Footer />
      </div>
    </>
  );
}
