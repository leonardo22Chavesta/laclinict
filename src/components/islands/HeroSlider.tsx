import { useCallback, useEffect, useRef, useState } from 'react';

export type Slide = {
  id: string;
  /** Línea pequeña sobre el título (mayúsculas espaciadas) */
  kicker: string;
  /** Palabra grande del afiche */
  title: string;
  /** Palabra en cursiva que se superpone al título */
  script: string;
  /** Texto dentro del recuadro claro */
  badge: string;
  /** Destino del clic (ancla del tratamiento) */
  href: string;
  alt: string;
  /** object-position en escritorio / móvil */
  pos: string;
  posMobile: string;
  /** Fondo del afiche (color o degradado CSS; se funde con la foto) */
  tone: string;
  img: { src: string; srcset: string; width: number; height: number };
};

interface Props {
  slides: Slide[];
  interval?: number;
}

/**
 * Portada tipo afiche de campaña: foto de modelo + tipografía editorial grande.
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
      <div
        className="relative grid touch-pan-y select-none overflow-hidden lg:aspect-[2.86/1] lg:max-h-[600px] lg:w-full"
        onPointerDown={(e) => {
          startX.current = e.clientX;
          moved.current = false;
        }}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (startX.current = null)}
      >
        {slides.map((s, i) => {
          const on = i === active;
          const reveal = on ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0';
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
              className={`relative col-start-1 row-start-1 flex flex-col overflow-hidden transition-opacity lg:block duration-[900ms] ease-out ${
                on ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
              }`}
              style={{ background: s.tone }}
            >
              {/*
                Foto arriba en móvil y a la derecha en escritorio. Se funde con el dorado
                con una transición larga y gradual (máscara en .hero-photo), sin línea de corte,
                y los blancos de la foto toman el tono del fondo (mix-blend multiply).
              */}
              <div className="hero-photo relative aspect-[3/2] w-full shrink-0 overflow-hidden lg:absolute lg:inset-y-0 lg:left-[36%] lg:right-0 lg:aspect-auto lg:w-auto">
                <img
                  src={s.img.src}
                  srcSet={s.img.srcset}
                  sizes="(min-width:1024px) 64vw, 100vw"
                  width={s.img.width}
                  height={s.img.height}
                  alt={s.alt}
                  draggable={false}
                  loading="eager"
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  decoding="async"
                  style={{ ['--pos' as string]: s.pos, ['--pos-m' as string]: s.posMobile }}
                  className={`h-full w-full object-cover mix-blend-multiply [object-position:var(--pos-m)] lg:[object-position:var(--pos)] transition-transform duration-[6000ms] ease-out ${
                    on && !reduced ? 'scale-100' : 'scale-[1.03]'
                  }`}
                />
              </div>

              {/* Texto del afiche */}
              <div className="relative flex flex-1 flex-col items-center justify-center px-6 pb-14 pt-2 text-center text-ink lg:absolute lg:inset-y-0 lg:left-[6%] lg:right-auto lg:w-[44%] lg:p-0">
                {/*
                  Estructura fija, igual en todas las campañas (mismos espacios entre líneas):
                  etiqueta (Montserrat) → título (Bodoni Moda Italic, rosado) → palabra en cursiva
                  (Playfair Italic, dorado) → recuadro (Montserrat) → "Click aquí".
                  El título tiene interlineado amplio para que las tildes (BÓTOX) no choquen.
                */}
                <p className={`font-montserrat text-[11px] font-medium uppercase tracking-[0.3em] text-ink transition-all delay-150 duration-700 sm:text-[12px] lg:text-[min(0.95vw,0.9rem)] ${reveal}`}>
                  {s.kicker}
                </p>
                <p
                  className={`text-gold-sweep mt-3 px-[0.1em] font-poster font-semibold italic text-[clamp(2.6rem,10.5vw,4.2rem)] uppercase leading-[1.2] lg:mt-[1vw] lg:text-[min(5.6vw,6.2rem)] tracking-[0.01em] transition-all delay-200 duration-700 ${reveal}`}
                >
                  {s.title}
                </p>
                <p
                  className={`px-[0.08em] font-script text-[clamp(2.4rem,9.5vw,3.8rem)] font-normal italic lowercase leading-[1.05] text-graphite-900 lg:text-[min(5vw,5.6rem)] transition-all delay-300 duration-700 ${reveal}`}
                >
                  {s.script}
                </p>
                <p
                  className={`mt-6 rounded-full bg-gradient-to-r from-bronze to-[#a8834a] px-5 py-2 font-montserrat text-[11px] font-medium uppercase tracking-[0.2em] text-white shadow-[0_4px_14px_rgba(124,100,64,0.3)] transition-all delay-[400ms] duration-700 sm:px-6 sm:text-[14px] lg:mt-[1.8vw] lg:whitespace-nowrap lg:px-[2vw] lg:py-[0.6vw] lg:text-[min(1.15vw,1.2rem)] lg:tracking-[0.18em] ${reveal}`}
                >
                  {s.badge}
                </p>
                <p
                  className={`mt-6 flex items-center gap-2 font-sans text-[13px] uppercase tracking-[0.06em] text-ink transition-all delay-500 duration-700 sm:text-[14px] lg:mt-[1.8vw] lg:text-[min(1.1vw,1.1rem)] ${reveal}`}
                >
                  Click <strong className="font-bold">aquí</strong> para ver más
                  <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true" fill="currentColor"><path d="M0 0l16 9-16 9z" /></svg>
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
            className={`absolute top-1/2 z-20 hidden h-16 w-12 -translate-y-1/2 place-items-center text-white opacity-90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)] transition-all hover:scale-110 hover:opacity-100 sm:grid ${
              dir === 'prev' ? 'left-3' : 'right-3'
            }`}
          >
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
                  className={`relative block h-[3px] overflow-hidden rounded-full bg-ink/25 transition-all duration-500 ${
                    on ? 'w-10' : 'w-4 group-hover:bg-ink/60'
                  }`}
                >
                  {on && (
                    <span
                      key={`${active}-${paused}`}
                      className="absolute inset-y-0 left-0 rounded-full bg-ink"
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
