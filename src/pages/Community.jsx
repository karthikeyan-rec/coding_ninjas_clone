import React, { useState, useEffect } from 'react';
import {
  Users,
  MessageSquare,
  Trophy,
  Laptop,
  Calendar,
  HeartHandshake,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { CTASection } from '../components/CTASection';
import { useToast } from '../context/ToastContext';
import { STORAGE_KEYS, readJSON, writeJSON } from '../utils/storage';

const EVENTS = [
  {
    id: 'evt-hack',
    type: 'Hackathon',
    title: 'Weekend GenAI Buildathon 2026',
    date: 'Dec 20 – 21, 2026 · Online',
    desc: 'Form a team of up to 4 learners and ship an AI-powered web or analytics tool in 36 hours with mentor checkpoints.',
    spots: '420+ demo RSVPs',
    icon: Trophy,
  },
  {
    id: 'evt-workshop',
    type: 'Workshop',
    title: 'Hands-On React Performance & Hooks Lab',
    date: 'Dec 27, 2026 · 6:00 PM IST',
    desc: 'Interactive live clinic covering memoization, lazy routes, bundle analysis, and real profiling demos.',
    spots: 'Open for all levels',
    icon: Laptop,
  },
  {
    id: 'evt-contest',
    type: 'Coding Event',
    title: 'Monthly DSA Speed Contest #18',
    date: 'Jan 03, 2027 · 8:00 PM IST',
    desc: 'Four algorithmic problems spanning arrays, graphs, and dynamic programming with post-contest editorial walkthroughs.',
    spots: 'C++, Java & Python',
    icon: Calendar,
  },
];

const DISCUSSIONS = [
  { id: 'd1', title: 'How do you structure folder architecture in medium React + Vite apps?', author: 'Rohan D. (Demo)', replies: 24, tag: 'Frontend' },
  { id: 'd2', title: 'Window functions vs. correlated subqueries — which is faster in PostgreSQL?', author: 'Meera N. (Demo)', replies: 18, tag: 'SQL' },
  { id: 'd3', title: 'Best evaluation metrics for checking faithfulness in RAG chatbots?', author: 'Ananya C. (Demo)', replies: 31, tag: 'GenAI' },
];

const PEER_CLUBS = [
  { icon: Users, title: 'DSA Accountability Pods', desc: 'Daily problem check-ins and peer dry-run interviews to stay consistent before campus placements.' },
  { icon: HeartHandshake, title: 'Open-Source First PR Club', desc: 'Guided weekends practicing Git branching, issue triage, and friendly pull-request reviews.' },
  { icon: MessageSquare, title: 'Data Storytelling Circle', desc: 'Share Power BI and Python dashboards to receive structured critique on clarity and visuals.' },
];

export function Community() {
  const [rsvps, setRsvps] = useState(() => readJSON(STORAGE_KEYS.COMMUNITY_RSVPS, []));
  const { showToast } = useToast();

  useEffect(() => {
    document.title = 'Developer Community — NinjaTech Academy (Demo)';
  }, []);

  const toggleRsvp = (event) => {
    const exists = rsvps.includes(event.id);
    const next = exists ? rsvps.filter((id) => id !== event.id) : [...rsvps, event.id];
    setRsvps(next);
    writeJSON(STORAGE_KEYS.COMMUNITY_RSVPS, next);
    showToast(
      exists
        ? `Removed demo RSVP for "${event.title}".`
        : `Demo RSVP confirmed for "${event.title}"!`,
      exists ? 'info' : 'success'
    );
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <section className="bg-hero-mesh text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/30 bg-[#F36A21]/15 px-3 py-1 text-xs font-semibold text-orange-200 mb-3">
            <Users className="h-3.5 w-3.5" />
            Learn Together
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Developer Community</h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
            Join technical discussions, weekend hackathons, live coding workshops, monthly DSA contests, and peer-led learning circles.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* Events, Hackathons & Workshops */}
        <section>
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101828]">
              Upcoming Hackathons, Workshops &amp; Events
            </h2>
            <p className="mt-1.5 text-sm text-[#667085]">
              Demo event schedule — RSVPs are stored locally in your browser.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {EVENTS.map((ev) => {
              const Icon = ev.icon;
              const joined = rsvps.includes(ev.id);
              return (
                <article key={ev.id} className="flex flex-col rounded-2xl border border-[#E5E7EB] bg-white p-6">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#F36A21]">
                      <Icon className="h-3.5 w-3.5" />
                      {ev.type}
                    </span>
                    <span className="text-xs font-medium text-[#667085]">{ev.spots}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#101828]">{ev.title}</h3>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#475467]">
                    <MapPin className="h-3.5 w-3.5 text-[#F36A21]" />
                    {ev.date}
                  </p>
                  <p className="mt-3 text-sm text-[#667085] leading-relaxed">{ev.desc}</p>
                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => toggleRsvp(ev)}
                      className={joined ? 'btn-secondary w-full !border-emerald-300 !text-[#16A34A]' : 'btn-primary w-full'}
                    >
                      {joined ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          RSVP Saved (Demo)
                        </>
                      ) : (
                        'Reserve Demo Spot'
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Technical Discussions */}
        <section>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101828] mb-6">
            Recent Technical Discussions (Demo)
          </h2>
          <div className="divide-y divide-[#E5E7EB] rounded-2xl border border-[#E5E7EB] bg-white overflow-hidden">
            {DISCUSSIONS.map((d) => (
              <div key={d.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 hover:bg-[#FFF9F5] transition-colors">
                <div>
                  <span className="inline-block rounded-md bg-[#F8FAFC] border border-[#E5E7EB] px-2 py-0.5 text-[11px] font-semibold text-[#F36A21] mb-1.5">
                    {d.tag}
                  </span>
                  <h3 className="text-base font-bold text-[#101828]">{d.title}</h3>
                  <p className="text-xs text-[#667085] mt-1">Started by {d.author}</p>
                </div>
                <button
                  type="button"
                  onClick={() => showToast(`Opened demo thread: "${d.title}" (${d.replies} sample replies).`, 'info')}
                  className="btn-secondary !py-2 !px-4 !text-xs shrink-0"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  {d.replies} Replies
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Peer Learning */}
        <section>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101828] mb-6">
            Peer Learning Circles
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PEER_CLUBS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3EC] text-[#F36A21] mb-4">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold text-[#101828]">{title}</h3>
                <p className="mt-2 text-sm text-[#667085] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <CTASection />
    </div>
  );
}
