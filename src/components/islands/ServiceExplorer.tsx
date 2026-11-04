import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { IconArrow } from './icons';

export type Img = { src: string; srcset: string; width: number; height: number };

export type ExplorerService = {
  slug: string;
  name: string;
  concern: string;
  benefit: string;
  tags: string[];
  img: Img;
};

export type ExplorerCategory = {
  id: string;
  code: string;
  label: string;
  title: string;
  intro: string;
  services: ExplorerService[];
};

// Clases literales para que Tailwind las detecte
const SM_SPAN: Record<number, string> = { 1: 'sm:col-span-1', 2: 'sm:col-span-2' };
const LG_SPAN: Record<number, string> = { 1: 'lg:col-span-1', 2: 'lg:col-span-2', 3: 'lg:col-span-3' };

interface Props {
  categories: ExplorerCategory[];
  waBase: string;
}

/**
 * Explorador de tratamientos por categoría (tabs ARIA).
 * Todos los paneles se renderizan en el HTML (SSR) para SEO; solo se ocultan con `hidden`.
 */
export default function ServiceExplorer({ categories, waBase }: Props) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const root = useRef<HTMLDivElement>(null);

  // Enlaces profundos: #cat-<id> abre esa categoría (menú, accesos rápidos);
  // #<slug> abre la categoría del tratamiento y lo enfoca (buscador del header).
  useEffect(() => {
    const sync = () => {
      const hash = decodeURIComponent(location.hash.slice(1));
      if (!hash) return;
      const m = hash.match(/^cat-(.+)$/);
      if (m) {
        const i = categories.findIndex((c) => c.id === m[1]);
        if (i < 0) return;
        setActive(i);
        root.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      const i = categories.findIndex((c) => c.services.some((s) => s.slug === hash));
      if (i < 0) return;
      setActive(i);
      requestAnimationFrame(() =>
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'center' }),
      );
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, [categories]);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = categories.length;
    let next = -1;
    if (e.key === 'ArrowRight') next = (i + 1) % n;
    if (e.key === 'ArrowLeft') next = (i - 1 + n) % n;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div ref={root} className="scroll-mt-28">
      <div className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0">
        <div
          role="tablist"
          aria-label="Categorías de tratamientos"
          className="mx-auto flex w-max gap-1 rounded-xl bg-cream p-1.5"
        >
          {categories.map((c, i) => {
            const sel = i === active;
            return (
              <button
                key={c.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                id={`tab-${c.id}`}
                role="tab"
                type="button"
                aria-selected={sel}
                aria-controls={`panel-${c.id}`}
                tabIndex={sel ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={`shrink-0 rounded-lg px-5 py-2.5 text-[15px] transition-all duration-300 sm:px-7 ${
                  sel ? 'bg-white text-ink shadow-[0_1px_3px_rgba(30,36,31,0.08)]' : 'text-graphite-700 hover:text-ink'
                }`}
              >
                {c.label}
                <span className="ml-1.5 text-[13px] text-graphite-700">{c.services.length}</span>
              </button>
            );
          })}
        </div>
      </div>

      {categories.map((c, i) => (
        <section
          key={c.id}
          id={`panel-${c.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${c.id}`}
          hidden={i !== active}
          className="pt-14"
        >
          <div className="mx-auto max-w-2xl text-center">
            <h3 className="text-4xl sm:text-5xl">{c.title}</h3>
            <p className="mt-4 text-graphite-700">{c.intro}</p>
          </div>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {c.services.map((s) => (
              <li key={s.slug} id={s.slug} className="group">
                <article className="grid h-full grid-cols-[96px_1fr] gap-4 rounded-2xl border border-graphite-100 bg-white p-3 transition-colors duration-300 hover:border-graphite-200 sm:flex sm:flex-col sm:gap-0">
                  <div className="relative aspect-square self-start overflow-hidden rounded-xl bg-graphite-100">
                    <img
                      src={s.img.src}
                      srcSet={s.img.srcset}
                      sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 192px"
                      width={s.img.width}
                      height={s.img.height}
                      loading="lazy"
                      decoding="async"
                      alt={`${s.name} en LaClinic: ${s.concern.toLowerCase()}`}
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col py-1 pr-2 sm:px-3 sm:pb-3 sm:pt-6">
                    <p className="text-[13px] text-graphite-700">{s.concern}</p>
                    <h4 className="mt-1.5 text-2xl sm:text-[1.75rem]">{s.name}</h4>
                    <p className="mt-2 flex-1 text-[15px] text-graphite-700 sm:mt-3">{s.benefit}</p>
                    <ul className="mt-5 hidden flex-wrap gap-2 sm:flex" aria-label="Características">
                      {s.tags.map((t) => (
                        <li key={t} className="rounded-md bg-graphite-50 px-2.5 py-1 text-[13px] text-graphite-800">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={`${waBase}${encodeURIComponent(`Hola LaClinic, quiero información sobre ${s.name}.`)}`}
                      data-booking
                      data-treatment={s.name}
                      className="link-soft mt-4 self-start sm:mt-6"
                    >
                      Consultar <IconArrow size={16} />
                    </a>
                  </div>
                </article>
              </li>
            ))}
            {/* Tarjeta de orientación: completa la última fila del grid */}
            <li
              className={`flex flex-col justify-between gap-6 rounded-2xl bg-blush-100 p-7 sm:p-9 ${SM_SPAN[2 - (c.services.length % 2)]} ${
                LG_SPAN[3 - (c.services.length % 3)]
              }`}
            >
              <div>
                <p className="eyebrow">Orientación médica</p>
                <p className="mt-4 max-w-md font-display text-3xl leading-tight">
                  ¿No sabes por dónde empezar? <em className="accent">Te orientamos</em> en tu primera cita.
                </p>
              </div>
              <a
                href={`${waBase}${encodeURIComponent('Hola LaClinic, necesito orientación para elegir un tratamiento.')}`}
                data-booking
                className="btn btn-primary self-start"
              >
                Reservar evaluación <IconArrow size={18} />
              </a>
            </li>
          </ul>
        </section>
      ))}
    </div>
  );
}
