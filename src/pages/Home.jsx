import { Link } from 'react-router-dom'
import { courses, faculty, stats } from '../data/content'
import TestimonialSlider from '../components/TestimonialSlider'
import InquiryForm from '../components/InquiryForm'

export default function Home() {
  return (
    <div className="space-y-20">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-primary-dark to-primary px-6 py-16 text-white shadow-xl shadow-primary/30">
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-orange-400/20 blur-3xl"></div>
        <div className="relative mx-auto flex max-w-6xl flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs uppercase tracking-[0.3em] text-white/60">Aimers IIT & Medical</p>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Crack NEET and JEE with precision coaching in Kandivali West</h1>
            <p className="text-lg text-white/80">Mentor-led learning, CBT simulations, and doubt-first teaching built for high ranks. Premium classrooms, disciplined schedules, and outcomes that mirror Aakash and Allen — elevated for you.</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/enroll" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-primary shadow-lg shadow-white/40 transition hover:-translate-y-0.5">Enroll Now</Link>
              <Link to="/contact" className="rounded-full border border-white/60 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white">Book Free Counseling</Link>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((item) => (
                <div key={item.label} className="rounded-2xl bg-white/10 px-4 py-3 text-center backdrop-blur">
                  <div className="text-xl font-bold">{item.value}</div>
                  <p className="text-xs text-white/70">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="w-full max-w-md rounded-2xl bg-white/10 p-6 backdrop-blur mb-10 lg:mb-0">
            <p className="text-sm font-semibold text-white">Precision Lead Capture</p>
            <InquiryForm title="Plan my prep" cta="Talk to an academic counselor" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Courses</p>
            <h2 className="text-3xl font-bold text-slate-900">Purpose-built for NEET, JEE, and Foundation</h2>
            <p className="text-sm text-slate-600">Structured journeys with analytics, doubt care, and hybrid study material.</p>
          </div>
          <Link to="/courses" className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5">View all courses</Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {courses.map((course) => (
            <div key={course.id} className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg shadow-primary/10 ring-1 ring-slate-100 transition hover:-translate-y-1">
              <div className="absolute right-4 top-4 h-10 w-10 rounded-full bg-primary/10"></div>
              <h3 className="text-xl font-semibold text-slate-900">{course.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{course.overview}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {course.features.map((feature) => (
                  <span key={feature} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">{feature}</span>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between text-sm font-semibold text-primary">
                <span>{course.batches.join(' • ')}</span>
                <Link to="/courses" className="text-primary">Explore</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Highlights</p>
              <h2 className="text-3xl font-bold text-slate-900">Faculty and learning experience</h2>
              <p className="text-sm text-slate-600">Top mentors from IITs and AIIMS with curated pedagogy.</p>
            </div>
            <Link to="/about" className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5">Meet the team</Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-4">
            {faculty.map((member) => (
              <div key={member.name} className="rounded-2xl bg-slate-50 p-4 shadow-sm ring-1 ring-slate-100">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-200">
                  <img src={member.image} alt={member.name} className="h-full w-full object-cover" />
                </div>
                <h4 className="mt-3 text-base font-semibold text-slate-900">{member.name}</h4>
                <p className="text-sm text-slate-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl bg-slate-900 px-8 py-10 text-white shadow-xl shadow-primary/20">
            <div className="flex flex-col gap-2">
              <p className="text-xs uppercase tracking-[0.2em] text-primary">Proof</p>
              <h2 className="text-3xl font-bold">Hear it from our toppers</h2>
              <p className="text-sm text-white/70">Consistency, analytics, and mentor attention create results.</p>
            </div>
            <div className="mt-6">
              <TestimonialSlider />
            </div>
          </div>
          <div>
            <InquiryForm title="Ready for rank acceleration?" cta="Schedule a counseling call" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className="rounded-3xl bg-white p-6 shadow-lg shadow-primary/10 ring-1 ring-slate-100">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Campus banner</p>
              <h3 className="text-2xl font-bold text-slate-900">View the Aimers society banner</h3>
              <p className="text-sm text-slate-600">Full-page banner highlighting Aimers IIT & Medical excellence.</p>
            </div>
            <a
              href="/Society_Banner.pdf"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5"
            >
              Open banner PDF
            </a>
          </div>
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 shadow-inner">
            <object data="/Society_Banner.pdf" type="application/pdf" className="h-[420px] w-full">
              <iframe src="/Society_Banner.pdf" className="h-[420px] w-full" title="Society Banner"></iframe>
            </object>
          </div>
        </div>
      </section>
    </div>
  )
}
