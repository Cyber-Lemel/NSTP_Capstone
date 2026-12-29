import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Eye,
  EyeOff,
  GraduationCap,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import BrandLogo from '../components/ui/BrandLogo';
import Button from '../components/ui/Button';

const PORTAL_ROLES = [
  {
    id: 'admin',
    label: 'Administrator',
    hint: 'Records, imports & logs',
    route: '/admin',
    icon: ShieldCheck,
    sampleEmail: 'admin.nstp@clsu2.edu.ph',
  },
  {
    id: 'faculty',
    label: 'Faculty',
    hint: 'Assigned student roster',
    route: '/faculty',
    icon: BookOpen,
    sampleEmail: 'elena.cruz@clsu2.edu.ph',
  },
  {
    id: 'student',
    label: 'Student',
    hint: 'Requests & certificates',
    route: '/student',
    icon: UserRound,
    sampleEmail: 'alex.villanueva@clsu2.edu.ph',
  },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState('admin');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState({ identifier: false, password: false });
  const [errors, setErrors] = useState({ identifier: '', password: '' });

  const identifierRef = useRef(null);
  const passwordRef = useRef(null);

  useEffect(() => {
    document.title = 'Sign In | CLSU NSTP Information & Document Management System';
  }, []);

  const validateField = (field, value) => {
    const trimmed = value.trim();
    if (field === 'identifier') {
      if (!trimmed) return 'Please enter your CLSU email or username.';
      return '';
    }
    if (field === 'password') {
      if (!value) return 'Please enter your password.';
      if (value.length < 4) return 'Password must be at least 4 characters.';
      return '';
    }
    return '';
  };

  const handleBlur = (field, value) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
  };

  const handleIdentifierChange = (event) => {
    const value = event.target.value;
    setIdentifier(value);
    if (errors.identifier) {
      setErrors((prev) => ({ ...prev, identifier: validateField('identifier', value) }));
    }
  };

  const handlePasswordChange = (event) => {
    const value = event.target.value;
    setPassword(value);
    if (errors.password) {
      setErrors((prev) => ({ ...prev, password: validateField('password', value) }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const identifierError = validateField('identifier', identifier);
    const passwordError = validateField('password', password);

    setTouched({ identifier: true, password: true });
    setErrors({ identifier: identifierError, password: passwordError });

    if (identifierError) {
      identifierRef.current?.focus();
      return;
    }
    if (passwordError) {
      passwordRef.current?.focus();
      return;
    }

    const selected = PORTAL_ROLES.find((item) => item.id === role) || PORTAL_ROLES[0];
    navigate(selected.route);
  };

  const selectedRole = PORTAL_ROLES.find((item) => item.id === role) || PORTAL_ROLES[0];

  return (
    <div className="grid min-h-dvh bg-[#f7f8f6] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)]">
      {/* Left Institutional Panel */}
      <aside className="clsu-hero-gradient relative hidden flex-col justify-between overflow-hidden p-10 text-white lg:flex xl:p-14">
        <div
          className="pointer-events-none absolute -right-24 -bottom-24 size-96 rounded-full border border-white/12"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full border border-[#ffd75e]/15"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <BrandLogo variant="sidebar" />
        </div>

        <div className="relative z-10 my-auto max-w-lg py-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#ffd75e]/30 bg-white/10 px-3.5 py-1.5 text-xs font-bold tracking-[0.06em] text-[#ffd75e] uppercase">
            <GraduationCap size={15} aria-hidden="true" />
            Central Luzon State University
          </div>

          <h2 className="font-display text-3xl leading-tight font-extrabold tracking-[-0.03em] text-white xl:text-[38px]">
            NSTP Information &amp; Document Management System
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-white/80 xl:text-base">
            Centralized records management, document request tracking, and certificate generation
            for CWTS, ROTC, and LTS students, faculty coordinators, and NSTP administrators.
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-3">
            {[
              { label: 'Components', value: 'CWTS · ROTC · LTS' },
              { label: 'User Portals', value: 'Admin · Faculty · Student' },
              { label: 'Location', value: 'Science City of Muñoz' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/15 bg-black/15 p-3.5 backdrop-blur-xs"
              >
                <dt className="text-[11px] font-semibold tracking-wider text-[#ffd75e] uppercase">
                  {item.label}
                </dt>
                <dd className="mt-1 text-xs font-semibold text-white">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <footer className="relative z-10 flex items-center justify-between border-t border-white/15 pt-5 text-xs text-white/65">
          <span>National Service Training Program (R.A. 9163)</span>
          <span>CLSU · Nueva Ecija</span>
        </footer>
      </aside>

      {/* Right Login Card Column */}
      <main className="flex flex-col items-center justify-center px-4 py-8 sm:px-8 lg:px-12">
        <div className="w-full max-w-[440px]">
          {/* Mobile / Tablet Institutional Header */}
          <div className="mb-6 flex flex-col items-center text-center lg:hidden">
            <BrandLogo variant="light" />
            <p className="mt-2 text-xs font-medium text-[#5b6b62]">
              Central Luzon State University · National Service Training Program
            </p>
          </div>

          <section className="rounded-2xl border border-[#e3e9e5] bg-white p-6 shadow-[0_14px_40px_rgba(4,48,28,0.06)] sm:p-8">
            <div className="mb-6">
              <span className="inline-block rounded-full bg-[#eaf4ee] px-3 py-1 text-[11px] font-bold tracking-[0.06em] text-[#064a2b] uppercase">
                University Portal Access
              </span>
              <h1 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.025em] text-[#1c2b23]">
                Sign in to CLSU NSTP
              </h1>
              <p className="mt-1.5 text-sm text-[#5b6b62]">
                Enter your university credentials to access your dashboard.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Role Selection (Frontend Preview Routing) */}
              <fieldset>
                <legend className="mb-2 block text-xs font-bold tracking-[0.04em] text-[#3a4a42] uppercase">
                  Portal Role (UI Preview)
                </legend>
                <div className="grid grid-cols-3 gap-2">
                  {PORTAL_ROLES.map((item) => {
                    const Icon = item.icon;
                    const checked = role === item.id;
                    return (
                      <label
                        key={item.id}
                        className={`flex min-h-14 cursor-pointer flex-col items-center justify-center rounded-xl border px-2 py-2.5 text-center transition-colors ${
                          checked
                            ? 'border-[#064a2b] bg-[#eaf4ee] text-[#04301c] shadow-xs'
                            : 'border-[#e3e9e5] bg-white text-[#5b6b62] hover:border-[#b7cdc0]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="portalRole"
                          value={item.id}
                          checked={checked}
                          onChange={() => setRole(item.id)}
                          className="visually-hidden"
                        />
                        <Icon size={17} aria-hidden="true" />
                        <span className="mt-1 text-xs font-bold">{item.label}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Email / Username */}
              <div>
                <label
                  htmlFor="login-identifier"
                  className="mb-1.5 block text-sm font-semibold text-[#1c2b23]"
                >
                  Email or Username <span aria-hidden="true" className="text-[#b91c1c]">*</span>
                </label>
                <input
                  ref={identifierRef}
                  id="login-identifier"
                  name="identifier"
                  type="text"
                  autoComplete="username"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  required
                  value={identifier}
                  onChange={handleIdentifierChange}
                  onBlur={(event) => handleBlur('identifier', event.target.value)}
                  aria-invalid={touched.identifier && Boolean(errors.identifier)}
                  aria-describedby={errors.identifier ? 'identifier-error' : 'identifier-hint'}
                  placeholder={selectedRole.sampleEmail}
                  className={`min-h-12 w-full rounded-[10px] border bg-white px-3.5 text-base text-[#1c2b23] placeholder:text-[#86968d] sm:text-sm ${
                    touched.identifier && errors.identifier
                      ? 'border-[#b91c1c] bg-[#fffafa]'
                      : 'border-[#c8d4cd] hover:border-[#8da99a]'
                  }`}
                />
                {touched.identifier && errors.identifier ? (
                  <p id="identifier-error" role="alert" className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                    {errors.identifier}
                  </p>
                ) : (
                  <p id="identifier-hint" className="mt-1.5 text-xs text-[#5b6b62]">
                    Use your CLSU email address or Student/Employee ID.
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="login-password"
                  className="mb-1.5 block text-sm font-semibold text-[#1c2b23]"
                >
                  Password <span aria-hidden="true" className="text-[#b91c1c]">*</span>
                </label>
                <div className="relative">
                  <input
                    ref={passwordRef}
                    id="login-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    enterKeyHint="done"
                    required
                    value={password}
                    onChange={handlePasswordChange}
                    onBlur={(event) => handleBlur('password', event.target.value)}
                    aria-invalid={touched.password && Boolean(errors.password)}
                    aria-describedby={errors.password ? 'password-error' : undefined}
                    placeholder="Enter your password"
                    className={`min-h-12 w-full rounded-[10px] border bg-white pr-12 pl-3.5 text-base text-[#1c2b23] placeholder:text-[#86968d] sm:text-sm ${
                      touched.password && errors.password
                        ? 'border-[#b91c1c] bg-[#fffafa]'
                        : 'border-[#c8d4cd] hover:border-[#8da99a]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-pressed={showPassword}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute top-1/2 right-1.5 grid size-9 -translate-y-1/2 place-items-center rounded-lg text-[#5b6b62] hover:bg-[#eaf4ee] hover:text-[#04301c]"
                  >
                    {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                  </button>
                </div>
                {touched.password && errors.password && (
                  <p id="password-error" role="alert" className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                    {errors.password}
                  </p>
                )}
              </div>

              <Button type="submit" size="lg" className="w-full">
                Sign In to {selectedRole.label} Portal
                <ArrowRight size={17} aria-hidden="true" />
              </Button>
            </form>

            {/* Quick Frontend Navigation Preview Links */}
            <div className="mt-6 border-t border-[#e3e9e5] pt-5">
              <p className="text-center text-xs font-semibold text-[#5b6b62]">
                Quick Dashboard Preview (No backend auth yet)
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {PORTAL_ROLES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.route)}
                    className="min-h-10 rounded-lg border border-[#e3e9e5] bg-[#f7f8f6] px-2 text-xs font-bold text-[#064a2b] transition-colors hover:border-[#0a6b3c]/40 hover:bg-[#eaf4ee]"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <p className="mt-5 text-center text-xs text-[#5b6b62]">
            CLSU National Service Training Program Office · Science City of Muñoz, Nueva Ecija
          </p>
        </div>
      </main>
    </div>
  );
}
