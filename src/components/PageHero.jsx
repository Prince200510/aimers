export default function PageHero({ title, subtitle, actions }) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-primary-dark via-primary to-primary/80 px-6 py-14 text-white shadow-xl shadow-primary/30">
      <div className="absolute right-16 top-10 hidden h-32 w-32 rounded-full bg-white/10 blur-3xl lg:block"></div>
      <div className="absolute left-10 bottom-6 hidden h-24 w-24 rounded-full bg-orange-400/20 blur-3xl lg:block"></div>
      <div className="max-w-3xl space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] text-white/70">Aimers IIT & Medical</p>
        <h1 className="text-3xl font-bold leading-tight sm:text-4xl">{title}</h1>
        <p className="text-base text-white/80 sm:text-lg">{subtitle}</p>
        {actions}
      </div>
    </div>
  )
}
