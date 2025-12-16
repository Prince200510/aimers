import { useState } from 'react'
import Swal from 'sweetalert2';

const initialForm = {
  name: '',
  phone_number: '',
  course: 'JEE Main & Advanced'
}

export default function InquiryForm({ title = 'Quick Inquiry', cta = 'Submit Inquiry' }) {
  const [formData, setFormData] = useState(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };  
  
  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);
  console.log(formData);

  const url = "https://script.google.com/macros/s/AKfycbwzx8A010uUYdptrkxPGNdEvjvShIkO_jJW5Az4m8pjmCMe-16oc3DIs71V5xeHxEgLug/exec";

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: new URLSearchParams({
        Name: formData.name,
        Phone_number: formData.phone_number,
        Course: formData.course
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
    alert("Error submitting form");
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg shadow-primary/10 hover-lift transition-all duration-300">
      <h3 className="text-lg font-semibold text-slate-900 animate-fadeInUp">{title}</h3>
      <form className="mt-4 space-y-3 animate-fadeInUp animate-delay-200" onSubmit={handleSubmit}>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">
            Name
            <input required name="name" type="text" value={formData.name} onChange={handleInputChange} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20" placeholder="Student name" />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Phone
            <input required type="tel" name="phone_number" value={formData.phone_number} onChange={handleInputChange} className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20" placeholder="10-digit mobile" />
          </label>
        </div>
        <label className="text-sm font-medium text-slate-700">
          Course
          <select required name="course" value={formData.course} onChange={handleInputChange} className="mt-1 mb-2 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/20">
            <option value="JEE Main & Advanced">JEE Main & Advanced</option>
            <option value="MHT-CET">MHT-CET</option>
            <option value="NEET">NEET</option>
            <option value="Foundation (8th–10th)">Foundation (8th–10th)</option>
          </select>
        </label>
        <button type="submit" disabled={isSubmitting} className="w-full rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed">
          {isSubmitting ? 'Submitting...' : cta}
        </button>
      </form>
    </div>
  )
}
