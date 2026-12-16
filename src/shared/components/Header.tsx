import { useEffect, useState } from 'react'
import { ChevronRight, Menu, X } from 'lucide-react'
import { getLenis } from '../lib/smoothScroll'

const links = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Contacto', href: '#contacto' },
]

// Vidrio compartido por la cápsula y la hoja del menú móvil
const glass =
  'border border-white/60 bg-white/70 shadow-[0_8px_30px_rgb(0_0_0/0.2)] backdrop-blur-2xl backdrop-saturate-180'

function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const close = () => setIsOpen(false)

  useEffect(() => {
    if (!isOpen) return

    // Cierra con Escape o al pasar a tamaño de escritorio
    const desktop = window.matchMedia('(min-width: 48rem)')
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    const onResize = () => {
      if (desktop.matches) close()
    }

    document.body.style.overflow = 'hidden'
    getLenis()?.stop()
    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onResize)

    return () => {
      document.body.style.overflow = ''
      getLenis()?.start()
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onResize)
    }
  }, [isOpen])

  return (
    <>
      {/* Fondo que oscurece la página cuando el menú móvil está abierto */}
      <div
        aria-hidden="true"
        onClick={close}
        className={`fixed inset-0 z-40 bg-black/30 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <header className="fixed inset-x-0 top-3 z-50 px-3">
        <div className="relative mx-auto max-w-6xl">
          <nav
            aria-label="Principal"
            className={`flex h-14 items-center justify-between rounded-2xl pr-2.5 pl-1.5 ${glass}`}
          >
            <a href="#" onClick={close} aria-label="D' Domínguez Beauty Studio, inicio" className="flex items-center gap-2.5 sm:gap-3">
              <img src="/assets/logo.webp" alt="" className="h-11 w-11 shrink-0 sm:h-12 sm:w-12 rounded-full object-cover" />
              <span className="text-[15px] font-semibold whitespace-nowrap sm:text-base tracking-tight text-neutral-900">
                D' Domínguez<span className="hidden font-normal text-secondary sm:inline"> Beauty Studio</span>
              </span>
            </a>

            <ul className="hidden items-center gap-9 text-xs font-medium text-neutral-900/80 md:flex">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors duration-300 hover:text-secondary">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-1">
              <a
                href="#contacto"
                onClick={close}
                className="rounded-xl bg-secondary px-3.5 py-1.5 text-xs font-medium text-white transition-opacity hover:opacity-85"
              >
                Reservar
              </a>

              <button
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
                className="relative grid h-8 w-8 cursor-pointer place-items-center text-neutral-900 md:hidden"
              >
                <Menu
                  size={20}
                  strokeWidth={1.75}
                  className={`absolute transition-all duration-300 ${isOpen ? 'scale-50 rotate-90 opacity-0' : 'opacity-100'}`}
                />
                <X
                  size={20}
                  strokeWidth={1.75}
                  className={`absolute transition-all duration-300 ${isOpen ? 'opacity-100' : 'scale-50 -rotate-90 opacity-0'}`}
                />
              </button>
            </div>
          </nav>

          {/* Hoja de vidrio que cae debajo de la cápsula (solo móvil) */}
          <div
            id="mobile-menu"
            className={`absolute inset-x-0 top-full mt-2 origin-top rounded-2xl px-6 py-3 transition-all duration-300 ease-out md:hidden ${glass} ${
              isOpen ? 'visible translate-y-0 scale-100 opacity-100' : 'invisible -translate-y-2 scale-95 opacity-0'
            }`}
          >
            <ul>
              {links.map((link) => (
                <li key={link.href} className="border-b border-neutral-900/10 last:border-b-0">
                  <a
                    href={link.href}
                    onClick={close}
                    className="flex items-center justify-between py-4 text-xl font-semibold tracking-tight text-neutral-900"
                  >
                    {link.label}
                    <ChevronRight size={20} strokeWidth={1.75} className="text-neutral-900/40" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>
    </>
  )
}

export default Header
