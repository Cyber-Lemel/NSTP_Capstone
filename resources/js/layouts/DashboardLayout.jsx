import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Bell, LogOut, Menu, X } from 'lucide-react';
import BrandLogo from '../components/ui/BrandLogo';
import ToastBanner from '../components/ui/ToastBanner';
import { ROLE_CONFIG } from '../config/navigation';
import {
  FACULTY_ASSIGNED_STUDENTS,
  SAMPLE_DOCUMENT_REQUESTS,
  STUDENT_CURRENT_PROFILE,
} from '../data/mockData';

const ROUTE_TITLES = {
  '/admin': { title: 'Dashboard Overview', showDate: true },
  '/admin/student-information': { title: 'Student Information' },
  '/admin/student-records': { title: 'Student Records / Excel Import' },
  '/admin/document-requests': { title: 'Document Requests' },
  '/admin/request-logs': { title: 'Request Logs' },
  '/admin/activity-logs': { title: 'Activity Logs' },
  '/faculty': { title: 'Dashboard Overview', showDate: true },
  '/faculty/assigned-students': { title: 'Assigned Students' },
  '/student': { title: 'Dashboard Overview', showDate: true },
  '/student/document-requests': { title: 'Document Requests' },
  '/student/certificate-generator': { title: 'Certificate Generator' },
};

function SidebarContent({ roleConfig, badges, onNavigate, onLogout, showClose, onClose }) {
  const isStudent = roleConfig.key === 'student';

  return (
    <div className="sidebar-surface flex h-full flex-col bg-[#04301c] px-3.5 pt-6 pb-4 text-white">
      <div className="flex items-center justify-between gap-2 px-2 pb-5">
        <BrandLogo variant="sidebar" />
        {showClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="grid size-10 shrink-0 place-items-center rounded-lg border border-white/15 bg-white/5 text-white hover:bg-white/15"
          >
            <X size={19} aria-hidden="true" />
          </button>
        )}
      </div>

      {isStudent && (
        <div className="mx-1 mb-4 flex items-center gap-3 rounded-xl border border-[#ffd75e]/20 bg-black/15 p-3">
          <div
            className="clsu-brand-emblem grid size-10 shrink-0 place-items-center rounded-[10px] text-xs font-extrabold text-[#04301c]"
            aria-hidden="true"
          >
            {roleConfig.user.initials}
          </div>
          <div className="min-w-0">
            <strong className="block truncate text-sm font-bold text-white">
              {roleConfig.user.name}
            </strong>
            <span className="mt-0.5 block truncate text-xs text-white/65">
              {roleConfig.user.meta}
            </span>
          </div>
        </div>
      )}

      <div className="px-3 pt-1 pb-2 text-[10px] font-bold tracking-[0.13em] text-white/55 uppercase">
        {roleConfig.sectionLabel}
      </div>

      <nav aria-label={`${roleConfig.portalLabel} primary`} className="flex flex-col gap-1">
        {roleConfig.navItems.map((item) => {
          const Icon = item.icon;
          const badgeCount = item.badgeKey ? badges[item.badgeKey] : 0;

          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={Boolean(item.end)}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex min-h-11 items-center gap-3 rounded-[9px] px-3 text-[13.5px] font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#ffd75e] font-bold text-[#04301c]'
                    : 'text-white/75 hover:bg-[#ffd75e]/12 hover:text-white'
                }`
              }
            >
              <Icon size={18} aria-hidden="true" className="shrink-0" />
              <span className="min-w-0 flex-1 truncate">{item.label}</span>
              {badgeCount > 0 && (
                <span className="grid min-w-5.5 h-5.5 place-items-center rounded-[7px] bg-[#f2b705] px-1.5 text-[11px] font-extrabold text-[#04301c] tabular-nums">
                  {badgeCount}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="flex-1" />

      <div className="mt-4 border-t border-white/14 pt-4">
        <div className="mb-3 flex items-center gap-3 px-2">
          <div
            className="clsu-brand-emblem grid size-9 shrink-0 place-items-center rounded-[10px] text-xs font-extrabold text-[#04301c]"
            aria-hidden="true"
          >
            {roleConfig.user.initials}
          </div>
          <div className="min-w-0">
            <strong className="block truncate text-[13px] font-bold text-white">
              {roleConfig.user.name}
            </strong>
            <span className="block truncate text-[11px] text-white/60">
              {roleConfig.user.roleTitle}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="flex min-h-11 w-full items-center gap-3 rounded-[9px] border border-white/15 bg-white/5 px-3 text-[13.5px] font-semibold text-white/85 transition-colors hover:border-[#ffd75e]/45 hover:bg-[#ffd75e]/15 hover:text-[#ffd75e]"
        >
          <LogOut size={18} aria-hidden="true" className="shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}

export default function DashboardLayout({ role }) {
  const roleConfig = ROLE_CONFIG[role];
  const location = useLocation();
  const navigate = useNavigate();
  const drawerRef = useRef(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef(null);

  const routeMeta = ROUTE_TITLES[location.pathname] || {
    title: roleConfig.portalLabel,
  };

  const todayFormatted = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  const badges = {
    pendingRequests: SAMPLE_DOCUMENT_REQUESTS.filter((r) => r.status === 'Processing').length,
    awaitingAcceptance: FACULTY_ASSIGNED_STUDENTS.filter(
      (s) => s.acceptanceStatus === 'Awaiting Acceptance',
    ).length,
    studentRequests: SAMPLE_DOCUMENT_REQUESTS.filter(
      (r) => r.studentId === STUDENT_CURRENT_PROFILE.id,
    ).length,
  };

  useEffect(() => {
    document.title = `${routeMeta.title} | CLSU NSTP ${roleConfig.portalLabel}`;
  }, [routeMeta.title, roleConfig.portalLabel]);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;

    if (drawerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!drawerOpen && dialog.open) {
      dialog.close();
    }
  }, [drawerOpen]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast('');
    }, 3200);
  };

  const handleLogout = () => {
    setDrawerOpen(false);
    navigate('/login');
  };

  const handleDrawerBackdropClick = (event) => {
    if (event.target === drawerRef.current) {
      setDrawerOpen(false);
    }
  };

  return (
    <div className="min-h-dvh bg-[#f7f8f6] text-[#1c2b23] lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      {/* Persistent Desktop Sidebar */}
      <aside
        aria-label={`${roleConfig.portalLabel} sidebar`}
        className="hidden border-r border-white/10 lg:sticky lg:top-0 lg:block lg:h-dvh lg:overflow-y-auto"
      >
        <SidebarContent
          roleConfig={roleConfig}
          badges={badges}
          onNavigate={() => {}}
          onLogout={handleLogout}
          showClose={false}
        />
      </aside>

      {/* Mobile & Tablet Top-Layer Navigation Drawer */}
      <dialog
        ref={drawerRef}
        id="mobile-navigation-drawer"
        aria-label={`${roleConfig.portalLabel} navigation`}
        className="nav-drawer-dialog lg:hidden"
        onClick={handleDrawerBackdropClick}
        onCancel={(event) => {
          event.preventDefault();
          setDrawerOpen(false);
        }}
      >
        <div className="nav-drawer-sheet h-dvh w-[min(17.5rem,85dvw)] overflow-y-auto shadow-2xl">
          <SidebarContent
            roleConfig={roleConfig}
            badges={badges}
            onNavigate={() => setDrawerOpen(false)}
            onLogout={handleLogout}
            showClose={true}
            onClose={() => setDrawerOpen(false)}
          />
        </div>
      </dialog>

      {/* Main Column */}
      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-20 flex min-h-[76px] items-center justify-between gap-3 border-b border-[#e3e9e5] bg-white/95 px-4 py-3 backdrop-blur-xs sm:px-6 lg:min-h-[84px] lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-navigation-drawer"
              className="grid size-11 shrink-0 place-items-center rounded-[10px] border border-[#e3e9e5] bg-white text-[#1c2b23] hover:border-[#0a6b3c]/40 hover:text-[#04301c] lg:hidden"
            >
              <Menu size={20} aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-[11px] font-bold tracking-[0.07em] text-[#5b6b62] uppercase">
                {routeMeta.showDate ? todayFormatted : roleConfig.portalLabel}
              </p>
              <h1 className="mt-0.5 truncate font-display text-xl font-extrabold tracking-[-0.025em] text-[#1c2b23] sm:text-[23px]">
                {routeMeta.title}
              </h1>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              aria-label="Notifications"
              onClick={() => showToast('All portal notifications are up to date (preview).')}
              className="relative grid size-11 place-items-center rounded-[10px] border border-[#e3e9e5] bg-white text-[#5b6b62] transition-colors hover:border-[#0a6b3c]/40 hover:text-[#04301c]"
            >
              <Bell size={18} aria-hidden="true" />
              <span
                className="absolute top-2.5 right-2.5 size-2 rounded-full border border-white bg-[#dc2626]"
                aria-hidden="true"
              />
            </button>

            <div className="hidden items-center gap-2.5 rounded-[11px] border border-[#e3e9e5] bg-[#f7f8f6] py-1.5 pr-3 pl-2 sm:flex">
              <span
                className="grid size-8 place-items-center rounded-lg bg-[#04301c] text-xs font-bold text-[#ffd75e]"
                aria-hidden="true"
              >
                {roleConfig.user.initials}
              </span>
              <div className="leading-tight">
                <strong className="block text-xs font-bold text-[#1c2b23]">
                  {roleConfig.user.name}
                </strong>
                <span className="block text-[11px] text-[#5b6b62]">
                  {roleConfig.portalLabel}
                </span>
              </div>
            </div>
          </div>
        </header>

        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 focus:outline-none sm:px-6 lg:px-8 lg:py-7"
        >
          <Outlet context={{ showToast }} />
        </main>
      </div>

      <ToastBanner message={toast} onDismiss={() => setToast('')} />
    </div>
  );
}
