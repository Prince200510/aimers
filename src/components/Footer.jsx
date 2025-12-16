import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-12 lg:px-6">
        <div className="grid gap-10 md:grid-cols-3 animate-fadeInUp">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-lg font-semibold text-white">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white ring-1 ring-primary/30 shadow-sm overflow-hidden transition-transform duration-300 hover:rotate-12 hover:scale-110">
                <img src="/Aimer Logo.png" alt="Aimers logo" className="h-10 w-10 object-contain" />
              </div>
              <div>
                <div>Aimers IIT & Medical</div>
                <p className="text-xs text-slate-300">Kandivali West</p>
              </div>
            </div>
            <p className="text-sm text-slate-300">Premium coaching for NEET, JEE Main & Advanced, and Foundation programs with faculty-led guidance and precision testing.</p>
            <div className="flex gap-3 text-sm text-slate-200">
              <span className="rounded-full bg-primary/15 px-3 py-1 transition-all duration-300 hover:bg-primary/30 hover:scale-110">NEET</span>
              <span className="rounded-full bg-primary/15 px-3 py-1 transition-all duration-300 hover:bg-primary/30 hover:scale-110">JEE</span>
              <span className="rounded-full bg-primary/15 px-3 py-1 transition-all duration-300 hover:bg-primary/30 hover:scale-110">Foundation</span>
            </div>
          </div>
          <div className="space-y-3 text-sm">
            <h4 className="text-base font-semibold text-white">Contact & Address</h4>
            <p className="text-slate-300 font-medium">📍 1st Floor, 101-102, Neelamber, Above Maru Book Store, Mathura Das Road, Kandivali West, Mumbai - 400067</p>
            <p className="text-slate-300">Phone: +91 7770050008</p>
            <p className="text-slate-300">Email: admissions@aimers.in</p>
            <p className="text-slate-300">Hours: 8 AM – 8 PM</p>
          </div>
          <div className="space-y-3 text-sm">
            <h4 className="text-base font-semibold text-white">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2 text-slate-300">
              <Link to="/courses" className="hover:text-white transition-all duration-300 hover:translate-x-1">Courses</Link>
              <Link to="/results" className="hover:text-white transition-all duration-300 hover:translate-x-1">Results</Link>
              <Link to="/gallery" className="hover:text-white transition-all duration-300 hover:translate-x-1">Gallery</Link>
              <Link to="/about" className="hover:text-white transition-all duration-300 hover:translate-x-1">About</Link>
              <Link to="/contact" className="hover:text-white transition-all duration-300 hover:translate-x-1">Contact</Link>
              <Link to="/enroll" className="hover:text-white transition-all duration-300 hover:translate-x-1">Enroll</Link>
            </div>
            <div className="flex gap-3 pt-2">
              <Link to="/contact" className="rounded-full bg-white/10 px-3 py-2 text-xs font-semibold text-white transition-all duration-300 hover:bg-white/20 hover:-translate-y-1 hover:scale-105">Book Counseling</Link>
              <Link to="/enroll" className="rounded-full bg-primary px-3 py-2 text-xs font-semibold text-white shadow-lg shadow-primary/30 transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-2xl">Enroll Now</Link>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Aimers IIT & Medical. All rights reserved.</p>
          <p className="text-slate-400">Built for achievers in NEET | JEE | Foundation</p>
        </div>
      </div>
    </footer>
  )
}
