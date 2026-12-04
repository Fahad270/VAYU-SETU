// VAYUSETU - Shared page-level presentation components.

import { AlertCircle, ArrowDownRight, ArrowUpRight, Camera, CheckCircle2, Clock, Factory, Flame, Info, Loader2, Minus, ShieldAlert, Trash2, Truck, Wind } from 'lucide-react';
import { Badge } from '../ui/UIComponents';
import { cn } from '../../utils/helpers';

const TONES = {
  primary: { icon: 'bg-primary-100 text-primary-700', value: 'text-slate-900', accent: 'border-l-primary-500' },
  teal: { icon: 'bg-teal-100 text-teal-700', value: 'text-slate-900', accent: 'border-l-teal-500' },
  sky: { icon: 'bg-sky-100 text-sky-700', value: 'text-slate-900', accent: 'border-l-sky-500' },
  danger: { icon: 'bg-red-100 text-red-700', value: 'text-red-700', accent: 'border-l-red-500' },
  warning: { icon: 'bg-amber-100 text-amber-700', value: 'text-amber-800', accent: 'border-l-amber-500' },
  success: { icon: 'bg-green-100 text-green-700', value: 'text-green-700', accent: 'border-l-green-500' },
  neutral: { icon: 'bg-slate-100 text-slate-600', value: 'text-slate-900', accent: 'border-l-slate-300' },
};

export function PageIntro({ eyebrow, title, description, actions, children, className }) {
  return (
    <div className={cn('flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:p-6 lg:flex-row lg:items-start lg:justify-between', className)}>
      <div className="min-w-0">
        {eyebrow && <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-700">{eyebrow}</p>}
        <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">{title}</h2>
        <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-500">{description}</p>
        {children && <div className="mt-3">{children}</div>}
      </div>
      {actions && <div className="flex flex-shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function StatCard({ label, value, unit, icon: Icon, tone = 'primary', hint, trend, trendLabel, className }) {
  const palette = TONES[tone] || TONES.primary;
  return (
    <div className={cn('relative overflow-hidden rounded-xl border border-slate-200 border-l-4 bg-white p-4 shadow-card', palette.accent, className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500">{label}</p>
          <div className="mt-1 flex flex-wrap items-baseline gap-1.5">
            <span className={cn('text-2xl font-bold tracking-tight sm:text-3xl', palette.value)}>{value}</span>
            {unit && <span className="text-xs font-medium text-slate-500">{unit}</span>}
            {trend && (
              <span className={cn('inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-medium', trend === 'up' ? 'bg-red-50 text-red-700' : trend === 'down' ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-600')}>
                {trend === 'up' ? <ArrowUpRight className="h-3 w-3" /> : trend === 'down' ? <ArrowDownRight className="h-3 w-3" /> : <Minus className="h-3 w-3" />}
                {trendLabel}
              </span>
            )}
          </div>
          {hint && <p className="mt-1 text-[11px] leading-4 text-slate-500">{hint}</p>}
        </div>
        {Icon && (
          <span className={cn('flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl', palette.icon)}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
        )}
      </div>
    </div>
  );
}

export function SectionTitle({ title, description, action, className }) {
  return (
    <div className={cn('flex flex-wrap items-start justify-between gap-3', className)}>
      <div>
        <h3 className="text-base font-semibold text-slate-900">{title}</h3>
        {description && <p className="mt-0.5 text-xs leading-5 text-slate-500">{description}</p>}
      </div>
      {action}
    </div>
  );
}

const STATUS_MAP = {
  pending: { label: 'Pending', variant: 'warning', icon: Clock },
  assigned: { label: 'Assigned', variant: 'info', icon: Clock },
  accepted: { label: 'Accepted', variant: 'primary', icon: CheckCircle2 },
  'in-progress': { label: 'In progress', variant: 'info', icon: Loader2 },
  completed: { label: 'Completed', variant: 'success', icon: CheckCircle2 },
  overdue: { label: 'Overdue', variant: 'danger', icon: AlertCircle },
  rejected: { label: 'Rejected', variant: 'danger', icon: AlertCircle },
  verified: { label: 'Verified', variant: 'success', icon: CheckCircle2 },
  flagged: { label: 'Flagged', variant: 'warning', icon: ShieldAlert },
  active: { label: 'Active', variant: 'danger', icon: AlertCircle },
  expired: { label: 'Expired', variant: 'default', icon: Clock },
  resolved: { label: 'Resolved', variant: 'success', icon: CheckCircle2 },
  online: { label: 'Online', variant: 'success', icon: CheckCircle2 },
  warning: { label: 'Warning', variant: 'warning', icon: AlertCircle },
  offline: { label: 'Offline', variant: 'danger', icon: AlertCircle },
  good: { label: 'Good', variant: 'success', icon: CheckCircle2 },
  degraded: { label: 'Degraded', variant: 'warning', icon: AlertCircle },
  'due-soon': { label: 'Due soon', variant: 'warning', icon: Clock },
  current: { label: 'Current', variant: 'success', icon: CheckCircle2 },
  'no-data': { label: 'No data', variant: 'default', icon: AlertCircle },
};

export function StatusBadge({ status, className }) {
  const meta = STATUS_MAP[status] || { label: String(status || 'Unknown'), variant: 'default', icon: null };
  const Icon = meta.icon;
  return (
    <Badge variant={meta.variant} className={cn('gap-1 capitalize', className)}>
      {Icon && <Icon className="h-3 w-3" aria-hidden="true" />}
      {meta.label}
    </Badge>
  );
}

export function ProgressBar({ value, tone = 'primary', className, showLabel = false }) {
  const tones = {
    primary: 'bg-primary-600', teal: 'bg-teal-600', sky: 'bg-sky-600',
    danger: 'bg-red-500', warning: 'bg-amber-500', success: 'bg-green-500',
  };
  return (
    <div className={className}>
      {showLabel && (
        <div className="mb-1 flex items-center justify-between text-[11px]">
          <span className="text-slate-500">Progress</span>
          <span className="font-semibold text-slate-700">{Math.round(value)}%</span>
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
        <div className={cn('h-full rounded-full transition-all duration-500', tones[tone] || tones.primary)} style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }} />
      </div>
    </div>
  );
}

export function DemoNote({ children, className }) {
  return (
    <div className={cn('rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-900', className)}>
      <span className="font-semibold">Prototype / demo data.</span> {children || 'Values are synthetic and do not represent live monitoring.'}
    </div>
  );
}

export function ConfidenceMeter({ value, className }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-200">
        <div className={cn('h-full rounded-full', value >= 80 ? 'bg-green-500' : value >= 65 ? 'bg-amber-500' : 'bg-slate-400')} style={{ width: `${value}%` }} />
      </div>
      <span className="text-[11px] font-medium text-slate-600">{value}% confidence</span>
    </div>
  );
}

export function CategoryPill({ category, className }) {
  const styles = {
    critical: 'border-red-200 bg-red-50 text-red-700',
    high: 'border-orange-200 bg-orange-50 text-orange-700',
    medium: 'border-amber-200 bg-amber-50 text-amber-700',
    low: 'border-green-200 bg-green-50 text-green-700',
    moderate: 'border-amber-200 bg-amber-50 text-amber-700',
    info: 'border-sky-200 bg-sky-50 text-sky-700',
  };
  return (
    <span className={cn('inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium capitalize', styles[category] || styles.info, className)}>
      {category}
    </span>
  );
}

const THUMB_ICONS = {
  smoke: Flame, stack: Factory, dust: Wind, night: Flame, park: Trash2,
  trucks: Truck, fire: Flame, road: Truck,
};

export function ReportThumb({ seed = 'smoke', className, label = 'Demo image preview' }) {
  const Icon = THUMB_ICONS[seed] || Camera;
  const gradients = {
    smoke: 'from-slate-700 via-slate-500 to-amber-200',
    stack: 'from-slate-800 via-slate-600 to-orange-300',
    dust: 'from-stone-500 via-amber-200 to-stone-300',
    night: 'from-slate-900 via-indigo-900 to-amber-400',
    park: 'from-green-800 via-green-500 to-lime-200',
    trucks: 'from-slate-700 via-sky-700 to-slate-300',
    fire: 'from-red-900 via-orange-600 to-amber-300',
    road: 'from-stone-600 via-stone-400 to-amber-100',
  };
  return (
    <div className={cn('relative overflow-hidden rounded-xl bg-gradient-to-br', gradients[seed] || gradients.smoke, className)} role="img" aria-label={label}>
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, white 0, transparent 28%), radial-gradient(circle at 80% 70%, white 0, transparent 24%)' }} />
      <Icon className="absolute bottom-3 left-3 h-8 w-8 text-white/80" aria-hidden="true" />
      <span className="absolute right-2 top-2 rounded bg-black/30 px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wider text-white/90">demo image</span>
    </div>
  );
}

export function InlineMetric({ label, value, tone = 'default', className }) {
  const tones = {
    default: 'text-slate-900',
    danger: 'text-red-700',
    warning: 'text-amber-700',
    success: 'text-green-700',
    info: 'text-sky-700',
  };
  return (
    <div className={cn('rounded-lg bg-slate-50 px-3 py-2', className)}>
      <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500">{label}</p>
      <p className={cn('mt-0.5 text-sm font-semibold', tones[tone])}>{value}</p>
    </div>
  );
}

export function Panel({ children, className, as: Tag = 'section', ...props }) {
  return (
    <Tag className={cn('rounded-xl border border-slate-200 bg-white p-4 shadow-card sm:p-5', className)} {...props}>
      {children}
    </Tag>
  );
}

export function InfoRow({ label, value, icon: Icon, className, valueClassName }) {
  return (
    <div className={cn('flex items-center justify-between gap-3 py-2 text-sm', className)}>
      <span className="flex min-w-0 items-center gap-2 text-slate-500">
        {Icon && <Icon className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />}
        <span className="truncate">{label}</span>
      </span>
      <span className={cn('flex-shrink-0 font-medium text-slate-900', valueClassName)}>{value}</span>
    </div>
  );
}

export function FilterPills({ options, value, onChange, className, ariaLabel = 'Filter' }) {
  return (
    <div className={cn('flex flex-wrap items-center gap-1.5', className)} role="group" aria-label={ariaLabel}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={cn(
              'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
              active
                ? 'border-primary-600 bg-primary-600 text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-600 hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700'
            )}
            aria-pressed={active}
          >
            {option.label}
            {option.count !== undefined && (
              <span className={cn('ml-1.5 rounded-full px-1.5 text-[10px]', active ? 'bg-white/20' : 'bg-slate-100 text-slate-500')}>
                {option.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function SourceNote({ children, className }) {
  return (
    <p className={cn('flex items-start gap-1.5 text-[11px] leading-5 text-slate-500', className)}>
      <Info className="mt-0.5 h-3 w-3 flex-shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function EmptyPanel({ icon: Icon = AlertCircle, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/60 px-6 py-12 text-center">
      <Icon className="h-10 w-10 text-slate-300" aria-hidden="true" />
      <h4 className="mt-3 text-sm font-semibold text-slate-800">{title}</h4>
      {description && <p className="mt-1 max-w-sm text-xs leading-5 text-slate-500">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
