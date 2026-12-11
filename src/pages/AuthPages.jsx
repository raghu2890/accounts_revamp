import React, { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  CheckCircle2,
  ScanText,
  Building2,
  Users,
  FileText,
  ShieldCheck,
  ArrowRight,
  Lock,
} from 'lucide-react';
import { PLANS, BILLING_CYCLES, CURRENCIES } from '../config/plans';

export function SignInPage() {
  const [showPw, setShowPw] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <section className="auth-page auth-bg-surface">
      <div className="container" style={{ maxWidth: 1020 }}>
        <div
          className="grid-2-col"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.05fr 0.95fr',
            gap: 28,
            alignItems: 'stretch',
          }}
        >
          {/* Left Visual Showcase Panel (#12376B) */}
          <div
            style={{
              backgroundColor: '#12376B',
              color: '#FFFFFF',
              borderRadius: 16,
              padding: '28px 28px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 20,
              boxShadow: '0px 16px 36px rgba(18, 55, 107, 0.18)',
            }}
          >
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  backgroundColor: 'rgba(149, 239, 191, 0.16)',
                  color: '#95EFBF',
                  padding: '5px 12px',
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 700,
                  marginBottom: 14,
                }}
              >
                <ShieldCheck size={14} /> Secure Cloud GST &amp; Accounting Workspace
              </div>

              <h1 style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.3, margin: '0 0 10px', color: '#FFFFFF' }}>
                Welcome back to AFBEX Accounts
              </h1>
              <p style={{ fontSize: 14, color: '#D3E3F5', margin: '0 0 18px', lineHeight: 1.6 }}>
                Access your GST invoices, E-Way bills, financial statements, and Premium AI OCR bill scanner with strict Owner, Admin &amp; Accountant controls.
              </p>

              <div
                style={{
                  borderRadius: 12,
                  overflow: 'hidden',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                  backgroundColor: '#0F356E',
                }}
              >
                <img
                  src="/assets/signin-visual.jpg"
                  alt="AFBEX Accounts Cloud GST Dashboard and AI OCR Preview"
                  style={{ width: '100%', height: 220, objectFit: 'cover' }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gap: 8, fontSize: 13, color: '#E6F4FF' }}>
              {[
                'Free: Owner only • Standard: Owner + 2 Accountant seats',
                'Premium: Owner + 1 Admin + 4 Accountants + AI OCR',
                'Role-isolated multi-company books & GST/TDS reporting',
              ].map((pt) => (
                <div key={pt} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <CheckCircle2 size={15} color="#95EFBF" style={{ flexShrink: 0 }} />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Crisp Sign In Card */}
          <div
            className="auth-card"
            style={{
              maxWidth: '100%',
              borderRadius: 16,
              padding: '36px 32px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <img
                src="/assets/Afbex_accounts.png"
                alt="AFBEX Accounts Logo"
                style={{ height: 42, width: 'auto', objectFit: 'contain', margin: '0 auto 14px' }}
              />
              <h2 style={{ fontSize: 22, fontWeight: 700, color: '#262626', margin: '0 0 4px' }}>
                Sign in to your account
              </h2>
              <p style={{ margin: 0, fontSize: 13.5, color: '#8C8C8C' }}>
                Enter your Owner, Admin, or Accountant credentials
              </p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 15 }}>
              <div>
                <label htmlFor="signin-email" style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#262626', marginBottom: 5 }}>
                  Email *
                </label>
                <input
                  id="signin-email"
                  name="email"
                  autoComplete="email"
                  required
                  type="email"
                  className="form-input"
                  placeholder="owner@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="signin-password" style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#262626', marginBottom: 5 }}>
                  Password *
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    id="signin-password"
                    name="password"
                    autoComplete="current-password"
                    required
                    type={showPw ? 'text' : 'password'}
                    className="form-input"
                    placeholder="Enter password"
                    style={{ paddingRight: 38 }}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((p) => !p)}
                    aria-label="Toggle password visibility"
                    style={{
                      position: 'absolute',
                      right: 10,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: '#8C8C8C',
                    }}
                  >
                    {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: '#595959' }}>
                  <input type="checkbox" defaultChecked /> Keep me signed in
                </label>
                <Link to="/forgot-password" style={{ color: '#1777FF', fontSize: 13, fontWeight: 600 }}>
                  Forgot password?
                </Link>
              </div>

              <button type="submit" className="auth-btn" style={{ padding: '12px 16px' }}>
                Sign in to Workspace
              </button>
            </form>

            <div
              style={{
                marginTop: 22,
                paddingTop: 16,
                borderTop: '1px solid #EDF2F7',
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 13,
              }}
            >
              <span>
                New to AFBEX?{' '}
                <Link to="/signup" style={{ color: '#1777FF', fontWeight: 600 }}>
                  Create account
                </Link>
              </span>
              <Link to="/privacy-policy" style={{ color: '#1777FF', fontWeight: 500 }}>
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SignUpPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialPlan = searchParams.get('plan_preference') || 'standard';
  const [selectedPlan, setSelectedPlan] = useState(
    ['free', 'standard', 'premium'].includes(initialPlan) ? initialPlan : 'standard'
  );
  const [billingCycle, setBillingCycle] = useState(BILLING_CYCLES.ANNUAL);
  const [currency, setCurrency] = useState(CURRENCIES.INR);
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirm: '',
    agree: true,
  });

  const activePlan = PLANS.find((p) => p.id === selectedPlan) || PLANS[1];
  const isAnnual = billingCycle === BILLING_CYCLES.ANNUAL;
  const priceObj = activePlan.pricing[currency];
  const displayPrice = isAnnual ? priceObj.annualMonthlyEquivalent : priceObj.monthly;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    setError('');
    const params = new URLSearchParams({
      plan: selectedPlan,
      billing: billingCycle,
      currency,
      name: form.name,
      email: form.email,
    });
    navigate(`/onboard?${params.toString()}`);
  };

  return (
    <section className="auth-bg-surface" style={{ padding: '44px 0 64px', minHeight: 'calc(100vh - 63px)' }}>
      <div className="container">
        <div
          className="grid-2-col"
          style={{
            display: 'grid',
            gridTemplateColumns: '0.95fr 1.05fr',
            gap: 28,
            alignItems: 'stretch',
            maxWidth: 1080,
            margin: '0 auto',
          }}
        >
          {/* Left Panel: #12376B Navy Value Summary */}
          <div
            style={{
              backgroundColor: '#12376B',
              color: '#FFFFFF',
              borderRadius: 16,
              padding: '32px 28px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 20,
              boxShadow: '0px 16px 36px rgba(18, 55, 107, 0.18)',
            }}
          >
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  backgroundColor: 'rgba(149, 239, 191, 0.16)',
                  color: '#95EFBF',
                  padding: '5px 12px',
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 700,
                  marginBottom: 14,
                }}
              >
                <ShieldCheck size={14} /> 14-Day Free Trial on Paid Plans • Free Forever ₹0
              </div>

              <h1 style={{ fontSize: 29, fontWeight: 700, lineHeight: 1.3, margin: '0 0 10px', color: '#FFFFFF' }}>
                Launch your GST accounting &amp; billing workspace in minutes.
              </h1>
              <p style={{ fontSize: 14.5, color: '#D3E3F5', lineHeight: 1.6, margin: '0 0 20px' }}>
                Start on <strong>{activePlan.name}</strong> and complete your guided company setup right after registration.
              </p>

              {/* Dynamic Selected Plan Breakdown Card */}
              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                  borderRadius: 14,
                  padding: 20,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div>
                    <div style={{ fontSize: 12, color: '#95EFBF', fontWeight: 700 }}>SELECTED PLAN</div>
                    <div style={{ fontSize: 22, fontWeight: 700 }}>{activePlan.name}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 24, fontWeight: 800 }}>
                      {priceObj.symbol}
                      {displayPrice.toLocaleString('en-IN')}
                      {displayPrice > 0 ? '/mo' : ''}
                    </div>
                    <div style={{ fontSize: 11.5, color: '#D3E3F5' }}>
                      {displayPrice === 0 ? 'Free Forever' : isAnnual ? 'Billed annually' : 'Billed monthly'}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'grid', gap: 9, fontSize: 13.5, color: '#E6F4FF', marginBottom: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Building2 size={15} color="#95EFBF" />
                    <span>
                      <strong>{activePlan.limits.companies}</strong>{' '}
                      {activePlan.limits.companies === 1 ? 'Company' : 'Companies'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Users size={15} color="#95EFBF" />
                    <span>{activePlan.limits.loginsLabel}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <FileText size={15} color="#95EFBF" />
                    <span>{activePlan.limits.documentsLabel}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {activePlan.limits.aiOcr ? (
                      <>
                        <ScanText size={15} color="#FDB437" />
                        <span style={{ color: '#FDB437', fontWeight: 700 }}>AI OCR Bill &amp; Invoice Scanning Included</span>
                      </>
                    ) : (
                      <>
                        <Lock size={15} color="#D3E3F5" />
                        <span style={{ color: '#D3E3F5' }}>AI OCR available in Premium (₹1,499/mo)</span>
                      </>
                    )}
                  </div>
                </div>

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.14)', paddingTop: 12, display: 'grid', gap: 6 }}>
                  {activePlan.highlights.slice(0, 4).map((h) => (
                    <div key={h} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: '#D3E3F5' }}>
                      <CheckCircle2 size={14} color="#95EFBF" style={{ flexShrink: 0 }} />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ fontSize: 12.5, color: '#D3E3F5', borderTop: '1px solid rgba(255,255,255,0.15)', paddingTop: 14 }}>
              <strong>Seat Summary:</strong> Free: Owner only • Standard: Owner + 2 Accountant seats • Premium: Owner + 1 Admin + 4 Accountants.
            </div>
          </div>

          {/* Right Panel: Crisp White Registration Card */}
          <div
            className="auth-card"
            style={{ maxWidth: '100%', borderRadius: 16, padding: '30px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 11,
                    backgroundColor: '#EDF4FF',
                    border: '1px solid #C0DAFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src="/assets/images/favicon.png"
                    alt="AFBEX Accounts Mark"
                    style={{ height: 28, width: 28, objectFit: 'contain' }}
                  />
                </div>
                <div>
                  <h2 style={{ fontSize: 20, fontWeight: 700, color: '#262626', margin: 0 }}>Create your account</h2>
                  <p style={{ margin: 0, fontSize: 12.5, color: '#8C8C8C' }}>Step 1 of 2 • Account &amp; Plan Selection</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  type="button"
                  onClick={() => setBillingCycle(isAnnual ? BILLING_CYCLES.MONTHLY : BILLING_CYCLES.ANNUAL)}
                  style={{
                    fontSize: 11.5,
                    fontWeight: 700,
                    padding: '5px 10px',
                    borderRadius: 999,
                    border: '1px solid #0D773F',
                    backgroundColor: isAnnual ? '#E8FFCC' : '#FFFFFF',
                    color: '#0D773F',
                    cursor: 'pointer',
                  }}
                >
                  {isAnnual ? 'Annual (Save More)' : 'Monthly'}
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency(currency === CURRENCIES.INR ? CURRENCIES.USD : CURRENCIES.INR)}
                  style={{
                    fontSize: 11.5,
                    fontWeight: 700,
                    padding: '5px 10px',
                    borderRadius: 999,
                    border: '1px solid #C0DAFF',
                    backgroundColor: '#EDF4FF',
                    color: '#0A2D78',
                    cursor: 'pointer',
                  }}
                >
                  {currency === CURRENCIES.INR ? '₹ INR' : '$ USD'}
                </button>
              </div>
            </div>

            {/* 3-Plan Selector */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 16 }}>
              {PLANS.map((p) => {
                const active = p.id === selectedPlan;
                const pr = p.pricing[currency];
                const amt = isAnnual ? pr.annualMonthlyEquivalent : pr.monthly;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPlan(p.id)}
                    style={{
                      padding: '10px 8px',
                      borderRadius: 10,
                      border: active ? '2px solid #0D773F' : '1px solid #D9D9D9',
                      backgroundColor: active ? '#E8FFCC' : '#FAFAFB',
                      cursor: 'pointer',
                      textAlign: 'center',
                      position: 'relative',
                    }}
                  >
                    {p.id === 'premium' && (
                      <span
                        style={{
                          display: 'inline-block',
                          fontSize: 10,
                          fontWeight: 800,
                          backgroundColor: '#0A2D78',
                          color: '#FFFFFF',
                          padding: '1px 6px',
                          borderRadius: 999,
                          marginBottom: 3,
                        }}
                      >
                        + AI OCR
                      </span>
                    )}
                    <div style={{ fontWeight: 700, fontSize: 13.5, color: '#262626' }}>{p.name}</div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: '#0D773F' }}>
                      {amt === 0 ? `${pr.symbol}0 Forever` : `${pr.symbol}${amt.toLocaleString('en-IN')}/mo`}
                    </div>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div>
                  <label htmlFor="signup-name" style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>
                    Full Name (Owner) *
                  </label>
                  <input
                    id="signup-name"
                    name="name"
                    autoComplete="name"
                    required
                    className="form-input"
                    placeholder="e.g. Aarav Sharma"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="signup-phone" style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>
                    Mobile Number
                  </label>
                  <input
                    id="signup-phone"
                    name="phone"
                    autoComplete="tel"
                    className="form-input"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="signup-email" style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>
                  Work Email *
                </label>
                <input
                  id="signup-email"
                  name="email"
                  autoComplete="email"
                  required
                  type="email"
                  className="form-input"
                  placeholder="owner@yourcompany.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div>
                  <label htmlFor="signup-password" style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>
                    Password *
                  </label>
                  <div style={{ position: 'relative' }}>
                    <input
                      id="signup-password"
                      name="password"
                      autoComplete="new-password"
                      required
                      type={showPw ? 'text' : 'password'}
                      className="form-input"
                      placeholder="Min 8 characters"
                      minLength={6}
                      style={{ paddingRight: 34 }}
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw((p) => !p)}
                      aria-label="Toggle password"
                      style={{
                        position: 'absolute',
                        right: 8,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#8C8C8C',
                      }}
                    >
                      {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="signup-confirm" style={{ display: 'block', fontSize: 12.5, fontWeight: 600, marginBottom: 4 }}>
                    Confirm Password *
                  </label>
                  <input
                    id="signup-confirm"
                    name="confirmPassword"
                    autoComplete="new-password"
                    required
                    type="password"
                    className="form-input"
                    placeholder="Re-enter password"
                    value={form.confirm}
                    onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                  />
                </div>
              </div>

              {error && <div style={{ fontSize: 12.5, color: '#FF4D4F', fontWeight: 600 }}>{error}</div>}

              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: '#595959' }}>
                <input
                  type="checkbox"
                  required
                  checked={form.agree}
                  onChange={(e) => setForm({ ...form, agree: e.target.checked })}
                />
                <span>
                  I agree to the{' '}
                  <Link to="/terms-and-conditions" style={{ color: '#1777FF' }}>
                    Terms &amp; Conditions
                  </Link>{' '}
                  and{' '}
                  <Link to="/privacy-policy" style={{ color: '#1777FF' }}>
                    Privacy Policy
                  </Link>
                </span>
              </label>

              <button
                type="submit"
                className="auth-btn"
                style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
              >
                Create Account &amp; Continue to Onboarding <ArrowRight size={16} />
              </button>
            </form>

            <div style={{ marginTop: 16, textAlign: 'center', fontSize: 13 }}>
              Already have an account?{' '}
              <Link to="/signin" style={{ color: '#1777FF', fontWeight: 600 }}>
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="auth-page auth-bg-surface">
      <div className="auth-card" style={{ borderRadius: 16 }}>
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <img
            src="/assets/Afbex_accounts.png"
            alt="AFBEX Accounts Logo"
            style={{ height: 40, width: 'auto', objectFit: 'contain', margin: '0 auto 12px' }}
          />
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#262626', margin: '0 0 4px' }}>Forgot Password</h1>
          <p style={{ margin: 0, fontSize: 13.5, color: '#8C8C8C' }}>Enter your email address to receive a reset link</p>
        </div>

        {sent ? (
          <div style={{ background: '#E8FFCC', borderRadius: 8, padding: 14, fontSize: 13.5, color: '#0D773F', marginBottom: 14 }}>
            Reset link dispatched to <strong>{email}</strong>.
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
            <div>
              <label htmlFor="reset-email" style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 5 }}>
                Email Address
              </label>
              <input
                id="reset-email"
                name="email"
                autoComplete="email"
                required
                type="email"
                className="form-input"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <button type="submit" className="auth-btn">
              Send Reset Link
            </button>
          </form>
        )}

        <div style={{ marginTop: 18, textAlign: 'center' }}>
          <Link to="/signin" style={{ color: '#FF4D4F', fontWeight: 600, fontSize: 13.5 }}>
            Back To Login
          </Link>
        </div>
      </div>
    </div>
  );
}
