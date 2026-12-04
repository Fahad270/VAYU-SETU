// VAYUSETU - AQI Badge Component

import { AQI_CATEGORIES, getAQICategory, getAQICategoryInfo, getAQIBadgeClass } from '../../data/mockData';
import { cn } from '../../utils/helpers';

const CATEGORY_BY_KEY = Object.fromEntries(AQI_CATEGORIES.map((category) => [category.key, category]));

export function AQIBadge({ aqi, category, size = 'md', showLabel = true, showValue = true, className }) {
  const key = category || getAQICategory(aqi).key;
  const meta = CATEGORY_BY_KEY[key] || getAQICategoryInfo(aqi);
  const label = meta?.label || getAQICategoryInfo(aqi).label;
  const badgeClass = getAQIBadgeClass(key);

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[11px]',
    md: 'px-2.5 py-0.5 text-xs',
    lg: 'px-3 py-1 text-sm',
  };

  const value = aqi !== null && aqi !== undefined ? aqi : null;

  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full font-medium', badgeClass, sizeClasses[size], className)}>
      {showLabel && <span>{label}</span>}
      {showValue && value !== null && value !== undefined && (
        <span className="font-mono font-semibold">{value}</span>
      )}
    </span>
  );
}

export function AQICategoryLegend({ compact = false, className }) {
  return (
    <div className={cn('flex flex-wrap items-center gap-x-3 gap-y-1.5', className)} role="list" aria-label="AQI categories">
      {AQI_CATEGORIES.map((cat) => (
        <span key={cat.key} className="flex items-center gap-1.5" role="listitem">
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
          <span className={cn('text-navy-600', compact ? 'text-[10px]' : 'text-xs')}>
            {cat.label}
            {!compact && <span className="text-navy-400"> ({cat.range})</span>}
          </span>
        </span>
      ))}
    </div>
  );
}
