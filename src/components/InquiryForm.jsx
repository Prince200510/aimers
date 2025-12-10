import { useState } from 'react'

export default function InquiryForm({ title = 'Quick Inquiry', cta = 'Submit Inquiry' }) {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg shadow-primary/10">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">
            Name
            <input required type="text" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20" placeholder="Student name" />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Phone
            <input required type="tel" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20" placeholder="10-digit mobile" />
          </label>
        </div>
        <label className="text-sm font-medium text-slate-700">
          Course
          <select required className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20">
            <option>NEET</option>
            <option>JEE Main & Advanced</option>
            <option>Foundation (8th–10th)</option>
          </select>
        </label>
        <button type="submit" className="w-full rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5">
          {submitted ? 'Received. We will call you.' : cta}
        </button>
      </form>
    </div>
  )
}
