import PageHero from '../components/PageHero'
import { results, toppers } from '../data/content'

export default function Results() {
  return (
    <div className="space-y-14">
      <PageHero
        title="Results built on discipline and analytics"
        subtitle="Year after year, Aimers students secure AIR ranks across NEET and JEE through structured practice and mentor ownership."
        actions={
          <a href="#" className="mt-3 inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary shadow-lg shadow-white/30">Download results PDF</a>
        }
      />

      <section className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className="grid gap-6 md:grid-cols-4">
          {toppers.map((topper) => (
            <div key={topper.name} className="rounded-2xl bg-white p-4 shadow-lg shadow-primary/10 ring-1 ring-slate-100">
              <div className="aspect-square overflow-hidden rounded-xl bg-slate-200">
                <img src={topper.photo} alt={topper.name} className="h-full w-full object-cover" />
              </div>
              <h4 className="mt-3 text-base font-semibold text-slate-900">{topper.name}</h4>
              <p className="text-sm text-primary">{topper.rank}</p>
              <p className="text-xs text-slate-500">{topper.score}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Year-wise performance</p>
              <h3 className="text-2xl font-bold text-slate-900">Momentum across seasons</h3>
            </div>
            <a href="#" className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-900">View full report</a>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {results.map((item) => (
              <div key={item.title + item.year} className="rounded-2xl bg-slate-50 p-4 shadow-sm ring-1 ring-slate-100">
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
