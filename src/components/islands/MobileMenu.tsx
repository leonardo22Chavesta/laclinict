import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { IconClose, IconMenu, IconArrow } from './icons';

interface Props {
  items: { label: string; href: string }[];
  phone: string;
  phoneHref: string;
  waHref: string;
  logoSrc: string;
}

/**
 * Menú móvil a pantalla completa.
 * Se monta en <body> mediante un portal: el header usa backdrop-blur, que convierte al header en el
 * "containing block" de cualquier elemento fixed y dejaba el panel atrapado en 76px de alto.
 */
export default function MobileMenu({ items, phone, phoneHref, waHref, logoSrc }: Props) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const panel = (
    <div
      id="mobile-nav"
      role="dialog"
      aria-modal="true"
      aria-label="Menú principal"
      className="fixed inset-0 z-[70] flex h-dvh flex-col bg-paper"
    >
      <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-graphite-100 px-4 sm:px-6">
        <img src={logoSrc} alt="LaClinic" width={134} height={44} className="h-[44px] w-auto" />
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="-mr-2 grid h-11 w-11 place-items-center rounded-lg text-ink hover:bg-graphite-50"
          aria-label="Cerrar menú"
          autoFocus
        >
          <IconClose size={26} />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-4 sm:px-6">
        <ol className="divide-y divide-graphite-100">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-4 font-display text-[1.9rem] leading-tight text-ink"
              >
                <span className="flex items-center gap-4">
                  <span className="h-1.5 w-1.5 rotate-45 bg-blush-500" aria-hidden="true" />
                  {item.label}
                </span>
                <IconArrow size={20} className="text-graphite-700" />
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="grid shrink-0 gap-3 border-t border-graphite-100 bg-cream px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5 sm:px-6">
        <a href={waHref} data-booking onClick={() => setOpen(false)} className="btn btn-primary w-full">
          Reservar cita
        </a>
        <a href={phoneHref} className="btn btn-outline w-full bg-paper">
          Llamar {phone}
        </a>
      </div>
    </div>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="-mr-2 grid h-11 w-11 place-items-center rounded-lg text-ink hover:bg-graphite-50"
        aria-label="Abrir menú"
        aria-expanded={open}
        aria-controls="mobile-nav"
      >
        <IconMenu size={28} />
      </button>
      {mounted && open && createPortal(panel, document.body)}
    </>
  );
}
