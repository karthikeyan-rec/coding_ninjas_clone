import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Github, Linkedin, Youtube, Twitter, Instagram } from 'lucide-react';
import { BrandLogo } from '../assets/BrandLogo';
import { useToast } from '../context/ToastContext';

export function Footer() {
  const { showToast } = useToast();

  const handleInfoLink = (e, label) => {
    e.preventDefault();
    showToast(`${label} — This is a demo policy page placeholder in the educational clone.`, 'info');
  };

  return (
    <footer className="bg-[#0B1120] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand & About */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo dark />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              An independent EdTech platform demo inspired by Coding Ninjas. Learn industry-ready
              Software Development, Data Analytics, Data Science, DSA, and Generative AI through
              structured paths and real-world projects.
            </p>
            <div className="space-y-2 pt-1 text-sm text-slate-400">
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#F36A21] shrink-0" />
                <span>hello@ninjatech-demo.edu</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#F36A21] shrink-0" />
                <span>+91 1800-000-0101 (Demo Support)</span>
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#F36A21] shrink-0" />
                <span>Bengaluru &amp; Gurugram, India</span>
              </p>
            </div>
            <div className="flex items-center gap-2.5 pt-2">
              {[
                { label: 'LinkedIn', icon: Linkedin },
                { label: 'YouTube', icon: Youtube },
                { label: 'GitHub', icon: Github },
                { label: 'Twitter', icon: Twitter },
                { label: 'Instagram', icon: Instagram },
              ].map(({ label, icon: Icon }) => (
                <a
                  key={label}
                  href={`#${label.toLowerCase()}`}
                  aria-label={label}
                  onClick={(e) => handleInfoLink(e, `${label} Community`)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-[#F36A21] hover:bg-[#F36A21] hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Our Courses</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/courses?category=software-development" className="hover:text-[#F36A21] transition-colors">
                  Software Development
                </Link>
              </li>
              <li>
                <Link to="/courses?category=data-analytics" className="hover:text-[#F36A21] transition-colors">
                  Data Analytics
                </Link>
              </li>
              <li>
                <Link to="/courses?category=data-science" className="hover:text-[#F36A21] transition-colors">
                  Data Science
                </Link>
              </li>
              <li>
                <Link to="/courses?category=generative-ai" className="hover:text-[#F36A21] transition-colors">
                  Generative AI
                </Link>
              </li>
              <li>
                <Link to="/courses?category=dsa" className="hover:text-[#F36A21] transition-colors">
                  DSA Mastery
                </Link>
              </li>
              <li>
                <Link to="/courses?category=cybersecurity" className="hover:text-[#F36A21] transition-colors">
                  Cybersecurity
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Programs</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/courses?audience=working-professionals" className="hover:text-[#F36A21] transition-colors">
                  Working Professionals
                </Link>
              </li>
              <li>
                <Link to="/courses?audience=college-students" className="hover:text-[#F36A21] transition-colors">
                  College Students
                </Link>
              </li>
              <li>
                <Link to="/courses/software-development-with-genai" className="hover:text-[#F36A21] transition-colors">
                  Full-Stack + GenAI
                </Link>
              </li>
              <li>
                <Link to="/courses/generative-ai-and-multi-agent-systems" className="hover:text-[#F36A21] transition-colors">
                  Multi-Agent AI Systems
                </Link>
              </li>
              <li>
                <Link to="/courses/training-and-internship-certification" className="hover:text-[#F36A21] transition-colors">
                  Training &amp; Internship
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform & Community */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Platform</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/about" className="hover:text-[#F36A21] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F36A21] transition-colors">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-[#F36A21] transition-colors">
                  Student Dashboard
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#F36A21] transition-colors">
                  Demo Login
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-[#F36A21] transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link to="/community" className="hover:text-[#F36A21] transition-colors">
                  Community
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#F36A21] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#F36A21] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Disclaimer */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} NinjaTech Academy (Demo Clone). Independent educational
            project inspired by Coding Ninjas. Not officially affiliated with Coding Ninjas.
          </p>
          <p className="text-slate-500 shrink-0">
            Statistics, testimonials &amp; auth are illustrative demo data.
          </p>
        </div>
      </div>
    </footer>
  );
}
