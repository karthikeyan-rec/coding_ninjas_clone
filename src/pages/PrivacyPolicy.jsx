import React, { useEffect } from 'react';
import { ShieldCheck } from 'lucide-react';

export function PrivacyPolicy() {
  useEffect(() => {
    document.title = 'Privacy Policy — NinjaTech Academy (Demo)';
  }, []);

  return (
    <div className="bg-[#F8FAFC] min-h-screen py-14 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#E5E7EB] bg-white p-7 sm:p-10 shadow-sm space-y-6">
          <div className="border-b border-[#F1F5F9] pb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3EC] px-3 py-1 text-xs font-semibold text-[#F36A21] mb-3">
              <ShieldCheck className="h-3.5 w-3.5" />
              Demo Legal Document
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101828]">Privacy Policy</h1>
            <p className="mt-2 text-sm text-[#667085]">Last updated: December 2026 · Independent educational demo</p>
          </div>

          <section className="space-y-2 text-sm leading-relaxed text-[#475467]">
            <h2 className="text-lg font-bold text-[#101828]">1. Local-Only Demonstration</h2>
            <p>
              NinjaTech Academy is an independent frontend demonstration inspired by Coding Ninjas. It has no backend server and does not transmit, sell, or share form submissions, login records, or enrollment data with any external service.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-[#475467]">
            <h2 className="text-lg font-bold text-[#101828]">2. Data Stored in Your Browser</h2>
            <p>
              When you interact with demo signup, login, course enrollment, webinar booking, community RSVPs, or contact forms, information is saved exclusively in your browser&rsquo;s <code>localStorage</code> or <code>sessionStorage</code>. Demo passwords are hashed with salted SHA-256 via Web Crypto before local storage, though client-side storage is not intended for real credentials.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-[#475467]">
            <h2 className="text-lg font-bold text-[#101828]">3. Removing Your Demo Data</h2>
            <p>
              You can clear all demo accounts, progress, inquiries, and RSVPs at any time by clearing site data for this domain in your browser settings.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-[#475467]">
            <h2 className="text-lg font-bold text-[#101828]">4. Non-Affiliation Notice</h2>
            <p>
              This project is created for educational and portfolio demonstration purposes and is not officially affiliated with or endorsed by Coding Ninjas.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
