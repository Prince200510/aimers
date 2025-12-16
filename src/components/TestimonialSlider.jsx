import { useEffect, useState } from 'react'
import { testimonials } from '../data/content'

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(id)
  }, [])

  const current = testimonials[index]

  return (
    <div className="relative overflow-hidden rounded-2xl bg-white p-8 shadow-lg shadow-primary/10 hover-lift transition-all duration-300">
      <div className="flex flex-col gap-2">
        <div className="text-sm font-semibold text-primary animate-fadeIn">{current.highlight}</div>
        <p className="text-lg font-semibold text-slate-900 animate-fadeInUp">{current.quote}</p>
        <div className="text-sm text-slate-600 animate-fadeIn animate-delay-200">{current.name} • {current.role}</div>
      </div>
      <div className="mt-6 flex items-center gap-2">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2.5 w-8 rounded-full transition-all duration-300 hover:scale-125 ${index === i ? 'bg-primary' : 'bg-slate-200'}`}
          ></button>
        ))}
      </div>
    </div>
  )
}
