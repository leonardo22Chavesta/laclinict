import { useEffect, useRef, useState, type FormEvent } from 'react';
import { IconClose, IconWhatsapp } from './icons';

type Group = { label: string; options: string[] };

interface Props {
  whatsapp: string;
  groups: Group[];
}

/**
 * Modal de agendamiento.
 * Se abre desde cualquier elemento con `data-booking` (opcional: data-treatment="Nombre").
 * Sin backend: compone un mensaje y abre WhatsApp con los datos del paciente.
 */
export default function BookingModal({ whatsapp, groups }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [treatment, setTreatment] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const trigger = (e.target as HTMLElement).closest<HTMLElement>('[data-booking]');
      if (!trigger) return;
      e.preventDefault();
      setTreatment(trigger.dataset.treatment ?? '');
      setSent(false);
      ref.current?.showModal();
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const close = () => ref.current?.close();

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = [
      'Hola LaClinic, quiero agendar una evaluación.',
      `• Nombre: ${f.get('name')}`,
      `• Teléfono: ${f.get('phone')}`,
      `• Tratamiento de interés: ${f.get('treatment') || 'Necesito orientación'}`,
      `• Horario preferido: ${f.get('slot')}`,
      f.get('notes') ? `• Comentario: ${f.get('notes')}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    setSent(true);
  };

  const field =
    'mt-1.5 block w-full rounded-lg border border-graphite-200 bg-white px-4 py-3 text-[15px] text-ink placeholder:text-graphite-700/70 focus:border-graphite-800 focus:outline-none focus:ring-1 focus:ring-graphite-800';
  const label = 'block text-sm text-graphite-800';

  return (
    <dialog
      ref={ref}
      aria-labelledby="booking-title"
      onClick={(e) => e.target === ref.current && close()}
      className="m-auto w-[min(100%-2rem,560px)] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl border-0 bg-paper p-0 shadow-[0_30px_80px_-20px_rgba(30,36,31,0.35)] text-ink backdrop:bg-ink/60 backdrop:backdrop-blur-[2px]"
    >
      <div className="relative border-b border-graphite-200 px-6 pb-5 pt-6 sm:px-8">
        <p className="text-[13px] tracking-[0.08em] text-graphite-700">Evaluación médica</p>
        <h2 id="booking-title" className="mt-1 text-[1.75rem] font-light sm:text-3xl">
          Agenda tu cita en LaClinic
        </h2>
        <p className="mt-2 text-[15px] text-graphite-700">
          Déjanos tus datos y te confirmamos el horario por WhatsApp en minutos.
        </p>
        <button
          type="button"
          onClick={close}
          className="absolute right-4 top-4 rounded-lg p-2 text-ink hover:bg-graphite-50"
          aria-label="Cerrar"
        >
          <IconClose />
        </button>
      </div>

      {sent ? (
        <div className="px-6 py-10 text-center sm:px-8">
          <p className="text-2xl font-light">¡Gracias! Ya casi está.</p>
          <p className="mx-auto mt-3 max-w-sm text-graphite-700">
            Abrimos WhatsApp con tu mensaje listo. Solo presiona <strong className="text-ink">enviar</strong> y
            nuestro equipo te responderá para confirmar tu cita.
          </p>
          <button type="button" onClick={close} className="btn btn-outline mt-8">
            Cerrar
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="grid gap-5 px-6 py-6 sm:grid-cols-2 sm:px-8 sm:py-7">
          <div className="sm:col-span-2">
            <label htmlFor="bk-name" className={label}>Nombre completo</label>
            <input id="bk-name" name="name" required autoComplete="name" className={field} placeholder="Tu nombre" />
          </div>
          <div>
            <label htmlFor="bk-phone" className={label}>Celular</label>
            <input
              id="bk-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              inputMode="tel"
              pattern="[0-9 +()-]{7,}"
              className={field}
              placeholder="9XX XXX XXX"
            />
          </div>
          <div>
            <label htmlFor="bk-slot" className={label}>Horario preferido</label>
            <select id="bk-slot" name="slot" className={field} defaultValue="Mañana">
              <option>Mañana</option>
              <option>Tarde</option>
              <option>Noche</option>
              <option>Sábado</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="bk-treatment" className={label}>¿Qué te gustaría mejorar?</label>
            <select
              id="bk-treatment"
              name="treatment"
              className={field}
              value={treatment}
              onChange={(e) => setTreatment(e.target.value)}
            >
              <option value="">No estoy segura/o — quiero orientación médica</option>
              {groups.map((g) => (
                <optgroup key={g.label} label={g.label}>
                  {g.options.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="bk-notes" className={label}>
              Comentario <span className="text-graphite-700">(opcional)</span>
            </label>
            <textarea id="bk-notes" name="notes" rows={2} className={field} placeholder="Cuéntanos brevemente qué te preocupa" />
          </div>
          <div className="sm:col-span-2">
            <button type="submit" className="btn btn-primary w-full">
              <IconWhatsapp size={20} /> Confirmar por WhatsApp
            </button>
            <p className="mt-3 text-center text-xs text-graphite-700">
              Tus datos se usan solo para gestionar tu cita. Sin spam.
            </p>
          </div>
        </form>
      )}
    </dialog>
  );
}
