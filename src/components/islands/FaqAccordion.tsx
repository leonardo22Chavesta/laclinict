import { useId, useState } from 'react';
import { IconPlus } from './icons';

interface Props {
  items: { q: string; a: string }[];
}

/** Acordeón accesible. Todas las respuestas están en el HTML (SEO), solo se colapsan visualmente. */
export default function FaqAccordion({ items }: Props) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <div className="grid gap-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${uid}-b${i}`;
        const panelId = `${uid}-p${i}`;
        return (
          <div
            key={item.q}
            className={`rounded-2xl border transition-colors duration-300 ${
              isOpen ? 'border-graphite-200 bg-white' : 'border-graphite-100 bg-white/60 hover:bg-white'
            }`}
          >
            <h3 className="m-0 font-sans text-base">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center gap-5 px-6 py-5 text-left sm:px-7"
              >
                <span className="flex-1 text-[1.0625rem] font-medium leading-snug text-ink sm:text-lg">{item.q}</span>
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg transition-all duration-300 ${
                    isOpen ? 'rotate-45 bg-graphite-800 text-white' : 'bg-graphite-50 text-ink'
                  }`}
                >
                  <IconPlus size={18} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl px-6 pb-6 text-graphite-700 sm:px-7">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
