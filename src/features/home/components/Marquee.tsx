const words = ['Alaciados', 'Cuídate', 'Resalta', 'Brilla', 'Beauty Studio']

function Marquee() {
  const items = [...words, ...words]

  return (
    <div aria-hidden="true" className="relative z-10 overflow-hidden bg-secondary py-5 sm:py-6">
      <div className="animate-marquee flex w-max motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((word, index) => (
              <span key={`${copy}-${index}`} className="flex items-center">
                {/* Palabras alternadas: grande en mayúsculas / serif cursiva */}
                <span
                  className={
                    index % 2 === 0
                      ? 'px-7 text-3xl font-bold tracking-tight text-white uppercase sm:px-12 sm:text-5xl'
                      : 'px-7 font-serif text-4xl font-medium text-primary italic sm:px-12 sm:text-6xl'
                  }
                >
                  {word}
                </span>
                <span className="h-2 w-2 rotate-45 bg-primary/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Marquee
