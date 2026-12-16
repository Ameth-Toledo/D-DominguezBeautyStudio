import { useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, BatteryFull, CheckCheck, Clock, MapPin, Mic, Plus, Signal, Smile, Wifi } from 'lucide-react'
import { FaInstagram, FaWhatsapp } from 'react-icons/fa6'
import { useReveal } from '../../../shared/hooks/useReveal'
import { services } from '../data'
import { site } from '../site'

const whens = ['Esta semana', 'La próxima semana', 'Este mes']

const chip =
  'cursor-pointer rounded-full border border-white/40 px-5 py-2.5 text-sm font-medium transition-[background-color,color,border-color] hover:border-white peer-checked:border-white peer-checked:bg-white peer-checked:text-secondary peer-focus-visible:ring-4 peer-focus-visible:ring-white/40 sm:text-base'

function Contact() {
  const root = useRef<HTMLElement>(null)
  const [name, setName] = useState('')
  const [service, setService] = useState<string>(services[0].title)
  const [when, setWhen] = useState(whens[0])
  const [note, setNote] = useState('')
  const [missing, setMissing] = useState(false)
  useReveal(root)

  const phone = site.whatsapp.replace(/\D/g, '')

  // El mismo texto se ve en el chat y se envía por WhatsApp
  const message = [
    `Hola, soy ${name.trim() || '…'}. Quiero agendar ${service.toLowerCase()} ${when.toLowerCase()}.`,
    note.trim(),
  ]
    .filter(Boolean)
    .join('\n')

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!phone) {
      setMissing(true)
      return
    }
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener')
  }

  return (
    <section id="contacto" ref={root} className="relative isolate overflow-hidden bg-gradient-to-br from-secondary to-plum px-6 py-28 text-white sm:px-12 sm:py-40">
      <img src="/assets/gallery/g5.webp" alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-20 mix-blend-soft-light" />
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1fr_19rem] lg:gap-24">
        <form onSubmit={onSubmit}>
          <p data-fade className="text-xs font-medium tracking-[0.25em] text-primary uppercase">Contacto</p>
          <h2 data-split className="mt-4 text-5xl leading-[0.95] font-bold tracking-tight sm:text-7xl">
            Escríbenos
          </h2>
          <p data-fade className="font-serif text-4xl leading-tight text-primary italic sm:text-6xl">como a una amiga</p>

          <div data-fade className="mt-10">
            <label htmlFor="c-name" className="text-xs font-medium tracking-[0.25em] text-primary uppercase"><b className="mr-2 font-serif text-base tracking-normal italic">01</b>Tu nombre</label>
            <input
              id="c-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
              placeholder="María López"
              className="mt-2 w-full border-0 border-b-2 border-white/40 bg-transparent pb-2 text-2xl text-white outline-none transition-colors placeholder:text-white/40 focus:border-white"
            />
          </div>

          <fieldset data-fade className="mt-8">
            <legend className="text-xs font-medium tracking-[0.25em] text-primary uppercase"><b className="mr-2 font-serif text-base tracking-normal italic">02</b>¿Qué te gustaría?</legend>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {services.map((s) => (
                <label key={s.id}>
                  <input type="radio" name="service" className="peer sr-only" checked={service === s.title} onChange={() => setService(s.title)} />
                  <span className={`${chip} inline-block`}>{s.title}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset data-fade className="mt-8">
            <legend className="text-xs font-medium tracking-[0.25em] text-primary uppercase"><b className="mr-2 font-serif text-base tracking-normal italic">03</b>¿Cuándo?</legend>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {whens.map((w) => (
                <label key={w}>
                  <input type="radio" name="when" className="peer sr-only" checked={when === w} onChange={() => setWhen(w)} />
                  <span className={`${chip} inline-block`}>{w}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div data-fade className="mt-8">
            <label htmlFor="c-note" className="text-xs font-medium tracking-[0.25em] text-primary uppercase">
              <b className="mr-2 font-serif text-base tracking-normal italic">04</b>¿Algo más? <span className="tracking-normal normal-case">(opcional)</span>
            </label>
            <input
              id="c-note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Tengo el cabello rizado…"
              className="mt-2 w-full border-0 border-b-2 border-white/40 bg-transparent pb-2 text-lg text-white outline-none transition-colors placeholder:text-white/40 focus:border-white"
            />
          </div>

          <button
            data-fade
            type="submit"
            className="group mt-10 inline-flex h-16 items-center gap-3 rounded-full bg-[#25D366] px-7 text-base whitespace-nowrap sm:px-9 sm:text-lg font-semibold text-[#06361a] shadow-2xl shadow-black/30 transition-[scale,filter] hover:scale-105 hover:brightness-105"
          >
            <FaWhatsapp size={24} aria-hidden="true" />
            Enviar por WhatsApp
            <ArrowUpRight size={20} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
          </button>

          {missing && (
            <p role="alert" className="mt-5 w-fit rounded-lg bg-black/30 p-3 text-xs text-primary">
              Falta configurar el número de WhatsApp en <code>src/features/home/site.ts</code>.
            </p>
          )}
        </form>

        {/* Celular: el chat se escribe solo mientras eliges */}
        <div data-fade aria-live="polite" className="relative mx-auto w-full max-w-[19rem]">
          <div aria-hidden="true" className="absolute -inset-12 -z-10 rounded-full bg-primary/25 blur-3xl" />

          {/* Botones laterales */}
          <span aria-hidden="true" className="absolute top-[7.5rem] -left-[3px] h-8 w-[3px] rounded-l bg-[#9a9a9f]" />
          <span aria-hidden="true" className="absolute top-[11rem] -left-[3px] h-14 w-[3px] rounded-l bg-[#9a9a9f]" />
          <span aria-hidden="true" className="absolute top-[15.5rem] -left-[3px] h-14 w-[3px] rounded-l bg-[#9a9a9f]" />
          <span aria-hidden="true" className="absolute top-[12rem] -right-[3px] h-20 w-[3px] rounded-r bg-[#9a9a9f]" />

          {/* Marco de titanio */}
          <div className="rounded-[3.1rem] bg-gradient-to-br from-[#d8d8dc] via-[#8e8e93] to-[#c9c9ce] p-[3px] shadow-2xl shadow-black/60">
            <div className="rounded-[3rem] bg-black p-[9px]">
              <div className="relative flex aspect-[9/18.5] flex-col overflow-hidden rounded-[2.35rem] bg-[#efe6dd] text-[#111]">
                {/* Isla dinámica */}
                <span aria-hidden="true" className="absolute top-2.5 left-1/2 z-10 h-[1.65rem] w-24 -translate-x-1/2 rounded-full bg-black" />

                {/* Barra de estado + cabecera de WhatsApp */}
                <div className="bg-[#075e54] text-white">
                  <div aria-hidden="true" className="flex items-center justify-between px-7 pt-3.5 pb-1.5 text-[13px] font-semibold">
                    <span>9:41</span>
                    <span className="flex items-center gap-1">
                      <Signal size={14} />
                      <Wifi size={14} />
                      <BatteryFull size={18} />
                    </span>
                  </div>
                  <div className="flex items-center gap-3 px-4 pt-3 pb-3">
                    <img src="/assets/logo.webp" alt="" className="h-9 w-9 rounded-full object-cover" />
                    <div className="min-w-0 leading-tight">
                      <p className="truncate text-sm font-semibold">D' Domínguez Beauty Studio</p>
                      <p className="text-[11px] text-white/70">en línea</p>
                    </div>
                  </div>
                </div>

                {/* Conversación */}
                <div className="flex flex-1 flex-col gap-2.5 overflow-hidden p-3.5 text-[13.5px] leading-snug">
                  <p className="mx-auto rounded-lg bg-[#e1f2fb] px-2.5 py-1 text-[11px] text-black/55 shadow-sm">HOY</p>
                  <p className="max-w-[85%] self-start rounded-xl rounded-tl-sm bg-white px-3 py-2 shadow-sm">¡Hola! 💗 ¿Qué te gustaría hacerte?</p>
                  {/* key: al cambiar el mensaje, la burbuja vuelve a aparecer */}
                  <p key={message} className="animate-pop max-w-[88%] self-end rounded-xl rounded-tr-sm bg-[#d9fdd3] px-3 py-2 whitespace-pre-line shadow-sm">
                    {message}
                    <span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-black/45">
                      9:41 <CheckCheck size={14} className="text-[#53bdeb]" aria-hidden="true" />
                    </span>
                  </p>
                  <p key={`r-${message}`} className="animate-pop max-w-[85%] self-start rounded-xl rounded-tl-sm bg-white px-3 py-2 shadow-sm [animation-delay:0.7s]">
                    ¡Perfecto! Te confirmamos en un momento.
                  </p>
                </div>

                {/* Barra para escribir + indicador de inicio */}
                <div className="flex items-center gap-2 bg-[#f0f0f0] px-2.5 pt-2.5 pb-1.5" aria-hidden="true">
                  <Plus size={22} className="text-black/50" />
                  <div className="flex flex-1 items-center justify-between rounded-full bg-white px-3 py-2 text-[13px] text-black/35">
                    Mensaje <Smile size={18} />
                  </div>
                  <Mic size={20} className="text-black/50" />
                </div>
                <div aria-hidden="true" className="flex justify-center bg-[#f0f0f0] pt-1 pb-2">
                  <span className="h-1 w-28 rounded-full bg-black" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Datos directos */}
      <div className="mx-auto mt-24 flex max-w-6xl flex-col items-start gap-5 border-t border-white/15 pt-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-serif text-3xl text-primary italic sm:text-4xl">¿Prefieres escribirnos directo?</p>
        <div className="flex flex-wrap gap-3">
          {phone && (
            <a
              href={`https://wa.me/${phone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-white py-2.5 pr-6 pl-2.5 font-medium text-plum shadow-lg shadow-black/20 transition-transform hover:scale-105"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#25D366] text-white">
                <FaWhatsapp size={22} aria-hidden="true" />
              </span>
              {site.whatsappLabel || `+${phone}`}
            </a>
          )}
          {site.instagram && (
            <a
              href={`https://www.instagram.com/${site.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-white py-2.5 pr-6 pl-2.5 font-medium text-plum shadow-lg shadow-black/20 transition-transform hover:scale-105"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5] text-white">
                <FaInstagram size={22} aria-hidden="true" />
              </span>
              @{site.instagram}
            </a>
          )}
          {site.address && (
            <span className="inline-flex items-center gap-3 rounded-full border border-white/30 px-6 py-3.5">
              <MapPin size={20} className="text-primary" aria-hidden="true" /> {site.address}
            </span>
          )}
          {site.hours && (
            <span className="inline-flex items-center gap-3 rounded-full border border-white/30 px-6 py-3.5">
              <Clock size={20} className="text-primary" aria-hidden="true" /> {site.hours}
            </span>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact
