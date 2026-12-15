import React, { useEffect } from 'react';
import { FileText } from 'lucide-react';

export function Terms() {
  useEffect(() => {
    document.title = 'Terms & Conditions — NinjaTech Academy (Demo)';
  }, []);

  return (
    <div className="bg-[#F8FAFC] min-h-screen py-14 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#E5E7EB] bg-white p-7 sm:p-10 shadow-sm space-y-6">
          <div className="border-b border-[#F1F5F9] pb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3EC] px-3 py-1 text-xs font-semibold text-[#F36A21] mb-3">
              <FileText className="h-3.5 w-3.5" />
              Demo Legal Document
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#101828]">Terms &amp; Conditions</h1>
            <p className="mt-2 text-sm text-[#667085]">Last updated: December 2026 · Independent educational demo</p>
          </div>

          <section className="space-y-2 text-sm leading-relaxed text-[#475467]">
            <h2 className="text-lg font-bold text-[#101828]">1. Educational Demo Purpose</h2>
            <p>
              All courses, enrollment statuses, statistics, testimonials, webinar bookings, and certificates displayed in this application are illustrative sample data provided solely to demonstrate modern EdTech web design and React functionality.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-[#475467]">
            <h2 className="text-lg font-bold text-[#101828]">2. No Real Financial or Academic Contracts</h2>
            <p>
              Clicking &ldquo;Enroll Now&rdquo;, &ldquo;Book a Free Webinar&rdquo;, or earning a dashboard certificate does not create a paid subscription, binding contract, or accredited academic credential.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-[#475467]">
            <h2 className="text-lg font-bold text-[#101828]">3. Demo Accounts &amp; Safe Usage</h2>
            <p>
              Do not enter sensitive personal data or reuse real passwords inside the demo authentication forms. The platform is provided &ldquo;as is&rdquo; for evaluation and learning purposes.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-[#475467]">
            <h2 className="text-lg font-bold text-[#101828]">4. Intellectual Property</h2>
            <p>
              Original layout inspiration is acknowledged from Coding Ninjas; this repository uses its own React implementation, SVG graphics, and fictional demo content without claiming official affiliation.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
