import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { advantages, faculty } from '../data/content'

export default function About() {
  return (
    <div className="space-y-16">
      <PageHero
        title="Mission-driven coaching that feels premium"
        subtitle="We blend deep subject expertise, disciplined schedules, and warm mentorship so every student gets rank-focused outcomes."
      />

      <section className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl bg-white p-8 shadow-lg shadow-primary/10 ring-1 ring-slate-100">
            <h3 className="text-2xl font-bold text-slate-900">Mission</h3>
            <p className="mt-3 text-sm text-slate-600">To unlock peak performance for NEET, JEE, and Foundation students through structured learning, relentless doubt resolution, and analytics-driven feedback loops.</p>
            <h3 className="mt-6 text-2xl font-bold text-slate-900">Vision</h3>
            <p className="mt-3 text-sm text-slate-600">To be Kandivali West’s most trusted institute where every aspirant experiences premium classrooms, respected mentors, and transparent progress tracking.</p>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-primary-dark via-primary to-primary/80 p-8 text-white shadow-xl shadow-primary/30">
            <h3 className="text-2xl font-bold">Director’s message</h3>
            <p className="mt-3 text-sm text-white/80">Aimers IIT & Medical was built to give students a focused home for ambitious preparation. Our classrooms mirror exam rigor, mentors own every student’s journey, and parents stay informed with actionable reports. Discipline meets empathy here.</p>
            <p className="mt-6 text-sm font-semibold">— Academic Director, Aimers IIT & Medical</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Faculty Connect</p>
            <h2 className="text-3xl font-bold text-slate-900">Experts who own outcomes</h2>
            <p className="text-sm text-slate-600">IIT, AIIMS, and NIT alumni leading subject labs and mentoring cohorts with direct student support.</p>
          </div>
          <Link to="/contact" className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5">Book Free Counseling</Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-4">
          {faculty.map((member) => (
            <div key={member.name} className="rounded-2xl bg-white p-4 shadow-lg shadow-primary/10 ring-1 ring-slate-100">
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-slate-200">
                <img src={member.image} alt={member.name} className="h-full w-full object-cover" />
              </div>
              <h4 className="mt-3 text-base font-semibold text-slate-900">{member.name}</h4>
              <p className="text-sm text-slate-600">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Infrastructure</p>
            <h2 className="text-3xl font-bold text-slate-900">Designed to keep you in flow</h2>
            <p className="text-sm text-slate-600">Studio classrooms with digital boards, STEM labs, focused library zones, and lounge areas for quick resets.</p>
            <div className="grid grid-cols-2 gap-4 text-sm font-semibold text-slate-900">
              <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">STEM Labs</div>
              <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">Digital Classrooms</div>
              <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">Library Pods</div>
              <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">Testing Arena</div>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {['/show1.jpg', '/show3.jpg', '/show5.jpg', '/show2.jpg'].map((imgUrl, idx) => (
              <div key={idx} className="aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200">
                <img
                  src={imgUrl}
                  alt="Infrastructure"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Why choose us</p>
              <h2 className="text-3xl font-bold text-slate-900">Premium, disciplined, outcome-first</h2>
            </div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {advantages.map((item) => (
              <div key={item.title} className="rounded-2xl bg-slate-50 p-4 text-slate-900 shadow-sm ring-1 ring-slate-100">
                <h4 className="text-base font-semibold">{item.title}</h4>
                <p className="mt-2 text-sm text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
