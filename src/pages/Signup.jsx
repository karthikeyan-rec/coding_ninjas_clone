import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export function Signup() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    terms: false,
  });
  const [showPwd, setShowPwd] = useState(false);
  const [errors, setErrors] = useState({});
  const { signup, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Demo Sign Up — NinjaTech Academy';
    if (isAuthenticated) navigate('/dashboard', { replace: true });
  }, [isAuthenticated, navigate]);

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (!/^[+\d][\d\s-]{7,15}$/.test(form.phone.trim())) next.phone = 'Enter a valid phone number.';
    if (form.password.length < 6) next.password = 'Password must be at least 6 characters.';
    if (form.confirmPassword !== form.password) next.confirmPassword = 'Passwords do not match.';
    if (!form.terms) next.terms = 'Please accept the demo terms to continue.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast('Please check the highlighted fields.', 'error');
      return;
    }
    const res = await signup(form);
    if (!res.ok) {
      setErrors({ email: res.error });
      showToast(res.error, 'error');
      return;
    }
    showToast(`Demo account created! Welcome, ${res.user.name}.`, 'success');
    navigate('/dashboard');
  };

  const update = (field, value) => {
    setForm((p) => ({ ...p, [field]: value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }));
  };

  return (
    <div className="min-h-[82vh] bg-[#F8FAFC] py-12 sm:py-16 px-4">
      <div className="mx-auto max-w-md">
        <div className="rounded-3xl border border-[#E5E7EB] bg-white p-7 sm:p-8 shadow-xl shadow-slate-900/6">
          <div className="text-center mb-6">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#101828]">Create Account</h1>
            <p className="mt-1.5 text-sm text-[#667085]">
              Start tracking courses, projects, and certificates locally.
            </p>
          </div>

          <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            <ShieldAlert className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
            <p>
              <strong>Demo Auth Notice:</strong> Account data is stored only in your browser&rsquo;s LocalStorage for demonstration purposes. Do not reuse a real password.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            <div>
              <label htmlFor="su-name" className="block text-xs font-semibold text-[#344054] mb-1">
                Full Name
              </label>
              <input
                id="su-name"
                type="text"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                placeholder="e.g., Arjun Mehta"
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[#F36A21] ${errors.name ? 'border-rose-400' : 'border-[#E5E7EB]'}`}
              />
              {errors.name && <p className="mt-1 text-[11px] font-medium text-rose-600">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="su-email" className="block text-xs font-semibold text-[#344054] mb-1">
                Email Address
              </label>
              <input
                id="su-email"
                type="email"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                placeholder="you@example.com"
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[#F36A21] ${errors.email ? 'border-rose-400' : 'border-[#E5E7EB]'}`}
              />
              {errors.email && <p className="mt-1 text-[11px] font-medium text-rose-600">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="su-phone" className="block text-xs font-semibold text-[#344054] mb-1">
                Phone Number
              </label>
              <input
                id="su-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
                placeholder="+91 98765 43210"
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[#F36A21] ${errors.phone ? 'border-rose-400' : 'border-[#E5E7EB]'}`}
              />
              {errors.phone && <p className="mt-1 text-[11px] font-medium text-rose-600">{errors.phone}</p>}
            </div>

            <div>
              <label htmlFor="su-pwd" className="block text-xs font-semibold text-[#344054] mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  id="su-pwd"
                  type={showPwd ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => update('password', e.target.value)}
                  placeholder="Min. 6 characters"
                  className={`w-full rounded-xl border px-3.5 py-2.5 pr-10 text-sm outline-none focus:border-[#F36A21] ${errors.password ? 'border-rose-400' : 'border-[#E5E7EB]'}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((s) => !s)}
                  aria-label={showPwd ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#667085]"
                >
                  {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-[11px] font-medium text-rose-600">{errors.password}</p>}
            </div>

            <div>
              <label htmlFor="su-cpwd" className="block text-xs font-semibold text-[#344054] mb-1">
                Confirm Password
              </label>
              <input
                id="su-cpwd"
                type={showPwd ? 'text' : 'password'}
                value={form.confirmPassword}
                onChange={(e) => update('confirmPassword', e.target.value)}
                placeholder="Re-enter password"
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[#F36A21] ${errors.confirmPassword ? 'border-rose-400' : 'border-[#E5E7EB]'}`}
              />
              {errors.confirmPassword && <p className="mt-1 text-[11px] font-medium text-rose-600">{errors.confirmPassword}</p>}
            </div>

            <div>
              <label className="inline-flex items-start gap-2 text-xs text-[#475467] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.terms}
                  onChange={(e) => update('terms', e.target.checked)}
                  className="mt-0.5 rounded border-[#D0D5DD] accent-[#F36A21]"
                />
                <span>I understand this is a demo platform and accept the local-only terms of use.</span>
              </label>
              {errors.terms && <p className="mt-1 text-[11px] font-medium text-rose-600">{errors.terms}</p>}
            </div>

            <button type="submit" className="btn-primary w-full !py-3 mt-1">
              Create Account
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#667085]">
            Already have a demo account?{' '}
            <Link to="/login" className="font-semibold text-[#F36A21] hover:underline">
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
