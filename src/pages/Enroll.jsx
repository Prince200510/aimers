import { useState } from 'react'
import PageHero from '../components/PageHero'
import Swal from 'sweetalert2'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const initialForm = {
  name: '',
  course: 'NEET',
  phone_number: '',
  email: '',
  college: '',
  parent_name: '',
  parent_contact_no: '',
  address: ''
}

export default function Enroll() {
  const [formData, setFormData] = useState(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formRef, formVisible] = useScrollAnimation({ threshold: 0.15 })
  
    const handleInputChange = (e) => {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
    };  
    
    const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true)

    console.log(formData)
    
    const isPhoneValid = /^\d{10}$/.test(formData.phone_number || '');
    const isParentValid = /^\d{10}$/.test(formData.parent_contact_no || '');

    if (!isPhoneValid || !isParentValid) {
      Swal.fire({
        icon: 'error',
        title: 'Contact Number...',
        text: 'Please enter a valid 10-digit contact number.',
        confirmButtonColor: '#d33'
      });
      setIsSubmitting(false);
      return;
    }

    const url = "https://script.google.com/macros/s/AKfycbzgw7erzIfI-HHfAMlM9Chey-dsdAkKcVC65_7ZzbXWKKKNUEn9bYCKrerTnJ3LieGBgg/exec"
  
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          Name: formData.name,
          Course: formData.course,
          Phone_number: formData.phone_number,
          Email: formData.email,
          College: formData.college,
          Parent_name: formData.parent_name,
          Parent_contact_no: formData.parent_contact_no,
          Address: formData.address
        })
      })
      console.log('Response:', response)
      const result = await response.text()
       Swal.fire({
        icon: 'success',
        title: 'Submitted!',
        text: 'Your message has been sent.',
        confirmButtonColor: '#3085d6'
      })
      setFormData(initialForm)
  
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Something went wrong! Please try again later.',
        confirmButtonColor: '#d33'
      })
      console.error('Error:', error)
      alert("Error submitting form")
    } finally {
      setIsSubmitting(false)
    }
  };

  return (
    <div className="space-y-14">
      <PageHero
        title="Secure your seat at Aimers"
        subtitle="Fill the registration form and our counselors will confirm your batch, scholarships, and onboarding steps."
      />

      <section ref={formRef} className="mx-auto max-w-4xl px-4 lg:px-6">
        <div className={`rounded-3xl bg-white p-8 shadow-lg shadow-primary/10 ring-1 ring-slate-100 hover-lift transition-all duration-1000 ${formVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <form className="space-y-4 animate-fadeInUp" onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-slate-800">
                Student Name
                <input required name="name" value={formData.name} onChange={handleInputChange} type="text" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </label>
              <label className="text-sm font-semibold text-slate-800">
                Course/Class
                <select required name="course" value={formData.course} onChange={handleInputChange} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20">
                  <option value="JEE Main & Advanced">JEE Main & Advanced</option>
                  <option value="MHT-CET">MHT-CET</option>
                  <option value="NEET">NEET</option>
                  <option value="Foundation (8th–10th)">Foundation (8th–10th)</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-800">
                Mobile
                <input required name="phone_number" value={formData.phone_number} onChange={handleInputChange} type="tel" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </label>
              <label className="text-sm font-semibold text-slate-800">
                Email
                <input required name="email" value={formData.email} onChange={handleInputChange} type="email" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </label>
              <label className="text-sm font-semibold text-slate-800">
                School/College
                <input required name="college" value={formData.college} onChange={handleInputChange} type="text" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </label>
              <label className="text-sm font-semibold text-slate-800">
                Parent Name
                <input required name="parent_name" value={formData.parent_name} onChange={handleInputChange} type="text" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </label>
              <label className="text-sm font-semibold text-slate-800">
                Parent Mobile
                <input required name="parent_contact_no" value={formData.parent_contact_no} onChange={handleInputChange} type="tel" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20" />
              </label>
              <label className="text-sm font-semibold text-slate-800">
                Address
                <textarea required name="address" value={formData.address} onChange={handleInputChange} rows="3" className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20"></textarea>
              </label>
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Submitting...' : 'Submit registration'}
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
