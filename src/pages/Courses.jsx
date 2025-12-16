import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { courses } from '../data/content'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function Courses() {
  const [coursesRef, coursesVisible] = useScrollAnimation({ threshold: 0.1 })

  return (
    <div className="space-y-14">
      <PageHero
        title="Courses engineered for rank outcomes"
        subtitle="Choose NEET, JEE Main & Advanced, or Foundation. Each track delivers curriculum depth, analytics, and faculty oversight."
        actions={
          <div className="flex flex-wrap gap-3 pt-3">
            <Link to="/enroll" className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary shadow-lg shadow-white/30">Enroll Now</Link>
            <Link to="/contact" className="rounded-full border border-white/70 px-4 py-2 text-sm font-semibold text-white">Book Counseling</Link>
          </div>
        }
      />

      <section ref={coursesRef} className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className={`grid gap-6 transition-all duration-1000 ${coursesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {courses.map((course, idx) => (
            <div key={course.id} className={`rounded-3xl bg-white p-8 shadow-lg shadow-primary/10 ring-1 ring-slate-100 hover-lift transition-all duration-300 animate-fadeInUp animate-delay-${idx * 100}`}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{course.id.toUpperCase()}</p>
                  <h3 className="text-2xl font-bold text-slate-900">{course.title}</h3>
                  <p className="text-sm text-slate-600">{course.overview}</p>
                </div>
                <a
                  href={course.brochure}
                  className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5"
                >
                  Download brochure
                </a>
              </div>
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-slate-900">Features</h4>
                  <ul className="space-y-1 text-sm text-slate-600">
                    {course.features.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-slate-900">Curriculum</h4>
                  <ul className="space-y-1 text-sm text-slate-600">
                    {course.curriculum.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Batch types</h4>
                    <p className="text-sm text-slate-600">{course.batches.join(' | ')}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Doubt sessions</h4>
                    <p className="text-sm text-slate-600">{course.sessions.join(' | ')}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Test system</h4>
                    <p className="text-sm text-slate-600">{course.tests.join(' | ')}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Study material</h4>
                    <p className="text-sm text-slate-600">{course.material.join(' | ')}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
