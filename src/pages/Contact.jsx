import PageHero from '../components/PageHero'
import InquiryForm from '../components/InquiryForm'

export default function Contact() {
  return (
    <div className="space-y-14">
      <PageHero
        title="Visit Aimers Kandivali West"
        subtitle="📍 1st Floor, 101-102, Neelamber, Above Maru Book Store, Mathura Das Road, Kandivali West, Mumbai - 400067. Speak with our counselors, experience our classrooms, and design your preparation roadmap."
        actions={
          <div className="flex flex-wrap gap-3 pt-3">
            <a href="https://wa.me/919876543210" className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary shadow-lg shadow-white/30">WhatsApp us</a>
            <a href="#map" className="rounded-full border border-white/70 px-4 py-2 text-sm font-semibold text-white">Locate center</a>
          </div>
        }
      />

      <section className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4 rounded-3xl bg-white p-8 shadow-lg shadow-primary/10 ring-1 ring-slate-100">
            <h3 className="text-2xl font-bold text-slate-900">Contact details</h3>
            <p className="text-sm text-slate-600">Aimers IIT & Medical, 201 Zenith Plaza, Mahavir Nagar, Kandivali West, Mumbai.</p>
            <div className="grid gap-3 text-sm text-slate-800 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-100">Phone: +91 98765 43210</div>
              <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-100">Email: admissions@aimers.in</div>
              <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-100">Hours: 8 AM – 8 PM</div>
              <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-100">WhatsApp: +91 98765 43210</div>
            </div>
            <div className="overflow-hidden rounded-2xl" id="map">
              <iframe
                title="Aimers location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.38310995316!2d72.836!3d19.204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDEyJzE0LjQiTiA3MsKwNTAnMDkuNiJF!5e0!3m2!1sen!2sin!4v1610000000000!5m2!1sen!2sin"
                width="100%"
                height="320"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
          <div>
            <InquiryForm title="Book a counseling session" cta="Submit and get a call" />
          </div>
        </div>
      </section>
    </div>
  )
}
