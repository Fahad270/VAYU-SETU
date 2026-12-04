// VAYUSETU - Demo Label Component
// Every screen carries an explicit, readable data-boundary label.

import { Info } from 'lucide-react';
import { DEMO_LAST_UPDATED_LABEL } from '../../data/mockData';
import { cn } from '../../utils/helpers';

export function DemoLabel({ className = '', position = 'top-right', short = false }) {
  const positionClasses = {
    'top-right': 'absolute top-4 right-4',
    'top-left': 'absolute top-4 left-4',
    'bottom-right': 'absolute bottom-4 right-4',
    'bottom-left': 'absolute bottom-4 left-4',
    inline: 'inline-flex',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-900',
        positionClasses[position],
        className
      )}
      aria-label="Prototype demo data indicator"
    >
      <Info className="h-3 w-3 flex-shrink-0" aria-hidden="true" />
      {short ? 'PROTOTYPE / DEMO DATA' : 'PROTOTYPE / DEMO DATA — NOT LIVE MONITORING'}
    </span>
  );
}

export function PageDemoBanner() {
  return (
    <div className="rounded-xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 px-4 py-3" role="status">
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2 text-sm text-amber-900">
          <Info className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
          <span>
            <strong className="font-semibold">PROTOTYPE / DEMO DATA — NOT LIVE MONITORING.</strong>{' '}
            <span className="text-amber-800">All station readings, forecasts, reports and actions on this page are synthetic.</span>
          </span>
        </div>
        <span className="flex-shrink-0 text-[11px] text-amber-700">Demo snapshot: {DEMO_LAST_UPDATED_LABEL}</span>
      </div>
    </div>
  );
}
