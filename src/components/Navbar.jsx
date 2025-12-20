import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navLinks } from '../data/content'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200 animate-fadeInDown">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4 lg:px-8">
        <Link to="/" className="group flex items-center gap-3.5 transition-all duration-300">
          <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-white overflow-hidden transition-all duration-300 group-hover:scale-110 group-hover:rotate-3" style={{animation: 'pulseGlow 4s ease-in-out infinite'}}>
            <div className="absolute inset-0 bg-white/10 group-hover:bg-white/20 transition-all duration-300"></div>
            <img src="/Aimer Logo.png" alt="Aimers logo" className="relative h-9 w-9 object-contain" style={{animation: 'logoGlow 3.5s ease-in-out infinite'}} />
          </div>
          <div className="animate-textSlideIn">
            <div className="text-base font-bold tracking-tight" style={{background: 'linear-gradient(90deg, #1a73e8, #f7931e, #1a73e8)', backgroundSize: '200% auto', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', animation: 'textGradient 3s ease-in-out infinite'}}>Aimers IIT & Medical</div>
            <p className="text-[11px] font-medium text-slate-500 group-hover:text-primary/70 transition-all duration-300 tracking-wide uppercase">Kandivali West</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-700 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.href} to={link.href} className={({ isActive }) =>   `transition-all duration-300 hover:text-primary hover:-translate-y-0.5 hover:scale-105 ${isActive ? 'text-primary' : ''}` }>{link.label}</NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-4 lg:flex">
          <Link to="/contact" className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-primary shadow-sm ring-1 ring-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:scale-105 whitespace-nowrap">Book Counseling</Link>
          <Link to="/enroll" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:scale-105 animate-pulse whitespace-nowrap">Enroll Now</Link>
        </div>
        <button className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 lg:hidden" onClick={() => setOpen(!open)}>
          <span className="sr-only">Toggle navigation</span>
          <div className="space-y-1.5">
            <div className={`h-0.5 w-6 bg-slate-900 transition ${open ? 'translate-y-2 rotate-45' : ''}`}></div>
            <div className={`h-0.5 w-6 bg-slate-900 transition ${open ? 'opacity-0' : ''}`}></div>
            <div className={`h-0.5 w-6 bg-slate-900 transition ${open ? '-translate-y-2 -rotate-45' : ''}`}></div>
          </div>
        </button>
      </div>
      {open && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <NavLink key={link.href} to={link.href} className={({ isActive }) =>   `py-2 text-sm font-semibold text-slate-800 ${isActive ? 'text-primary' : ''}` } onClick={() => setOpen(false)}>{link.label}</NavLink>
            ))}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <Link to="/contact" className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm ring-1 ring-primary/20 text-center">Counseling</Link>
              <Link to="/enroll" className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-primary/30 text-center">Enroll</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
