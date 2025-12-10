import { useState } from 'react'
import PageHero from '../components/PageHero'

export default function Enroll() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="space-y-14">
      <PageHero
        title="Secure your seat at Aimers"
        subtitle="Fill the registration form and our counselors will confirm your batch, scholarships, and onboarding steps."
      />

      <section className="mx-auto max-w-4xl px-4 lg:px-6">
        <div className="rounded-3xl bg-white p-8 shadow-lg shadow-primary/10 ring-1 ring-slate-100">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-slate-800">
                Student Name
                <input required type="text" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </label>
              <label className="text-sm font-semibold text-slate-800">
                Course/Class
                <select required className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20">
                  <option>NEET</option>
                  <option>JEE Main & Advanced</option>
                  <option>Foundation (8th–10th)</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-800">
                Mobile
                <input required type="tel" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </label>
              <label className="text-sm font-semibold text-slate-800">
                Email
                <input required type="email" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </label>
              <label className="text-sm font-semibold text-slate-800">
                School/College
                <input required type="text" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </label>
              <label className="text-sm font-semibold text-slate-800">
                Parent Name
                <input required type="text" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </label>
              <label className="text-sm font-semibold text-slate-800">
                Parent Mobile
                <input required type="tel" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </label>
              <label className="text-sm font-semibold text-slate-800">
                Address
                <textarea required rows="3" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20"></textarea>
              </label>
            </div>
            <button type="submit" className="w-full rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5">
              {submitted ? 'Registration received. We will call shortly.' : 'Submit registration'}
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
