import { useCallback, useEffect, useRef, useState } from 'react';
import { IconArrow } from './icons';

export type Slide = {
  id: string;
  eyebrow: string;
  title: string;
  /** Parte del título en cursiva (acento) */
  accent: string;
  text: string;
  cta: string;
  ctaHref: string;
  treatment?: string;
  tone: 'blush' | 'sage' | 'cream';
  alt: string;
  pos: string;
  img: { src: string; srcset: string; width: number; height: number };
};

interface Props {
  slides: Slide[];
  interval?: number;
}

const TONES = {
  blush: { bg: 'bg-blush-100', from: 'from-blush-100' },
  sage: { bg: 'bg-sage-50', from: 'from-sage-50' },
  cream: { bg: 'bg-cream', from: 'from-cream' },
} as const;

/**
 * Portada a pantalla completa.
 * Avanza solo, con swipe en celular y con las flechas del teclado. Indicadores centrados dentro de la portada.
 */
export default function HeroSlider({ slides, interval = 6500 }: Props) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const startX = useRef<number | null>(null);
  const n = slides.length;

  const go = useCallback((i: number) => setActive(((i % n) + n) % n), [n]);

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const onVis = () => setPaused(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    const t = window.setTimeout(() => go(active + 1), interval);
    return () => window.clearTimeout(t);
  }, [active, paused, reduced, interval, go]);

  const onPointerUp = (e: React.PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 45) go(active + (dx < 0 ? 1 : -1));
  };

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label="Tratamientos destacados"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(active + 1);
        if (e.key === 'ArrowLeft') go(active - 1);
      }}
    >
      {/* Slides apilados en la misma celda: altura de pantalla completa, sin saltos */}
      <div
        className="grid min-h-[calc(100svh-164px)] touch-pan-y select-none overflow-hidden md:min-h-[calc(100svh-200px)] xl:min-h-[calc(100svh-262px)]"
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (startX.current = null)}
      >
        {slides.map((s, i) => {
          const on = i === active;
          const tone = TONES[s.tone];
          const reveal = on ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0';
          return (
            <article
              key={s.id}
              role="group"
              aria-roledescription="diapositiva"
              aria-label={`${i + 1} de ${n}: ${s.eyebrow}`}
              aria-hidden={!on}
              inert={!on}
              className={`col-start-1 row-start-1 flex flex-col transition-opacity duration-[900ms] ease-out lg:grid lg:grid-cols-2 ${tone.bg} ${
                on ? 'z-10 opacity-100' : 'z-0 opacity-0'
              }`}
            >
              {/* Imagen */}
              <div className="relative min-h-[28svh] flex-1 overflow-hidden lg:order-last lg:min-h-0">
                <img
                  src={s.img.src}
                  srcSet={s.img.srcset}
                  sizes="(min-width:1024px) 50vw, 100vw"
                  width={s.img.width}
                  height={s.img.height}
                  alt={s.alt}
                  draggable={false}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  decoding="async"
                  style={{ objectPosition: s.pos }}
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[7000ms] ease-out ${
                    on && !reduced ? 'scale-100' : 'scale-[1.06]'
                  }`}
                />
                <div
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t to-transparent lg:inset-y-0 lg:left-0 lg:right-auto lg:h-auto lg:w-32 lg:bg-gradient-to-r ${tone.from}`}
                />
              </div>

              {/* Texto: alineado con el contenedor del resto de la página */}
              <div className="flex flex-col justify-center px-6 pb-16 pt-2 sm:px-10 sm:pb-20 lg:py-10 lg:pb-16 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:pr-12">
                <p className={`eyebrow transition-all delay-200 duration-700 ${reveal}`}>{s.eyebrow}</p>
                <h2
                  className={`mt-4 text-[2.5rem] leading-[1.02] transition-all delay-300 duration-700 sm:text-6xl 2xl:text-[5.25rem] ${reveal}`}
                >
                  {s.title} <em>{s.accent}</em>
                </h2>
                <p
                  className={`mt-4 max-w-md text-base text-sage-800 transition-all delay-[400ms] duration-700 sm:mt-6 sm:text-lg ${reveal}`}
                >
                  {s.text}
                </p>
                <div className={`mt-7 flex flex-col gap-3 transition-all delay-500 duration-700 sm:mt-9 sm:flex-row ${reveal}`}>
                  <a href={s.ctaHref} data-booking data-treatment={s.treatment} className="btn btn-primary">
                    {s.cta} <IconArrow size={18} />
                  </a>
                  <a href="#tratamientos" className="btn btn-outline hidden bg-white/40 sm:inline-flex">
                    Ver tratamientos
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Indicadores: centrados, dentro de la portada */}
      <div
        role="tablist"
        aria-label="Elegir diapositiva"
        className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full bg-white/70 px-3 py-1 backdrop-blur-md sm:bottom-8"
      >
        {slides.map((s, i) => {
          const on = i === active;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={on}
              aria-label={`Ir a: ${s.eyebrow}`}
              onClick={() => go(i)}
              className="group flex h-7 items-center px-1"
            >
              <span
                className={`relative block h-[3px] overflow-hidden rounded-full bg-sage-200 transition-all duration-500 ${
                  on ? 'w-10' : 'w-4 group-hover:bg-sage-500'
                }`}
              >
                {on && (
                  <span
                    key={`${active}-${paused}`}
                    className="absolute inset-y-0 left-0 rounded-full bg-sage-800"
                    style={{
                      width: reduced || paused ? '100%' : undefined,
                      animation: reduced || paused ? undefined : `slider-progress ${interval}ms linear forwards`,
                    }}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
