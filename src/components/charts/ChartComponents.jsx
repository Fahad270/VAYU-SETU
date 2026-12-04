// VAYUSETU - Chart components built with Recharts.
// All plotted values come from the shared synthetic demo dataset.

import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ComposedChart, Legend, Line,
  Pie, PieChart, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts';
import { cn } from '../../utils/helpers';

export const CHART_COLORS = {
  primary: '#16a34a',
  secondary: '#0d9488',
  accent: '#2563eb',
  sky: '#0ea5e9',
  warning: '#f97316',
  danger: '#ef4444',
  purple: '#a855f7',
  gray: '#64748b',
  lightGray: '#e2e8f0',
  good: '#22c55e',
  moderate: '#eab308',
  unhealthySensitive: '#f97316',
  unhealthy: '#ef4444',
  veryUnhealthy: '#a855f7',
  hazardous: '#7f1d1d',
};

export const CHART_GRADIENTS = {
  primary: 'url(#gradient-primary)',
  secondary: 'url(#gradient-secondary)',
  warning: 'url(#gradient-warning)',
  danger: 'url(#gradient-danger)',
  sky: 'url(#gradient-sky)',
};

const TOOLTIP_STYLE = {
  backgroundColor: 'white',
  border: '1px solid #e2e8f0',
  borderRadius: '10px',
  boxShadow: '0 10px 20px -12px rgba(15, 23, 42, 0.35)',
  padding: '10px 12px',
  fontSize: '12px',
};

export function GradientDefs() {
  const stops = [
    ['primary', CHART_COLORS.primary],
    ['secondary', CHART_COLORS.secondary],
    ['warning', CHART_COLORS.warning],
    ['danger', CHART_COLORS.danger],
    ['sky', CHART_COLORS.sky],
  ];
  return (
    <defs>
      {stops.map(([key, color]) => (
        <linearGradient key={key} id={`gradient-${key}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.28} />
          <stop offset="100%" stopColor={color} stopOpacity={0.02} />
        </linearGradient>
      ))}
    </defs>
  );
}

function NoData({ height, message = 'No data available' }) {
  return (
    <div className="flex items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50 text-xs text-slate-500" style={{ height }}>
      {message}
    </div>
  );
}

function formatTick(time) {
  if (typeof time !== 'string') return time;
  if (time.includes('T')) {
    return new Date(time).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  }
  return time;
}

function ChartTooltip({ labelFormatter, formatter }) {
  return (
    <Tooltip
      contentStyle={TOOLTIP_STYLE}
      labelStyle={{ fontWeight: 600, color: '#0f172a', marginBottom: 4 }}
      labelFormatter={labelFormatter}
      formatter={formatter}
      cursor={{ stroke: '#cbd5e1', strokeDasharray: '4 4' }}
    />
  );
}

export function AQITrendChart({ data, height = 300, className, showLegend = true, showReference = true }) {
  if (!data?.length) return <NoData height={height} />;

  return (
    <div className={cn('w-full', className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 8, right: 12, left: -14, bottom: 0 }}>
          <GradientDefs />
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
          <XAxis dataKey="time" tick={{ fontSize: 10, fill: '#64748b' }} tickFormatter={formatTick} axisLine={{ stroke: '#e2e8f0' }} tickLine={false} interval="preserveStartEnd" />
          <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} domain={[0, 'dataMax + 30']} />
          <ChartTooltip
            labelFormatter={formatTick}
            formatter={(value, name) => {
              const labels = { aqi: 'AQI', pm25: 'PM2.5 (µg/m³)', pm10: 'PM10 (µg/m³)' };
              return [value, labels[name] || name];
            }}
          />
          {showLegend && (
            <Legend
              wrapperStyle={{ paddingTop: 8, fontSize: 11 }}
              iconType="line"
              formatter={(value) => ({ aqi: 'AQI', pm25: 'PM2.5', pm10: 'PM10' }[value] || value)}
            />
          )}
          {showReference && <ReferenceLine y={150} stroke={CHART_COLORS.unhealthy} strokeDasharray="5 4" strokeOpacity={0.6} label={{ value: 'Unhealthy 150', position: 'insideTopRight', fontSize: 9, fill: '#ef4444' }} />}
          {showReference && <ReferenceLine y={100} stroke={CHART_COLORS.moderate} strokeDasharray="5 4" strokeOpacity={0.5} label={{ value: 'Moderate 100', position: 'insideBottomRight', fontSize: 9, fill: '#a16207' }} />}
          <Area type="monotone" dataKey="aqi" name="AQI" stroke={CHART_COLORS.primary} fill={CHART_GRADIENTS.primary} strokeWidth={2.4} dot={false} activeDot={{ r: 4 }} />
          <Line type="monotone" dataKey="pm25" name="PM2.5" stroke={CHART_COLORS.warning} strokeWidth={1.8} dot={false} strokeDasharray="4 3" />
          <Line type="monotone" dataKey="pm10" name="PM10" stroke={CHART_COLORS.danger} strokeWidth={1.5} dot={false} strokeOpacity={0.65} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ForecastChart({ data, height = 340, className, currentValue, showUncertainty = true, splitIndex }) {
  if (!data?.length) return <NoData height={height} message="No forecast data available" />;

  const chartData = data.map((point, index) => {
    const spread = Math.max(4, Math.round((point.aqi * (100 - (point.confidence ?? 70))) / 100));
    return {
      ...point,
      lower: Math.max(0, point.aqi - spread),
      range: spread * 2,
      isProjected: splitIndex !== undefined ? index >= splitIndex : true,
    };
  });

  return (
    <div className={cn('w-full', className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={chartData} margin={{ top: 8, right: 16, left: -12, bottom: 0 }}>
          <GradientDefs />
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 9, fill: '#64748b' }} axisLine={{ stroke: '#e2e8f0' }} tickLine={false} interval={Math.max(1, Math.floor(chartData.length / 7))} />
          <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} domain={[0, 'dataMax + 30']} />
          <ChartTooltip
            formatter={(value, name) => {
              const labels = { aqi: 'Forecast AQI', pm25: 'PM2.5', pm10: 'PM10', confidence: 'Confidence' };
              return [name === 'confidence' ? `${value}%` : value, labels[name] || name];
            }}
          />
          <Legend wrapperStyle={{ paddingTop: 8, fontSize: 11 }} iconType="line" formatter={(value) => ({ aqi: 'AQI forecast', pm25: 'PM2.5', pm10: 'PM10', range: 'Uncertainty band' }[value] || value)} />
          {showUncertainty && (
            <>
              <Area type="monotone" dataKey="lower" stackId="band" stroke="none" fill="transparent" isAnimationActive={false} legendType="none" />
              <Area type="monotone" dataKey="range" stackId="band" stroke="none" fill={CHART_COLORS.sky} fillOpacity={0.16} name="range" isAnimationActive={false} />
            </>
          )}
          {currentValue !== undefined && currentValue !== null && (
            <ReferenceLine y={currentValue} stroke="#64748b" strokeDasharray="5 5" strokeWidth={1} label={{ value: `Now ${currentValue}`, position: 'insideTopLeft', fontSize: 9, fill: '#475569' }} />
          )}
          {splitIndex !== undefined && (
            <ReferenceLine x={chartData[splitIndex]?.label} stroke="#94a3b8" strokeDasharray="4 4" label={{ value: 'Forecast →', position: 'insideTop', fontSize: 9, fill: '#64748b' }} />
          )}
          <Area type="monotone" dataKey="aqi" name="aqi" stroke={CHART_COLORS.primary} fill={CHART_GRADIENTS.primary} strokeWidth={2.4} dot={false} activeDot={{ r: 4 }} />
          <Line type="monotone" dataKey="pm25" name="pm25" stroke={CHART_COLORS.warning} strokeWidth={1.6} dot={false} strokeDasharray="4 3" />
          <Line type="monotone" dataKey="pm10" name="pm10" stroke={CHART_COLORS.danger} strokeWidth={1.4} dot={false} strokeOpacity={0.6} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

export function BarChartComponent({ data, dataKey = 'value', name = 'Value', color = CHART_COLORS.primary, height = 250, className, xKey = 'name', referenceValue, referenceLabel }) {
  if (!data?.length) return <NoData height={height} />;

  return (
    <div className={cn('w-full', className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
          <XAxis dataKey={xKey} tick={{ fontSize: 10, fill: '#64748b' }} axisLine={{ stroke: '#e2e8f0' }} tickLine={false} interval={0} angle={data.length > 7 ? -25 : 0} textAnchor={data.length > 7 ? 'end' : 'middle'} height={data.length > 7 ? 48 : 30} />
          <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
          <ChartTooltip formatter={(value) => [value, name]} />
          {referenceValue !== undefined && <ReferenceLine y={referenceValue} stroke={CHART_COLORS.gray} strokeDasharray="4 4" label={{ value: referenceLabel || referenceValue, fontSize: 9, fill: '#64748b', position: 'insideTopRight' }} />}
          <Bar dataKey={dataKey} name={name} fill={color} radius={[4, 4, 0, 0]} maxBarWidth={38} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function GroupedBarChart({ data, bars = [], height = 260, className, xKey = 'name' }) {
  if (!data?.length) return <NoData height={height} />;
  return (
    <div className={cn('w-full', className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
          <XAxis dataKey={xKey} tick={{ fontSize: 10, fill: '#64748b' }} axisLine={{ stroke: '#e2e8f0' }} tickLine={false} />
          <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
          <ChartTooltip />
          <Legend wrapperStyle={{ paddingTop: 8, fontSize: 11 }} iconType="circle" />
          {bars.map((bar) => (
            <Bar key={bar.key} dataKey={bar.key} name={bar.name} fill={bar.color} radius={[3, 3, 0, 0]} maxBarWidth={26} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function HorizontalRankChart({ data, dataKey = 'aqi', nameKey = 'name', height = 300, className, colorByValue, referenceValue, tooltipName = 'AQI' }) {
  if (!data?.length) return <NoData height={height} />;
  return (
    <div className={cn('w-full', className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 26, left: 6, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
          <XAxis type="number" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey={nameKey} width={112} tick={{ fontSize: 10, fill: '#475569' }} axisLine={false} tickLine={false} />
          <ChartTooltip formatter={(value) => [value, tooltipName]} />
          {referenceValue !== undefined && <ReferenceLine x={referenceValue} stroke={CHART_COLORS.gray} strokeDasharray="4 4" />}
          <Bar dataKey={dataKey} radius={[0, 4, 4, 0]} maxBarWidth={18}>
            {data.map((entry) => (
              <Cell key={entry[nameKey]} fill={colorByValue ? colorByValue(entry) : CHART_COLORS.primary} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function MultiMetricChart({ data, metrics, height = 300, className, xKey = 'time' }) {
  if (!data?.length) return <NoData height={height} />;
  return (
    <div className={cn('w-full', className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 8, right: 12, left: -14, bottom: 0 }}>
          <GradientDefs />
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
          <XAxis dataKey={xKey} tick={{ fontSize: 10, fill: '#64748b' }} axisLine={{ stroke: '#e2e8f0' }} tickLine={false} interval="preserveStartEnd" />
          <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
          <ChartTooltip />
          <Legend wrapperStyle={{ paddingTop: 8, fontSize: 11 }} iconType="line" />
          {metrics.map((metric) => (
            <Line key={metric.key} type="monotone" dataKey={metric.key} name={metric.name} stroke={metric.color || CHART_COLORS.primary} strokeWidth={2} dot={false} strokeDasharray={metric.dashed ? '4 3' : undefined} />
          ))}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

export function DonutChart({ data, height = 220, className, centerValue, centerLabel, colors = [] }) {
  if (!data?.length) return <NoData height={height} />;
  const palette = colors.length ? colors : [CHART_COLORS.primary, CHART_COLORS.sky, CHART_COLORS.warning, CHART_COLORS.danger, CHART_COLORS.purple, CHART_COLORS.gray];
  return (
    <div className={cn('relative w-full', className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius="58%" outerRadius="82%" paddingAngle={2} stroke="white" strokeWidth={2}>
            {data.map((entry, index) => <Cell key={entry.name} fill={entry.color || palette[index % palette.length]} />)}
          </Pie>
          <Tooltip contentStyle={TOOLTIP_STYLE} formatter={(value, name) => [`${value}%`, name]} />
          <Legend wrapperStyle={{ fontSize: 11 }} iconType="circle" />
        </PieChart>
      </ResponsiveContainer>
      {centerValue !== undefined && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pb-8">
          <span className="text-xl font-bold text-navy-900">{centerValue}</span>
          {centerLabel && <span className="text-[10px] text-slate-500">{centerLabel}</span>}
        </div>
      )}
    </div>
  );
}

export function Sparkline({ data, dataKey = 'aqi', height = 44, className, color = CHART_COLORS.primary }) {
  if (!data?.length) return <div className={className} style={{ height }} />;
  return (
    <div className={cn('w-full', className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 2, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={`spark-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.3} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area type="monotone" dataKey={dataKey} stroke={color} fill={`url(#spark-${dataKey})`} strokeWidth={1.6} dot={false} isAnimationActive={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CategoryBandChart({ data, height = 260, className, dataKey = 'aqi', xKey = 'time' }) {
  if (!data?.length) return <NoData height={height} />;
  return (
    <div className={cn('w-full', className)} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 12, left: -14, bottom: 0 }}>
          <defs>
            <linearGradient id="category-band" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={CHART_COLORS.primary} stopOpacity={0.35} />
              <stop offset="100%" stopColor={CHART_COLORS.primary} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <ReferenceArea y1={0} y2={50} fill="#22c55e" fillOpacity={0.06} />
          <ReferenceArea y1={50} y2={100} fill="#eab308" fillOpacity={0.07} />
          <ReferenceArea y1={100} y2={150} fill="#f97316" fillOpacity={0.08} />
          <ReferenceArea y1={150} y2={200} fill="#ef4444" fillOpacity={0.08} />
          <ReferenceArea y1={200} y2={320} fill="#a855f7" fillOpacity={0.08} />
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
          <XAxis dataKey={xKey} tick={{ fontSize: 10, fill: '#64748b' }} axisLine={{ stroke: '#e2e8f0' }} tickLine={false} interval="preserveStartEnd" />
          <YAxis tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} domain={[0, 220]} />
          <ChartTooltip formatter={(value) => [value, 'AQI']} />
          <Area type="monotone" dataKey={dataKey} stroke={CHART_COLORS.primary} fill="url(#category-band)" strokeWidth={2.2} dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ProgressRing({ value, max = 100, size = 120, strokeWidth = 9, className, showValue = true, tone }) {
  const percentage = Math.min(Math.max(value / max, 0), 1);
  const radius = size / 2 - strokeWidth;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - percentage);
  const color = tone || (percentage >= 0.8 ? CHART_COLORS.danger : percentage >= 0.6 ? CHART_COLORS.warning : CHART_COLORS.primary);

  return (
    <div className={cn('relative inline-flex items-center justify-center', className)} role="img" aria-label={`${Math.round(percentage * 100)} percent`}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#e2e8f0" strokeWidth={strokeWidth} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={strokeWidth} strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} strokeLinecap="round" className="transition-all duration-700" />
      </svg>
      {showValue && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-bold text-navy-900">{Math.round(percentage * 100)}%</span>
        </div>
      )}
    </div>
  );
}
