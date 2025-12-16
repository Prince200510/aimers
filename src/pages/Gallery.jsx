import { useState } from 'react'
import PageHero from '../components/PageHero'
import { gallery } from '../data/content'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function Gallery() {
  const [active, setActive] = useState(null)
  const [galleryRef, galleryVisible] = useScrollAnimation({ threshold: 0.1 })

  return (
    <div className="space-y-14">
      <PageHero
        title="Campus energy, events, and learning moments"
        subtitle="Aimers classrooms, labs, and events built for focus and inspiration in Kandivali West."
      />

      <section ref={galleryRef} className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 transition-all duration-1000 ${galleryVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {gallery.map((item, idx) => (
            <button
              key={item.url + idx}
              className={`group relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100 shadow-sm ring-1 ring-slate-100 hover-lift transition-all duration-300 animate-zoomIn animate-delay-${idx * 100}`}
              onClick={() => setActive(item.url)}
            >
              <img src={item.url} alt={item.category} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
              <span className="absolute left-3 top-3 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-slate-900">{item.category}</span>
            </button>
          ))}
        </div>
      </section>

      {active && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4" onClick={() => setActive(null)}>
          <div className="max-w-4xl overflow-hidden rounded-2xl bg-black">
            <img src={active} alt="Preview" className="h-full w-full object-contain" />
          </div>
        </div>
      )}
    </div>
  )
}
