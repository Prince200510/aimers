import PageHero from '../components/PageHero'
import { results, toppers } from '../data/content'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function Results() {
  const [toppersRef, toppersVisible] = useScrollAnimation({ threshold: 0.1 })
  const [statsRef, statsVisible] = useScrollAnimation({ threshold: 0.15 })

  return (
    <div className="space-y-14">
      <PageHero title="Results built on discipline and analytics" subtitle="Year after year, Aimers students secure AIR ranks across NEET and JEE through structured practice and faculty guidance." actions={   <a href="./public/Society_Banner.pdf" className="mt-3 inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary shadow-lg shadow-white/30">Download results PDF</a> } />
      <section ref={toppersRef} className="mx-auto max-w-5xl px-4 lg:px-6">
        <div className={`grid gap-5 grid-cols-2 md:grid-cols-4 transition-all duration-1000 ${toppersVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {toppers.map((topper, idx) => (
            <div key={topper.name} className={`group relative rounded-2xl bg-white overflow-hidden shadow-md hover:shadow-2xl ring-2 ring-primary/10 hover:ring-primary/30 hover:-translate-y-2 transition-all duration-300 animate-bounceIn animate-delay-${idx * 100}`}>
              <div className="h-52 overflow-hidden bg-gradient-to-br from-primary/5 via-white to-accent/5 relative">
                <img src={topper.photo} alt={topper.name} className="h-full w-full object-cover object-[center_20%] group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-4 text-center space-y-1.5 bg-gradient-to-b from-white to-slate-50">
                <h4 className="text-base font-bold text-slate-900 leading-tight">{topper.name}</h4>
                <p className="text-lg font-extrabold text-primary bg-primary/5 px-3 py-1 rounded-full inline-block">{topper.rank}</p>
                <p className="text-xs text-slate-600 font-semibold uppercase tracking-wide">{topper.score}</p>
              </div>
              <div className="absolute top-3 right-3 bg-primary/90 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                ⭐ Topper
              </div>
            </div>
          ))}
        </div>
      </section>

      <section ref={statsRef} className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className={`flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between transition-all duration-700 ${statsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Year-wise performance</p>
              <h3 className="text-2xl font-bold text-slate-900">Momentum across seasons</h3>
            </div>
            <a href="#" className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-900">View full report</a>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {results.map((item, idx) => (
              <div key={item.title + item.year} className={`rounded-2xl bg-slate-50 p-4 shadow-sm ring-1 ring-slate-100 hover-lift transition-all duration-300 animate-bounceIn animate-delay-${(idx + 1) * 100}`}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{item.year}</p>
                <div className="mt-2 text-3xl font-bold text-slate-900">{item.value}</div>
                <p className="text-sm font-semibold text-slate-800">{item.title}</p>
                <p className="text-xs text-slate-500">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
