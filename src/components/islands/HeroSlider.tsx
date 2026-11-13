import { useCallback, useEffect, useRef, useState } from 'react';

export type SlideImg = { src: string; srcset: string; width: number; height: number };

export type Slide = {
  id: string;
  /** Línea pequeña sobre el título (mayúsculas espaciadas) */
  kicker: string;
  /** Palabra principal del afiche */
  title: string;
  /** Palabra en cursiva, en su propia línea debajo del título */
  script: string;
  /** Texto dentro del recuadro */
  badge: string;
  /** Destino del clic (ancla del tratamiento) */
  href: string;
  alt: string;
  /** object-position en escritorio / móvil */
  pos: string;
  posMobile: string;
  /** 'dark' = texto marrón/dorado sobre velo marfil · 'light' = texto blanco sobre velo marrón */
  theme: 'dark' | 'light';
  /** Foto a todo el ancho (escritorio, y móvil si no hay imgMobile) */
  img: SlideImg;
  /** Foto vertical opcional para celular/tablet (4:5) */
  imgMobile?: SlideImg;
};

interface Props {
  slides: Slide[];
  interval?: number;
}

/** Colores del texto según el tema del banner (tokens de global.css) */
const THEME = {
  dark: {
    veil: 'hero-veil-dark',
    kicker: 'text-graphite-700',
    title: 'text-gold-800',
    script: 'text-gold-600',
    badge: 'border-gold-600/50 bg-white/60 text-gold-800',
    cta: 'text-ink',
    dot: 'bg-ink/25 group-hover:bg-ink/60',
    dotOn: 'bg-ink',
  },
  light: {
    veil: 'hero-veil-light',
    kicker: 'text-white/90 hero-text-shadow',
    title: 'text-white hero-text-shadow',
    script: 'text-gold-200 hero-text-shadow',
    badge: 'border-white/60 bg-white/10 text-white',
    cta: 'text-white hero-text-shadow',
    dot: 'bg-white/40 group-hover:bg-white/75',
    dotOn: 'bg-white',
  },
} as const;

/**
 * Portada tipo afiche de campaña: foto completa a todo el ancho + tipografía editorial.
 * Todo el afiche es clicable. Avanza solo, con swipe, flechas y teclado.
 */
export default function HeroSlider({ slides, interval = 6000 }: Props) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const startX = useRef<number | null>(null);
  const moved = useRef(false);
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
    if (Math.abs(dx) > 45) {
      moved.current = true;
      go(active + (dx < 0 ? 1 : -1));
    }
  };

  const activeTheme = THEME[slides[active]?.theme ?? 'dark'];

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label="Campañas destacadas"
      className="group/hero relative mx-auto max-w-[1720px] lg:px-[3%]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(active + 1);
        if (e.key === 'ArrowLeft') go(active - 1);
      }}
    >
      {/*
        Alto del banner: 4:5 en celular, 16:10 en tablet, 2.86:1 en escritorio (máx. 600px).
        La foto llena todo el recuadro (object-fit: cover).
      */}
      <div
        className="relative grid aspect-[4/5] touch-pan-y select-none overflow-hidden bg-gold-100 sm:aspect-[16/10] lg:aspect-[2.86/1] lg:max-h-[600px] lg:w-full"
        onPointerDown={(e) => {
          startX.current = e.clientX;
          moved.current = false;
        }}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (startX.current = null)}
      >
        {slides.map((s, i) => {
          const on = i === active;
          const t = THEME[s.theme];
          const reveal = on ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0';
          return (
            <a
              key={s.id}
              href={s.href}
              role="group"
              aria-roledescription="diapositiva"
              aria-label={`${i + 1} de ${n}: ${s.title} ${s.script}. ${s.badge}`}
              aria-hidden={!on}
              tabIndex={on ? 0 : -1}
              onClick={(e) => moved.current && e.preventDefault()}
              draggable={false}
              className={`relative col-start-1 row-start-1 block overflow-hidden transition-opacity duration-[900ms] ease-out ${
                on ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
              }`}
            >
              {/* Foto completa a todo el ancho */}
              <picture>
                {s.imgMobile && <source media="(max-width: 1023px)" srcSet={s.imgMobile.srcset} sizes="100vw" />}
                <img
                  src={s.img.src}
                  srcSet={s.img.srcset}
                  sizes="(min-width:1720px) 1620px, (min-width:1024px) 94vw, 100vw"
                  width={s.img.width}
                  height={s.img.height}
                  alt={s.alt}
                  draggable={false}
                  loading="eager"
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  decoding="async"
                  style={{ ['--pos' as string]: s.pos, ['--pos-m' as string]: s.posMobile }}
                  className={`absolute inset-0 h-full w-full object-cover [object-position:var(--pos-m)] lg:[object-position:var(--pos)] transition-transform duration-[6000ms] ease-out ${
                    on && !reduced ? 'scale-100' : 'scale-[1.03]'
                  }`}
                />
              </picture>

              {/* Velo suave para que el texto se lea (abajo en móvil, a la izquierda en escritorio) */}
              <div aria-hidden="true" className={`absolute inset-0 ${t.veil}`} />

              {/*
                Texto del afiche. Estructura fija, igual en todas las campañas:
                etiqueta (Montserrat) → título (Cormorant Garamond, mayúsculas espaciadas)
                → palabra en cursiva (Playfair Italic, en su propia línea) → recuadro → "Click aquí".
                Proporción tomada de las tarjetas de "Promociones del mes" (cursiva ≈ 0.8 × título)
                y con interlineado holgado para que las dos líneas nunca se monten.
              */}
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-6 pb-14 text-center sm:pb-16 lg:inset-y-0 lg:left-[5%] lg:right-auto lg:w-[40%] lg:justify-center lg:pb-0">
                <p className={`font-montserrat text-[10px] font-medium uppercase tracking-[0.3em] transition-all delay-150 duration-700 sm:text-[12px] ${t.kicker} ${reveal}`}>
                  {s.kicker}
                </p>
                <p
                  className={`mt-3 font-hero text-[clamp(2.1rem,9.5vw,2.6rem)] font-medium uppercase leading-[1.1] tracking-[0.12em] transition-all delay-200 duration-700 sm:text-[3rem] lg:mt-4 lg:text-[clamp(2.6rem,3.3vw,3.5rem)] ${t.title} ${reveal}`}
                >
                  {s.title}
                </p>
                <p
                  className={`mt-1 px-[0.08em] font-script text-[clamp(1.6rem,7.2vw,2.05rem)] font-normal italic lowercase leading-[1.2] transition-all delay-300 duration-700 sm:text-[2.4rem] lg:text-[clamp(2rem,2.6vw,2.75rem)] ${t.script} ${reveal}`}
                >
                  {s.script}
                </p>
                <p
                  className={`mt-4 rounded-full border px-5 py-1.5 font-montserrat text-[10px] font-medium uppercase tracking-[0.2em] backdrop-blur-[2px] transition-all delay-[400ms] duration-700 sm:mt-5 sm:text-[12px] lg:mt-6 lg:whitespace-nowrap lg:px-6 lg:py-2 lg:text-[13px] ${t.badge} ${reveal}`}
                >
                  {s.badge}
                </p>
                <p
                  className={`mt-4 flex items-center gap-2 font-sans text-[12px] uppercase tracking-[0.08em] transition-all delay-500 duration-700 sm:mt-5 sm:text-[13px] lg:mt-6 ${t.cta} ${reveal}`}
                >
                  Click <strong className="font-bold">aquí</strong> para ver más
                  <svg width="12" height="14" viewBox="0 0 16 18" aria-hidden="true" fill="currentColor"><path d="M0 0l16 9-16 9z" /></svg>
                </p>
              </div>
            </a>
          );
        })}

        {/* Flechas */}
        {(['prev', 'next'] as const).map((dir) => (
          <button
            key={dir}
            type="button"
            aria-label={dir === 'prev' ? 'Anterior' : 'Siguiente'}
            onClick={() => go(active + (dir === 'prev' ? -1 : 1))}
            className={`absolute top-1/2 z-20 hidden h-16 w-12 -translate-y-1/2 place-items-center text-white opacity-90 drop-shadow-[0_2px_4px_rgba(43,32,23,0.5)] transition-all hover:scale-110 hover:opacity-100 sm:grid ${
              dir === 'prev' ? 'left-3' : 'right-3'
            }`}
          >
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={dir === 'prev' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
            </svg>
          </button>
        ))}

        {/* Indicadores */}
        <div role="tablist" aria-label="Elegir campaña" className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 sm:bottom-6">
          {slides.map((s, i) => {
            const on = i === active;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={on}
                aria-label={`Ir a: ${s.title} ${s.script}`}
                onClick={() => go(i)}
                className="group flex h-7 items-center px-1"
              >
                <span
                  className={`relative block h-[3px] overflow-hidden rounded-full transition-all duration-500 ${
                    on ? `w-10 ${activeTheme.dot.split(' ')[0]}` : `w-4 ${activeTheme.dot}`
                  }`}
                >
                  {on && (
                    <span
                      key={`${active}-${paused}`}
                      className={`absolute inset-y-0 left-0 rounded-full ${activeTheme.dotOn}`}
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
    </div>
  );
}
