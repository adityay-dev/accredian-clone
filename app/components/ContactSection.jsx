"use client";

import { useState } from "react";

const initialState = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export default function ContactSection() {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = "Name is required.";
    if (!formData.email.trim()) nextErrors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      nextErrors.email = "Email is invalid.";
    if (!formData.phone.trim()) nextErrors.phone = "Phone is required.";
    if (!formData.message.trim()) nextErrors.message = "Message is required.";
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }
    setSubmitted(true);
    setFormData(initialState);
  };

  return (
    <section id="contact" className="bg-white px-6 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-8 rounded-4xl border border-slate-200 bg-slate-50 p-8 shadow-sm lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
            Let’s talk about your next learning move
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Share your goals and our team will help you choose the right path
            for your career.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-sky-500"
              />
              {errors.name && (
                <p className="mt-2 text-sm text-rose-600">{errors.name}</p>
              )}
            </div>
            <div>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-sky-500"
              />
              {errors.email && (
                <p className="mt-2 text-sm text-rose-600">{errors.email}</p>
              )}
            </div>
          </div>
          <div>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone"
              className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-sky-500"
            />
            {errors.phone && (
              <p className="mt-2 text-sm text-rose-600">{errors.phone}</p>
            )}
          </div>
          <div>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Message"
              rows="4"
              className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-sky-500"
            />
            {errors.message && (
              <p className="mt-2 text-sm text-rose-600">{errors.message}</p>
            )}
          </div>
          <button
            type="submit"
            className="rounded-full bg-sky-600 px-6 py-3 font-medium text-white transition hover:bg-sky-700"
          >
            Submit
          </button>
          {submitted && (
            <p className="text-sm font-medium text-emerald-600">
              Thank you! We will reach out shortly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
