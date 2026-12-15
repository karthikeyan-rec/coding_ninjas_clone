import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Modal } from '../components/Modal';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const { login, loginAsDemo, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/dashboard';

  useEffect(() => {
    document.title = 'Demo Login — NinjaTech Academy';
    if (isAuthenticated) navigate(redirectTo, { replace: true });
  }, [isAuthenticated, navigate, redirectTo]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }
    const res = await login({ email, password, remember });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    showToast(`Welcome back, ${res.user.name}! (Demo session)`, 'success');
    navigate(redirectTo, { replace: true });
  };

  const handleQuickDemo = () => {
    loginAsDemo(remember);
    showToast('Signed in with the built-in Demo Student account!', 'success');
    navigate(redirectTo, { replace: true });
  };

  const handleForgot = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail.trim())) {
      showToast('Enter a valid email address.', 'error');
      return;
    }
    setForgotOpen(false);
    setResetEmail('');
    showToast('Demo password reset link simulated (no real email sent).', 'info');
  };

  return (
    <div className="min-h-[82vh] bg-[#F8FAFC] py-12 sm:py-16 px-4">
      <div className="mx-auto max-w-md">
        <div className="rounded-3xl border border-[#E5E7EB] bg-white p-7 sm:p-8 shadow-xl shadow-slate-900/6">
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3EC] px-3 py-1 text-xs font-semibold text-[#F36A21] mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              Demo Authentication
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#101828]">Welcome Back</h1>
            <p className="mt-1.5 text-sm text-[#667085]">
              Log in to access your local Student Dashboard.
            </p>
          </div>

          <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
            <ShieldAlert className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
            <p>
              <strong>Demo Mode:</strong> Client-side authentication using LocalStorage — not production-secure. Quick login:{' '}
              <code className="font-semibold">student@demo.edu</code> / <code className="font-semibold">demo1234</code>
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-xs font-semibold text-[#344054] mb-1">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@demo.edu"
                className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 text-sm outline-none focus:border-[#F36A21] focus:ring-3 focus:ring-[#F36A21]/12"
              />
            </div>

            <div>
              <label htmlFor="login-password" className="block text-xs font-semibold text-[#344054] mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPwd ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 pr-10 text-sm outline-none focus:border-[#F36A21] focus:ring-3 focus:ring-[#F36A21]/12"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((s) => !s)}
                  aria-label={showPwd ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#667085] hover:text-[#101828]"
                >
                  {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="inline-flex items-center gap-2 text-[#475467] cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded border-[#D0D5DD] accent-[#F36A21]"
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={() => setForgotOpen(true)}
                className="font-semibold text-[#F36A21] hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <button type="submit" className="btn-primary w-full !py-3">
              Login
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <button
            type="button"
            onClick={handleQuickDemo}
            className="btn-secondary w-full mt-3 !py-2.5"
          >
            Continue Instantly as Demo Student
          </button>

          <p className="mt-6 text-center text-sm text-[#667085]">
            New here?{' '}
            <Link to="/signup" className="font-semibold text-[#F36A21] hover:underline">
              Create a Demo Account
            </Link>
          </p>
        </div>
      </div>

      <Modal
        isOpen={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Reset Demo Password"
        subtitle="Simulated recovery flow — no emails are actually dispatched."
      >
        <form onSubmit={handleForgot} className="space-y-4">
          <input
            type="email"
            required
            value={resetEmail}
            onChange={(e) => setResetEmail(e.target.value)}
            placeholder="Enter your registered demo email"
            className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 text-sm outline-none focus:border-[#F36A21]"
          />
          <button type="submit" className="btn-primary w-full">
            Simulate Reset Link
          </button>
        </form>
      </Modal>
    </div>
  );
}
