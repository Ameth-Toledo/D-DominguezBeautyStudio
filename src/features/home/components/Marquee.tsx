import { Sparkles } from 'lucide-react'

const words = ['Alaciados', 'Cuídate', 'Resalta', 'Brilla', 'Beauty Studio']

function Marquee() {
  const items = [...words, ...words, ...words]

  return (
    // El contenedor recorta lo que sobresale de la cinta inclinada, para evitar scroll horizontal
    <div aria-hidden="true" className="relative z-10 -mt-8 overflow-x-clip">
      <div className="-rotate-2 scale-105 overflow-hidden bg-secondary py-4 shadow-2xl shadow-black/40">
      <div className="animate-marquee flex w-max motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((word, index) => (
              <span key={`${copy}-${index}`} className="flex items-center text-3xl font-bold tracking-tight text-white uppercase sm:text-5xl">
                <span className="px-6 sm:px-10">{word}</span>
                <Sparkles className="text-primary" size={28} />
              </span>
            ))}
          </div>
        ))}
      </div>
      </div>
    </div>
  )
}

export default Marquee
