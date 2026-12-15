import { useRef } from 'react'
import { ArrowUp } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const links = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Contacto', href: '#contacto' },
]

function Footer() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  return (
    <footer ref={root} className="overflow-hidden bg-[#1a0613] px-6 pt-20 pb-8 text-white sm:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-10 sm:flex-row sm:items-start">
          <a href="#" className="flex items-center gap-3">
            <img src="/assets/logo.webp" alt="" className="h-14 w-14 rounded-full object-cover" />
            <span className="text-lg font-semibold tracking-tight">D' Domínguez <span className="font-normal text-primary">Beauty Studio</span></span>
          </a>

          <nav aria-label="Pie de página">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-primary">{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#"
            aria-label="Volver arriba"
            className="grid h-12 w-12 place-items-center rounded-full border border-white/25 transition hover:-translate-y-1 hover:bg-white hover:text-secondary"
          >
            <ArrowUp size={20} />
          </a>
        </div>

        <p
          data-chars
          aria-label="D' Domínguez"
          className="mt-16 text-center pt-[0.14em] text-[12.4vw] leading-none whitespace-nowrap font-bold tracking-tighter text-white/90 uppercase select-none"
        >
          D' Domínguez
        </p>

        <p className="mt-10 border-t border-white/10 pt-6 text-xs text-white/50">
          © {new Date().getFullYear()} D' Domínguez Beauty Studio. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}

export default Footer
