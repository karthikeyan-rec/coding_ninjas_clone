import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { STORAGE_KEYS, prependRecord } from '../utils/storage';

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    document.title = 'Contact Us — NinjaTech Academy (Demo)';
  }, []);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (!/^[+\d][\d\s-]{7,15}$/.test(form.phone.trim())) next.phone = 'Enter a valid phone number.';
    if (!form.subject.trim()) next.subject = 'Please add a subject.';
    if (form.message.trim().length < 10) next.message = 'Message should be at least 10 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast('Please fix the highlighted fields before submitting.', 'error');
      return;
    }
    prependRecord(STORAGE_KEYS.CONTACT_SUBMISSIONS, {
      ...form,
      submittedAt: new Date().toISOString(),
    });
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    showToast('Your message has been saved locally (demo submission).', 'success');
  };

  const update = (field, value) => {
    setForm((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }));
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      <section className="bg-hero-mesh text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-orange-400/30 bg-[#F36A21]/15 px-3 py-1 text-xs font-semibold text-orange-200 mb-3">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Contact Our Team</h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
            Have questions about tracks, schedules, or campus partnerships? Send a demo inquiry below and it will be saved locally inside your browser.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            {[
              { icon: Mail, title: 'Email Support', val: 'hello@ninjatech-demo.edu', sub: 'Typical demo reply window: 24 hrs' },
              { icon: Phone, title: 'Advisor Desk', val: '+91 1800-000-0101', sub: 'Demo placeholder phone line' },
              { icon: MapPin, title: 'Learning Hubs', val: 'Bengaluru & Gurugram, India', sub: 'Hybrid workshops & community meetups' },
              { icon: Clock, title: 'Support Hours', val: 'Mon – Sat · 10:00 AM – 7:00 PM IST', sub: 'Weekend webinar hosting available' },
            ].map(({ icon: Icon, title, val, sub }) => (
              <div key={title} className="flex items-start gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EC] text-[#F36A21]">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#101828]">{title}</h2>
                  <p className="text-sm font-semibold text-[#344054] mt-0.5">{val}</p>
                  <p className="text-xs text-[#667085] mt-0.5">{sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6 sm:p-8 shadow-sm">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-[#16A34A]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h2 className="text-2xl font-extrabold text-[#101828]">Message Received (Demo)</h2>
                  <p className="mx-auto max-w-md text-sm text-[#667085]">
                    Since there is no live backend attached, your submission was stored locally in LocalStorage for demonstration purposes.
                  </p>
                  <button type="button" onClick={() => setSubmitted(false)} className="btn-primary">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <h2 className="text-xl font-extrabold text-[#101828] mb-1">Send Us a Message</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-name" className="block text-xs font-semibold text-[#344054] mb-1">
                        Full Name
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => update('name', e.target.value)}
                        placeholder="Your full name"
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[#F36A21] focus:ring-3 focus:ring-[#F36A21]/12 ${errors.name ? 'border-rose-400' : 'border-[#E5E7EB]'}`}
                      />
                      {errors.name && <p className="mt-1 text-[11px] font-medium text-rose-600">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="c-email" className="block text-xs font-semibold text-[#344054] mb-1">
                        Email Address
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => update('email', e.target.value)}
                        placeholder="you@example.com"
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[#F36A21] focus:ring-3 focus:ring-[#F36A21]/12 ${errors.email ? 'border-rose-400' : 'border-[#E5E7EB]'}`}
                      />
                      {errors.email && <p className="mt-1 text-[11px] font-medium text-rose-600">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="c-phone" className="block text-xs font-semibold text-[#344054] mb-1">
                        Phone Number
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => update('phone', e.target.value)}
                        placeholder="+91 98765 43210"
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[#F36A21] focus:ring-3 focus:ring-[#F36A21]/12 ${errors.phone ? 'border-rose-400' : 'border-[#E5E7EB]'}`}
                      />
                      {errors.phone && <p className="mt-1 text-[11px] font-medium text-rose-600">{errors.phone}</p>}
                    </div>
                    <div>
                      <label htmlFor="c-subject" className="block text-xs font-semibold text-[#344054] mb-1">
                        Subject
                      </label>
                      <input
                        id="c-subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) => update('subject', e.target.value)}
                        placeholder="Course guidance, internship, etc."
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[#F36A21] focus:ring-3 focus:ring-[#F36A21]/12 ${errors.subject ? 'border-rose-400' : 'border-[#E5E7EB]'}`}
                      />
                      {errors.subject && <p className="mt-1 text-[11px] font-medium text-rose-600">{errors.subject}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-msg" className="block text-xs font-semibold text-[#344054] mb-1">
                      Message
                    </label>
                    <textarea
                      id="c-msg"
                      rows={5}
                      value={form.message}
                      onChange={(e) => update('message', e.target.value)}
                      placeholder="Tell us what you'd like to learn or ask..."
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[#F36A21] focus:ring-3 focus:ring-[#F36A21]/12 ${errors.message ? 'border-rose-400' : 'border-[#E5E7EB]'}`}
                    />
                    {errors.message && <p className="mt-1 text-[11px] font-medium text-rose-600">{errors.message}</p>}
                  </div>

                  <button type="submit" className="btn-primary w-full sm:w-auto !px-7 !py-3">
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
