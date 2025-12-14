import { Link } from 'react-router-dom'
import { courses, faculty, stats } from '../data/content'
import TestimonialSlider from '../components/TestimonialSlider'
import InquiryForm from '../components/InquiryForm'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function Home() {
  const [earlyStartRef, earlyStartVisible] = useScrollAnimation({ threshold: 0.15 })
  const [coursesRef, coursesVisible] = useScrollAnimation({ threshold: 0.1 })
  const [facultyRef, facultyVisible] = useScrollAnimation({ threshold: 0.1 })
  const [testimonialsRef, testimonialsVisible] = useScrollAnimation({ threshold: 0.15 })
  const [bannerRef, bannerVisible] = useScrollAnimation({ threshold: 0.15 })

  return (
    <div className="space-y-20">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-primary-dark to-primary px-6 py-16 text-white shadow-xl shadow-primary/30">
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-white/10 blur-3xl animate-floaty"></div>
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-orange-400/20 blur-3xl animate-floaty"></div>
        <div className="relative mx-auto flex max-w-6xl flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-6">
            {/* <p className="text-xs uppercase tracking-[0.3em] text-white/60">Aimers IIT & Medical</p> */}
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl animate-fadeInUp">Start Early & Succeed Smartly<br /><span className="text-accent">BEST FACULTY SPOOK OF MUMBAI</span></h1>
            <p className="text-lg text-white/80 animate-fadeInUp animate-delay-200">IITians & Doctors led comprehensive coaching for NEET, JEE, MHT-CET and Foundation classes with proven results.</p>
            <div className="space-y-3">
              <ul className="space-y-2 text-base text-white/90">
                <li className="flex items-start gap-2 animate-fadeInUp animate-delay-300">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-accent animate-pulse"></span>
                  <span>Daily DPP & Doubt Solving</span>
                </li>
                <li className="flex items-start gap-2 animate-fadeInUp animate-delay-400">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-accent animate-pulse"></span>
                  <span>One to One Counseling By Mentors</span>
                </li>
                <li className="flex items-start gap-2 animate-fadeInUp animate-delay-500">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-accent animate-pulse"></span>
                  <span>Special Batches For NEET Repeater</span>
                </li>
                <li className="flex items-start gap-2 animate-fadeInUp animate-delay-600">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-accent animate-pulse"></span>
                  <span>Early Batches Starts Soon</span>
                </li>
              </ul>
            </div>
            <div className="flex flex-wrap gap-3 animate-fadeInUp animate-delay-700">
              <Link to="/enroll" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-primary shadow-lg shadow-white/40 transition hover:-translate-y-0.5 hover:scale-105">Enroll Now</Link>
              <Link to="/contact" className="rounded-full border border-white/60 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white hover:scale-105">Book Free Counseling</Link>
            </div>
            <div className="flex flex-wrap gap-3 text-sm text-white animate-fadeIn animate-delay-700">
              <span className="rounded-full bg-accent px-4 py-2 font-semibold shadow-lg">IIT-JEE</span>
              <span className="rounded-full bg-accent px-4 py-2 font-semibold shadow-lg">NEET</span>
              <span className="rounded-full bg-accent px-4 py-2 font-semibold shadow-lg">MHT-CET</span>
              <span className="rounded-full bg-accent px-4 py-2 font-semibold shadow-lg">JN Advanced</span>
              <span className="rounded-full bg-white/20 px-4 py-2 font-semibold backdrop-blur">Foundation (Class VI to X)</span>
            </div>
          </div>
          <div className="w-full max-w-md rounded-2xl bg-white/10 p-6 backdrop-blur mb-10 lg:mb-0 animate-scaleIn animate-delay-300">
            <p className="text-sm font-semibold text-white">Precision Lead Capture</p>
            <InquiryForm title="Plan my prep" cta="Talk to an academic counselor" />
          </div>
        </div>
      </section>

      <section ref={earlyStartRef} className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className={`grid gap-6 rounded-3xl bg-white p-6 shadow-lg shadow-primary/10 ring-1 ring-slate-100 md:grid-cols-[1.1fr_0.9fr] transition-all duration-1000 ${earlyStartVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Start early & succeed smartly</p>
            <h3 className="text-2xl font-bold text-slate-900">IITians and Doctors led faculty pool</h3>
            <p className="text-sm text-slate-600">Early batches, repeater focus, and daily DPP + doubt solving to lock in speed and accuracy.</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {["Early batches start soon","Special batches for NEET repeater","One-to-one counseling by mentors","Daily DPP and doubt solving"].map((item) => (
                <div key={item} className="flex items-start gap-2 rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-100">
                  <span className="mt-1 h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                  <p className="text-sm font-semibold text-slate-800">{item}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/courses" className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5">See MHT-CET, NEET, JEE tracks</Link>
              <Link to="/enroll" className="rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary transition hover:-translate-y-0.5">Early batch enrollment</Link>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/90 via-primary-dark to-slate-900 p-6 text-white shadow-lg shadow-primary/30">
            <div className="absolute right-6 top-6 h-20 w-20 rounded-full bg-white/10 blur-3xl animate-floaty"></div>
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Smart early promise</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li>Coach NRF-ready achievers with mentor-led planning</li>
                <li>MHT-CET added for Maharashtra aspirants</li>
                <li>Early batches with strict routines and analytics</li>
                <li>Faculty panels plus student results and testimonials</li>
              </ul>
              <Link to="/results" className="inline-flex items-center gap-2 text-sm font-semibold text-white underline">View recent results</Link>
            </div>
          </div>
        </div>
      </section>

      <section ref={coursesRef} className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className={`flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between transition-all duration-700 ${coursesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Courses</p>
            <h2 className="text-3xl font-bold text-slate-900">Purpose-built for NEET, JEE, and Foundation</h2>
            <p className="text-sm text-slate-600">Structured journeys with analytics, doubt care, and hybrid study material.</p>
          </div>
          <Link to="/courses" className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5">View all courses</Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {courses.map((course) => (
            <div key={course.id} className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-lg shadow-primary/10 ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/20 animate-fadeInUp">
              <div className="absolute right-4 top-4 h-10 w-10 rounded-full bg-primary/10 animate-pulse"></div>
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

      <section ref={facultyRef} className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 lg:px-6">
          <div className={`flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between transition-all duration-700 ${facultyVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Highlights</p>
              <h2 className="text-3xl font-bold text-slate-900">Faculty and learning experience</h2>
              <p className="text-sm text-slate-600">Top mentors from IITs and AIIMS with curated pedagogy.</p>
            </div>
            <Link to="/about" className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5">Meet the team</Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-4">
            {faculty.map((member) => (
              <div key={member.name} className="rounded-2xl bg-slate-50 p-4 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 hover:shadow-lg animate-fadeInUp">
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
        <div className="rounded-3xl bg-gradient-to-br from-primary via-primary-dark to-slate-900 p-8 text-white shadow-xl shadow-primary/30">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Faculty Connect</p>
              <h3 className="text-3xl font-bold">Students Results Testimonial</h3>
              <p className="text-base text-white/80">Our IITian and Doctor-led faculty directly mentor students to achieve top AIR ranks. Every topper story is backed by dedicated faculty guidance, daily doubt sessions, and personalized strategy.</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                  <div className="text-2xl font-bold text-accent">1200+</div>
                  <p className="text-sm text-white/70">NEET & JEE selections</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                  <div className="text-2xl font-bold text-accent">28</div>
                  <p className="text-sm text-white/70">Top 100 AIR in 3 years</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                  <div className="text-2xl font-bold text-accent">38%</div>
                  <p className="text-sm text-white/70">Average improvement</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                  <div className="text-2xl font-bold text-accent">98%</div>
                  <p className="text-sm text-white/70">Parent satisfaction</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/results" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-primary shadow-lg transition hover:-translate-y-0.5">View All Results</Link>
                <Link to="/contact" className="rounded-full border border-white/70 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white">Connect with Faculty</Link>
              </div>
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
                <p className="text-sm font-semibold text-accent">Student Success Story</p>
                <p className="mt-2 text-base text-white/90">"Faculty mentorship transformed my prep. Daily doubt sessions with Dr. Ananya and personalized test feedback helped me secure AIR 56 in JEE Advanced."</p>
                <p className="mt-3 text-sm font-semibold text-white">- Aarav Sharma, AIR 56 JEE Advanced</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">
                <p className="text-sm font-semibold text-accent">Direct Faculty Support</p>
                <p className="mt-2 text-sm text-white/80">Every batch is mentored by experienced IITians and AIIMS doctors who track progress weekly, conduct one-to-one counseling, and provide strategic guidance tailored to each student's learning curve.</p>
              </div>
              <div className="rounded-2xl bg-accent/20 p-4 backdrop-blur ring-2 ring-accent/50">
                <p className="text-sm font-semibold text-white">📍 Visit Us: 1st Floor, 101-102, Neelamber, Above Maru Book Store, Mathura Das Road, Kandivali West, Mumbai - 400067</p>
                <p className="mt-2 text-sm text-white/90">📞 +91 98765 43210 | ✉️ admissions@aimers.in</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={testimonialsRef} className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className={`grid gap-8 lg:grid-cols-[1.2fr_0.8fr] transition-all duration-1000 ${testimonialsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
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

      <section ref={bannerRef} className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className={`rounded-3xl bg-white p-6 shadow-lg shadow-primary/10 ring-1 ring-slate-100 transition-all duration-1000 ${bannerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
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
