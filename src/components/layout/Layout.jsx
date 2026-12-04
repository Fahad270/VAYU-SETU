// VAYUSETU - Layout Components
// Header, sidebar, portal switching and demo account menus.

import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell, Building2, ChevronDown, LogOut, Menu, Settings, User, Users, X, ArrowRightLeft, CheckCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CITIZEN_NAV_ITEMS, GOVERNMENT_NAV_ITEMS, PORTALS } from '../../config/navigation';
import { cn } from '../../utils/helpers';
import { DemoLabel } from '../common/DemoLabel';
import { Modal } from '../ui/UIComponents';

function useClickOutside(onClose) {
  const ref = useRef(null);
  useEffect(() => {
    function handle(event) {
      if (ref.current && !ref.current.contains(event.target)) onClose();
    }
    function onEscape(event) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('mousedown', handle);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', handle);
      document.removeEventListener('keydown', onEscape);
    };
  }, [onClose]);
  return ref;
}

function formatTimeAgo(dateString) {
  const date = new Date(dateString);
  const diffMins = Math.floor((Date.now() - date.getTime()) / 60000);
  if (Number.isNaN(diffMins)) return 'Demo snapshot';
  if (diffMins < -1) return 'Demo snapshot';
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
}

export function PortalSwitcher({ compact = false }) {
  const { portal } = useApp();
  const navigate = useNavigate();
  const nextPortal = portal === 'government' ? 'citizen' : 'government';
  const next = PORTALS[nextPortal];

  return (
    <button
      type="button"
      onClick={() => navigate(next.home)}
      className={cn(
        'group flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-semibold text-navy-700 transition-colors hover:border-primary-200 hover:bg-primary-50 hover:text-primary-800',
        compact && 'w-full justify-center'
      )}
      aria-label={`Switch to ${next.label}`}
      title={`Switch to ${next.label}`}
    >
      {portal === 'government' ? <Building2 className="h-4 w-4 text-primary-700" /> : <Users className="h-4 w-4 text-teal-700" />}
      {!compact && <span className="hidden sm:inline">{portal === 'government' ? 'Government' : 'Citizen'} Portal</span>}
      <ArrowRightLeft className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:rotate-180" aria-hidden="true" />
    </button>
  );
}

function NotificationMenu() {
  const { notifications, markAllNotificationsRead, removeNotification } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useClickOutside(() => setOpen(false));
  const toneClass = {
    danger: 'bg-red-50 text-red-700',
    warning: 'bg-amber-50 text-amber-700',
    info: 'bg-sky-50 text-sky-700',
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="relative rounded-lg p-2 text-navy-600 transition-colors hover:bg-slate-100"
        aria-label={`Notifications${notifications.length ? ` (${notifications.length})` : ''}`}
        aria-expanded={open}
        aria-haspopup="true"
      >
        <Bell className="h-5 w-5" />
        {notifications.length > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
            {notifications.length > 9 ? '9+' : notifications.length}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-[22rem] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
            <div>
              <h3 className="text-sm font-semibold text-navy-900">Demo notifications</h3>
              <p className="text-[10px] text-slate-400">Synthetic alerts, not live broadcasts</p>
            </div>
            {notifications.length > 0 && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-primary-700 hover:text-primary-800"
              >
                <CheckCheck className="h-3.5 w-3.5" /> Mark all read
              </button>
            )}
          </div>
          <div className="max-h-72 overflow-y-auto">
            {notifications.length === 0 ? (
              <p className="px-4 py-8 text-center text-xs text-slate-500">No unread demo notifications.</p>
            ) : notifications.map((notif) => (
              <div key={notif.id} className="flex items-start gap-2.5 border-b border-slate-100 px-4 py-3 last:border-0">
                <span className={cn('mt-1 h-2 w-2 flex-shrink-0 rounded-full', toneClass[notif.tone]?.split(' ')[0] || 'bg-slate-100')} />
                <div className="min-w-0 flex-1">
                  <p className="text-xs leading-5 text-navy-800">{notif.message}</p>
                  <p className="mt-1 text-[10px] text-slate-400">{formatTimeAgo(notif.timestamp)} · demo</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeNotification(notif.id)}
                  className="rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                  aria-label="Dismiss notification"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-100 bg-slate-50 px-4 py-2 text-[10px] text-slate-500">
            Prototype notification centre · no live alerts are sent.
          </div>
        </div>
      )}
    </div>
  );
}

function UserMenu({ settingsName, onOpenSettings, onOpenSignOut }) {
  const { portal } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useClickOutside(() => setOpen(false));
  const role = portal === 'government' ? 'Government Official' : 'Citizen User';

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex items-center gap-2 rounded-lg p-1.5 text-navy-600 transition-colors hover:bg-slate-100 sm:pr-2"
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Account menu"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100">
          <User className="h-4 w-4 text-primary-700" />
        </span>
        <span className="hidden max-w-[9rem] truncate text-sm font-medium text-navy-800 md:block">{settingsName}</span>
        <ChevronDown className="hidden h-4 w-4 text-slate-400 md:block" />
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
          <div className="border-b border-slate-100 px-4 py-3">
            <p className="text-sm font-semibold text-navy-900">{settingsName}</p>
            <p className="text-[11px] text-slate-500">{role} · demo account</p>
            <p className="mt-1 truncate text-[10px] text-slate-400">demo@vayusetu.example</p>
          </div>
          <button
            type="button"
            onClick={() => { setOpen(false); onOpenSettings(); }}
            className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-navy-700 hover:bg-slate-50"
          >
            <Settings className="h-4 w-4 text-slate-400" /> Demo settings
          </button>
          <button
            type="button"
            onClick={() => { setOpen(false); onOpenSignOut(); }}
            className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" /> Sign out (demo)
          </button>
        </div>
      )}
    </div>
  );
}

export function Header({ settingsName, onOpenSettings, onOpenSignOut }) {
  const { portal, sidebarOpen, setSidebarOpen } = useApp();
  const location = useLocation();
  const navItems = portal === 'government' ? GOVERNMENT_NAV_ITEMS : CITIZEN_NAV_ITEMS;
  const currentItem = [...navItems]
    .sort((a, b) => b.path.length - a.path.length)
    .find((item) => location.pathname.startsWith(item.path));

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="rounded-lg p-2 text-navy-600 hover:bg-slate-100 lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={sidebarOpen}
          >
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Link to={PORTALS[portal].home} className="flex flex-shrink-0 items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-teal-600 text-white shadow-sm">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M3 8h11a3 3 0 1 0-3-3" />
                <path d="M3 12h15a3 3 0 1 1-3 3" />
                <path d="M3 16h7a2.5 2.5 0 1 1-2.5 2.5" />
              </svg>
            </span>
            <span className="hidden text-lg font-bold tracking-tight text-navy-900 sm:block">VAYUSETU</span>
          </Link>

          <span className="hidden h-6 w-px bg-slate-200 sm:block" />
          <PortalSwitcher />
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="hidden lg:block"><DemoLabel /></span>
          <NotificationMenu />
          <UserMenu settingsName={settingsName} onOpenSettings={onOpenSettings} onOpenSignOut={onOpenSignOut} />
        </div>
      </div>

      <div className="border-t border-slate-100 px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-slate-400">
              <span>{portal === 'government' ? 'Government' : 'Citizen'}</span>
              <span aria-hidden="true">/</span>
              <span className="truncate text-primary-700">{currentItem?.label || 'Workspace'}</span>
            </div>
            <h1 className="truncate text-base font-semibold text-navy-900 sm:text-lg">{currentItem?.label || 'VAYUSETU'}</h1>
          </div>
          <div className="flex items-center gap-2">
            <p className="hidden text-xs text-slate-500 md:block">{currentItem?.description || 'Urban air-quality decision support'}</p>
            <span className="lg:hidden"><DemoLabel short /></span>
          </div>
        </div>
      </div>
    </header>
  );
}

export function Sidebar() {
  const { portal, sidebarOpen, setSidebarOpen } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const navItems = portal === 'government' ? GOVERNMENT_NAV_ITEMS : CITIZEN_NAV_ITEMS;
  const nextPortal = portal === 'government' ? 'citizen' : 'government';
  const next = PORTALS[nextPortal];

  return (
    <>
      <aside
        className={cn('fixed left-0 top-0 z-50 h-screen w-72 transform border-r border-slate-200 bg-white transition-transform duration-300 ease-in-out lg:translate-x-0', sidebarOpen && 'translate-x-0')}
        aria-label={`${portal === 'government' ? 'Government' : 'Citizen'} portal navigation`}
      >
        <div className="flex h-full flex-col">
          <div className="border-b border-slate-100 px-5 py-4">
            <Link to={PORTALS[portal].home} className="flex items-center gap-2.5" onClick={() => setSidebarOpen(false)}>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-teal-600 text-white shadow-sm">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M3 8h11a3 3 0 1 0-3-3" />
                  <path d="M3 12h15a3 3 0 1 1-3 3" />
                  <path d="M3 16h7a2.5 2.5 0 1 1-2.5 2.5" />
                </svg>
              </span>
              <span>
                <span className="block text-lg font-bold leading-tight tracking-tight text-navy-900">VAYUSETU</span>
                <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400">Air intelligence</span>
              </span>
            </Link>
            <div className="mt-3 flex items-center gap-2 rounded-lg bg-slate-50 px-2.5 py-1.5 text-[11px] font-medium text-slate-600">
              {portal === 'government' ? <Building2 className="h-3.5 w-3.5 text-primary-700" /> : <Users className="h-3.5 w-3.5 text-teal-700" />}
              {PORTALS[portal].label}
              <span className="ml-auto rounded bg-white px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-slate-400">Demo</span>
            </div>
          </div>

          <nav className="scrollbar-thin flex-1 space-y-0.5 overflow-y-auto px-3 py-3" aria-label="Main navigation">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path || location.pathname.startsWith(`${item.path}/`);
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.key}
                  to={item.path}
                  className={cn(
                    'group flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-medium transition-colors',
                    isActive ? 'bg-primary-50 text-primary-800' : 'text-navy-600 hover:bg-slate-50 hover:text-navy-900'
                  )}
                  onClick={() => setSidebarOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon className={cn('h-[18px] w-[18px] flex-shrink-0', isActive ? 'text-primary-600' : 'text-slate-400 group-hover:text-slate-500')} aria-hidden="true" />
                  <span className="min-w-0 flex-1 truncate">{item.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary-500" aria-hidden="true" />}
                </NavLink>
              );
            })}
          </nav>

          <div className="space-y-3 border-t border-slate-100 p-3">
            <button
              type="button"
              onClick={() => { setSidebarOpen(false); navigate(next.home); }}
              className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-left text-xs font-medium text-navy-700 transition-colors hover:border-primary-200 hover:bg-primary-50"
            >
              <span>
                <span className="block text-[10px] uppercase tracking-wider text-slate-400">Switch portal</span>
                {next.label}
              </span>
              <ArrowRightLeft className="h-4 w-4 text-slate-400" />
            </button>
            <div className="rounded-lg bg-slate-50 px-3 py-2">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Prototype build</p>
              <p className="mt-0.5 text-[11px] leading-4 text-slate-500">VAYUSETU v1.0 · demo data only</p>
            </div>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[1px] lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}

export function MainLayout() {
  const { portal, setPortal, setSidebarOpen } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [signOutOpen, setSignOutOpen] = useState(false);
  const [settingsName, setSettingsName] = useState(() => {
    try {
      return localStorage.getItem('vayusetu_demo_name') || '';
    } catch {
      return '';
    }
  });
  const [nameDraft, setNameDraft] = useState(settingsName);
  const [savedFlash, setSavedFlash] = useState(false);

  useEffect(() => {
    if (location.pathname.startsWith('/citizen')) setPortal('citizen');
    else if (location.pathname.startsWith('/government')) setPortal('government');
  }, [location.pathname, setPortal]);

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname, setSidebarOpen]);

  const displayName = settingsName || (portal === 'government' ? 'Demo Officer' : 'Demo Citizen');

  function saveName() {
    const value = nameDraft.trim() || (portal === 'government' ? 'Demo Officer' : 'Demo Citizen');
    setSettingsName(value);
    try {
      localStorage.setItem('vayusetu_demo_name', value);
    } catch {
      /* ignore */
    }
    setSavedFlash(true);
    window.setTimeout(() => setSavedFlash(false), 1800);
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex min-h-screen flex-col lg:pl-72">
        <Header
          settingsName={displayName}
          onOpenSettings={() => { setNameDraft(displayName); setSettingsOpen(true); }}
          onOpenSignOut={() => setSignOutOpen(true)}
        />
        <main className="flex-1 px-4 py-5 sm:px-6 lg:px-8 lg:py-6">
          <Outlet />
        </main>
        <footer className="border-t border-slate-200 bg-white px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-1 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>VAYUSETU prototype · Mumbai Metropolitan Region demo workspace</span>
            <span>PROTOTYPE / DEMO DATA — NOT LIVE MONITORING</span>
          </div>
        </footer>
      </div>

      <Modal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} title="Demo account settings">
        <div className="space-y-4">
          <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
            This is a local prototype account. No authentication, personal data collection or live notifications are implemented.
          </div>
          <div>
            <label htmlFor="demo-name" className="mb-1 block text-sm font-medium text-navy-700">Display name</label>
            <input
              id="demo-name"
              value={nameDraft}
              onChange={(event) => setNameDraft(event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="Demo name"
            />
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg bg-slate-50 px-3 py-2">
              <p className="text-slate-500">Portal</p>
              <p className="mt-0.5 font-semibold text-navy-800">{PORTALS[portal].label}</p>
            </div>
            <div className="rounded-lg bg-slate-50 px-3 py-2">
              <p className="text-slate-500">Data mode</p>
              <p className="mt-0.5 font-semibold text-amber-700">Synthetic demo</p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 pt-1">
            <span className="text-[11px] text-green-700">{savedFlash ? 'Saved locally for this demo.' : ''}</span>
            <div className="flex gap-2">
              <button type="button" onClick={() => setSettingsOpen(false)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-navy-700 hover:bg-slate-50">Close</button>
              <button type="button" onClick={saveName} className="rounded-lg bg-primary-600 px-3 py-2 text-sm font-medium text-white hover:bg-primary-700">Save name</button>
            </div>
          </div>
        </div>
      </Modal>

      <Modal isOpen={signOutOpen} onClose={() => setSignOutOpen(false)} title="Sign out of the demo?">
        <p className="text-sm leading-6 text-slate-600">
          This prototype has no authentication. Signing out only clears the demo notification list and returns you to the portal home.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" onClick={() => setSignOutOpen(false)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-navy-700 hover:bg-slate-50">Stay signed in</button>
          <button
            type="button"
            onClick={() => { setSignOutOpen(false); navigate(PORTALS[portal].home); }}
            className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            Continue (demo)
          </button>
        </div>
      </Modal>
    </div>
  );
}
