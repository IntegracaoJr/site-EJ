import { useState } from 'react'
import { slides } from '../data/galeria'

export default function GaleryCarousel() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length)
  const next = () => setCurrent((c) => (c + 1) % slides.length)

  const slide = slides[current]

  return (
    <div id="galery" className=" flex items-center justify-center" style={{ background: '#f5f5f7' }}>
      <section className="w-full md:w-[70%] max-w-none mx-auto px-3.5 py-12 h-auto">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Galeria</p>
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-foreground">
            Nossa Rotina
          </h2>
        </div>

        <div className="relative rounded-2xl overflow-hidden shadow-2xl" style={{ background: '#1a1535' }}>
            {/* Image */}
            <div className="relative h-[300px] sm:h-[400px] md:h-[550px] w-full overflow-hidden">
              {slides.map((s, i) => (
                <img
                  key={i}
                  src={s.imagem}
                  alt={s.descricao}
                  className="absolute inset-0 w-full h-full object-contain transition-opacity duration-500"
                  style={{ opacity: i === current ? 1 : 0 }}
                />
              ))}

              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(26,21,53,0.9) 0%, transparent 50%)'
                }}
              />

              {/* Descrição sobre a imagem */}
              <div className="absolute bottom-0 left-0 right-0 px-6 py-5 flex items-end justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-white text-base font-medium leading-snug">
                    {slide.descricao}
                  </p>
                  <p className="mt-1 text-sm font-semibold" style={{ color: '#d94040' }}>
                    {slide.data}
                  </p>
                </div>

                {/* Controls */}
                <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={prev}
                      aria-label="Anterior"
                      className="w-10 h-10 rounded-full flex items-center justify-center border border-white/20 text-white hover:bg-white/10 transition-colors"
                    >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                    </button>
                    <button
                      onClick={next}
                      aria-label="Próximo"
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white transition-colors"
                      style={{ background: '#d94040' }}
                    >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6" />
                    </svg>
                    </button>
                </div>
              </div>
            </div>
            
        </div>

      </section>
    </div>
  )
}