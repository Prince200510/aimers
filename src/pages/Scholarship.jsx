import { useState } from 'react'
import PageHero from '../components/PageHero'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import Swal from 'sweetalert2'

const initialForm = {
  studentName: '',
  parentName: '',
  contactNumber: '',
  email: '',
  class: '',
  course: '',
  previousExamScore: '',
  category: '',
  annualIncome: '',
  reason: ''
}

export default function Scholarship() {
  const [typesRef, typesVisible] = useScrollAnimation({ threshold: 0.15 })
  const [formRef, formVisible] = useScrollAnimation({ threshold: 0.15 })
  const [termsRef, termsVisible] = useScrollAnimation({ threshold: 0.15 })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [formData, setFormData] = useState(initialForm)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const phoneRegex = /^[0-9]{10}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!phoneRegex.test(formData.contactNumber)) {
      Swal.fire({
        icon: 'error',
        title: 'Invalid Contact Number',
        text: 'Contact number must be exactly 10 digits and contain only numbers.',
        confirmButtonColor: '#d33'
      });
      setIsSubmitting(false);
      return;
    }

    if (!emailRegex.test(formData.email)) {
      Swal.fire({
        icon: 'error',
        title: 'Invalid Email',
        text: 'Please enter a valid email address.',
        confirmButtonColor: '#d33'
      });
      setIsSubmitting(false);
      return;
    }

    console.log(formData);
    
    const url = "https://script.google.com/macros/s/AKfycbzkKkgF9pOG9_UYFg71TM-xVqKjLZ0aWlEusGM9XIBhm2stFq8ca2IJuTQooMzLOlDfqg/exec";
    
      try {
        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          body: new URLSearchParams({
            Name: formData.studentName,
            Phone_number: formData.contactNumber,
            Email: formData.email,
            Parent_name: formData.parentName,
            Current_class: formData.class,
            Course_interested: formData.course,
            Previous_exam_score: formData.previousExamScore,
            Scholarship_category: formData.category,
            Annual_family_income: formData.annualIncome,
            Message: formData.reason          
            })
        })
        console.log('Response:', response);
        const result = await response.text();
         Swal.fire({
          icon: 'success',
          title: 'Submitted!',
          text: 'Your message has been sent.',
          confirmButtonColor: '#3085d6'
        });
        setFormData(initialForm);
    
      } catch (error) {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Something went wrong! Please try again later.',
          confirmButtonColor: '#d33'
        });
        console.error('Error:', error);
      } finally {
        setIsSubmitting(false);
      }
    };

  return (
    <div className="space-y-14">
      <PageHero 
        title="Scholarship Programs" 
        subtitle="Merit-based scholarships and financial assistance for deserving students. Apply now to unlock your potential with reduced fees."
        actions={
          <div className="mt-4 rounded-full bg-white/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
            Up to 50% fee waiver available
          </div>
        }
      />

      <section ref={typesRef} className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className={`grid gap-8 lg:grid-cols-3 transition-all duration-1000 ${typesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="rounded-2xl bg-gradient-to-br from-primary via-primary-dark to-slate-900 p-6 text-white shadow-xl shadow-primary/20 hover-lift transition-all duration-300 animate-slideInLeft">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur">
              <span className="text-2xl">🎓</span>
            </div>
            <h3 className="text-xl font-bold">Merit Scholarship</h3>
            <p className="mt-2 text-sm text-white/80">Up to 50% fee waiver for students with exceptional academic performance.</p>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li>• Board exam score above 90%</li>
              <li>• Previous competitive exam rank</li>
              <li>• School academic achievements</li>
            </ul>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-accent via-orange-500 to-orange-600 p-6 text-white shadow-xl shadow-accent/20 hover-lift transition-all duration-300 animate-zoomIn animate-delay-200">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur">
              <span className="text-2xl">💡</span>
            </div>
            <h3 className="text-xl font-bold">Need-Based Support</h3>
            <p className="mt-2 text-sm text-white/80">Financial assistance for bright students from economically weaker sections.</p>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li>• Family income criteria</li>
              <li>• Documentation required</li>
              <li>• Up to 40% fee waiver</li>
            </ul>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-green-600 via-green-700 to-green-800 p-6 text-white shadow-xl shadow-green-600/20 hover-lift transition-all duration-300 animate-slideInRight animate-delay-400">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur">
              <span className="text-2xl">🏆</span>
            </div>
            <h3 className="text-xl font-bold">Topper Rewards</h3>
            <p className="mt-2 text-sm text-white/80">Special incentives for students achieving top ranks in entrance exams.</p>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li>• AIR Top 100: Full fee waiver</li>
              <li>• AIR Top 500: 75% waiver</li>
              <li>• AIR Top 1000: 50% waiver</li>
            </ul>
          </div>
        </div>
      </section>

      <section ref={formRef} className="mx-auto max-w-4xl px-4 lg:px-6">
        <div className={`rounded-3xl bg-white p-8 shadow-xl shadow-primary/10 ring-1 ring-slate-100 hover-lift transition-all duration-1000 ${formVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="mb-6 animate-fadeInUp">
            <h2 className="text-2xl font-bold text-slate-900">Apply for Scholarship</h2>
            <p className="mt-2 text-sm text-slate-600">Fill in the details below to apply for our scholarship programs. Our team will review your application within 3-5 working days.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 animate-fadeInUp animate-delay-200">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-slate-700">Student Name *</label>
                <input type="text" name="studentName" value={formData.studentName} onChange={handleChange} required className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="Enter student's full name" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700">Parent/Guardian Name *</label>
                <input type="text" name="parentName" value={formData.parentName} onChange={handleChange} required className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="Enter parent's name" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700">Contact Number *</label>
                <input type="tel" name="contactNumber" value={formData.contactNumber} onChange={handleChange} required maxLength={10} pattern="[0-9]{10}" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="10-digit mobile number" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700">Email Address *</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="your.email@example.com" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700">Current Class *</label>
                <select name="class" value={formData.class} onChange={handleChange} required className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20">
                  <option value="">Select class</option>
                  <option value="8th">Class 8th</option>
                  <option value="9th">Class 9th</option>
                  <option value="10th">Class 10th</option>
                  <option value="11th">Class 11th</option>
                  <option value="12th">Class 12th</option>
                  <option value="12th-pass">12th Pass (Dropper)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700">Course Interested In *</label>
                <select name="course" value={formData.course} onChange={handleChange} required className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20">
                  <option value="">Select course</option>
                  <option value="jee">JEE Main & Advanced</option>
                  <option value="mht-cet">MHT-CET</option>
                  <option value="neet">NEET</option>
                  <option value="foundation">Foundation (8th-10th)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700">Previous Exam Score/Percentage</label>
                <input type="text" name="previousExamScore" value={formData.previousExamScore} onChange={handleChange} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="e.g., 95% or AIR 500" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700">Scholarship Category *</label>
                <select name="category" value={formData.category} onChange={handleChange} required className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20">
                  <option value="">Select category</option>
                  <option value="merit">Merit-Based</option>
                  <option value="need">Need-Based</option>
                  <option value="topper">Topper Reward</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700">Annual Family Income</label>
                <select name="annualIncome" value={formData.annualIncome} onChange={handleChange} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20">
                  <option value="">Select income range</option>
                  <option value="below-3">Below ₹3 Lakhs</option>
                  <option value="3-6">₹3 - 6 Lakhs</option>
                  <option value="6-10">₹6 - 10 Lakhs</option>
                  <option value="above-10">Above ₹10 Lakhs</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700">Any message *</label>
              <textarea name="reason" value={formData.reason} onChange={handleChange} required rows="4" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="Tell us about your academic goals, achievements, and why you need this scholarship..." />
            </div>
            {/* <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
              <p className="font-semibold text-slate-800">Documents Required (after application approval):</p>
              <ul className="mt-2 space-y-1 text-sm">
                <li>• Previous year's mark sheet/report card</li>
                <li>• Income certificate (for need-based scholarship)</li>
                <li>• Identity proof (Aadhar card copy)</li>
                <li>• Passport size photograph</li>
              </ul>
            </div> */}
            <div className="flex flex-wrap gap-3">
              <button type="submit" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 hover:shadow-xl">Submit Application</button>
              <button type="button" onClick={() => setFormData({ studentName: '', parentName: '', contactNumber: '', email: '', class: '', course: '', previousExamScore: '', category: '', annualIncome: '', reason: '' })} className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5">Reset Form</button>
            </div>
          </form>
        </div>
      </section>
      <section ref={termsRef} className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className={`rounded-2xl bg-gradient-to-br from-slate-50 to-white p-8 shadow-lg ring-1 ring-slate-100 hover-lift transition-all duration-1000 ${termsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-xl font-bold text-slate-900">Scholarship Terms & Conditions</h3>
          <div className="mt-4 grid gap-4 text-sm text-slate-600 md:grid-cols-2">
            <div>
              <h4 className="font-semibold text-slate-800">Eligibility</h4>
              <ul className="mt-2 space-y-1">
                <li>• Application must be submitted before batch commencement</li>
                <li>• All supporting documents must be genuine</li>
                <li>• Previous academic records will be verified</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-800">Renewal</h4>
              <ul className="mt-2 space-y-1">
                <li>• Maintain 75% attendance throughout the course</li>
                <li>• Score consistently in internal tests</li>
                <li>• Scholarship review every 6 months</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-800">Selection Process</h4>
              <ul className="mt-2 space-y-1">
                <li>• Applications reviewed within 5 working days</li>
                <li>• Selected candidates will be contacted via phone/email</li>
                <li>• Final decision rests with the management</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-800">Contact</h4>
              <ul className="mt-2 space-y-1">
                <li>• Phone: +91 98765 43210</li>
                <li>• Email: scholarships@aimers.in</li>
                <li>• Visit our office for more details</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
