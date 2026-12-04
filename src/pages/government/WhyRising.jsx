// VAYUSETU - Government "Why Is Pollution Rising?"

import { useState } from 'react';
import {
  ArrowUpRight, ChevronDown, ChevronUp, CloudSun, Droplets, Flame, Gauge, Info, Thermometer,
  TrafficCone, Wind,
} from 'lucide-react';
import {
  MOCK_CITIZEN_REPORTS, MOCK_TODAY_TREND, MOCK_WEATHER_CONTEXT, MOCK_WIND_TODAY,
  getAQICategoryInfo,
} from '../../data/mockData';
import { BarChartComponent, CategoryBandChart, MultiMetricChart } from '../../components/charts/ChartComponents';
import { FeatureBackgroundCard } from '../../components/common/FeatureBackgroundCard';
import { PageDemoBanner } from '../../components/common/DemoLabel';
import {
  ConfidenceMeter, InlineMetric, PageIntro, Panel, ProgressBar, SectionTitle, SourceNote, StatCard,
} from '../../components/common/PageComponents';
import { cn } from '../../utils/helpers';

const FACTORS = [
  {
    id: 'weather',
    title: 'Stagnant weather and a shallow mixing layer',
    confidence: 78,
    kind: 'Weather evidence',
    summary: 'Low wind speed and a shallow mixing layer can allow local emissions to accumulate near the surface.',
    detail: 'The demo snapshot shows wind around 3.1 m/s with a mixing height near 480 m. This supports the interpretation that dispersion is limited, but it does not identify which emission sources are responsible.',
    icon: Wind,
    tone: 'sky',
  },
  {
    id: 'traffic',
    title: 'Peak-hour traffic and freight movement',
    confidence: 64,
    kind: 'Activity context',
    summary: 'NO₂ and PM2.5 rise around the morning peak in the demo trend, consistent with traffic-related emissions.',
    detail: 'The prototype uses a synthetic traffic context and nearby station readings. A traffic count or registration dataset is not included, so this remains a plausible influence rather than a measured attribution.',
    icon: TrafficCone,
    tone: 'warning',
  },
  {
    id: 'construction',
    title: 'Construction dust and road works',
    confidence: 58,
    kind: 'Activity context',
    summary: 'PM10 is elevated in several corridors where construction and road works are recorded in the demo data.',
    detail: 'Citizen reports and static site context point to dust-generating activity. The page does not calculate a construction contribution share.',
    icon: Gauge,
    tone: 'moderate',
  },
  {
    id: 'waste',
    title: 'Intermittent waste and biomass burning',
    confidence: 52,
    kind: 'Citizen observations',
    summary: 'Local burning reports cluster around evening hours in a few neighbourhoods.',
    detail: 'These are unverified community observations. They are useful for prioritising inspection, not for confirming a source or estimating a city-wide contribution.',
    icon: Flame,
    tone: 'danger',
  },
];

export default function WhyRising() {
  const [tab, setTab] = useState('weather');
  const [expanded, setExpanded] = useState('weather');
  const weather = MOCK_WEATHER_CONTEXT.current;
  const today = MOCK_TODAY_TREND;
  const currentCategory = getAQICategoryInfo(today[today.length - 1].aqi);

  const activityData = [
    { name: 'Traffic', value: 72 },
    { name: 'Construction', value: 58 },
    { name: 'Waste reports', value: 34 },
    { name: 'Industrial', value: 61 },
    { name: 'Road dust', value: 55 },
  ];

  return (
    <div className="space-y-4">
      <PageDemoBanner />

      <PageIntro
        eyebrow="Context · explaining a reading"
        title="Why is pollution rising?"
        description="Add weather, wind and activity context to the AQI number. Evidence and assumptions are kept separate, and no factor is presented as a confirmed source."
        actions={<span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900"><Info className="h-3.5 w-3.5" /> Possible influence, not attribution</span>}
      >
        <p className="text-xs text-slate-500">Current demo AQI <span className="font-semibold" style={{ color: currentCategory.color }}>{today[today.length - 1].aqi} · {currentCategory.label}</span></p>
      </PageIntro>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Temperature" value={`${weather.temperature}°C`} icon={Thermometer} tone="warning" hint={`Feels like ${weather.feelsLike}°C`} />
        <StatCard label="Humidity" value={`${weather.humidity}%`} icon={Droplets} tone="sky" hint={weather.condition} />
        <StatCard label="Wind" value={`${weather.windSpeed} m/s`} icon={Wind} tone="teal" hint={`From ${weather.windDirection}`} />
        <StatCard label="Mixing height" value={`${weather.mixingHeight} m`} icon={CloudSun} tone="neutral" hint="Shallow layer can trap pollutants" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="space-y-4 xl:col-span-7">
          <Panel>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <SectionTitle title="Weather and dispersion context" description="A simplified view of conditions that can affect accumulation." />
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                {[{ id: 'weather', label: 'Weather' }, { id: 'pollution', label: 'Pollutants' }, { id: 'activity', label: 'Activity' }].map((option) => (
                  <button key={option.id} type="button" onClick={() => setTab(option.id)} className={cn('rounded-md px-2.5 py-1 text-xs font-medium transition-colors', tab === option.id ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-500 hover:text-navy-700')}>
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3">
              {tab === 'weather' && (
                <MultiMetricChart
                  data={MOCK_WIND_TODAY}
                  xKey="time"
                  height={270}
                  metrics={[
                    { key: 'windSpeed', name: 'Wind speed (m/s)', color: '#0ea5e9' },
                    { key: 'mixingHeight', name: 'Mixing height (m ÷ 100)', color: '#0d9488' },
                  ]}
                />
              )}
              {tab === 'pollution' && (
                <CategoryBandChart data={today} height={270} />
              )}
              {tab === 'activity' && (
                <div>
                  <BarChartComponent data={activityData} height={245} name="Synthetic activity index" color="#f97316" />
                  <SourceNote className="mt-1">Activity indices are synthetic context indicators, not counts from an operational dataset.</SourceNote>
                </div>
              )}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              <InlineMetric label="Ventilation index" value={weather.ventilationIndex.toLocaleString('en-IN')} tone="info" />
              <InlineMetric label="Visibility" value={`${weather.visibility} km`} />
              <InlineMetric label="Pressure" value={`${weather.pressure} hPa`} />
              <InlineMetric label="Sunset" value={weather.sunset} />
            </div>
          </Panel>

          <Panel>
            <SectionTitle title="What the demo trend is doing" description="The AQI shape is described, not attributed to a single cause." />
            <div className="mt-3">
              <CategoryBandChart data={MOCK_TODAY_TREND} height={230} />
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
              <div className="rounded-lg bg-slate-50 p-3"><p className="text-[10px] uppercase tracking-wider text-slate-400">Overnight</p><p className="mt-1 text-sm font-semibold text-navy-900">118 → 112</p><p className="text-[10px] text-slate-500">Slight fall, still above the moderate band</p></div>
              <div className="rounded-lg bg-slate-50 p-3"><p className="text-[10px] uppercase tracking-wider text-slate-400">Morning peak</p><p className="mt-1 text-sm font-semibold text-navy-900">126 → 136</p><p className="text-[10px] text-slate-500">Rise during the traffic window</p></div>
              <div className="rounded-lg bg-slate-50 p-3"><p className="text-[10px] uppercase tracking-wider text-slate-400">Afternoon</p><p className="mt-1 text-sm font-semibold text-navy-900">Mixing improves</p><p className="text-[10px] text-slate-500">Dispersion may improve in the demo outlook</p></div>
            </div>
          </Panel>
        </div>

        <div className="xl:col-span-5">
          <Panel>
            <SectionTitle title="Possible contributing factors" description="Expand a factor to see the evidence boundary." action={<span className="text-[10px] font-medium text-amber-700">Not confirmed sources</span>} />
            <div className="mt-3 space-y-2">
              {FACTORS.map((factor) => {
                const open = expanded === factor.id;
                return (
                  <div key={factor.id} className={cn('rounded-lg border transition-colors', open ? 'border-primary-200 bg-primary-50/30' : 'border-slate-200')}>
                    <button type="button" onClick={() => setExpanded(open ? null : factor.id)} className="flex w-full items-start gap-2.5 p-3 text-left" aria-expanded={open}>
                      <span className={cn('flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg', factor.tone === 'sky' ? 'bg-sky-100 text-sky-700' : factor.tone === 'warning' ? 'bg-amber-100 text-amber-700' : factor.tone === 'danger' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600')}>
                        <factor.icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-navy-900">{factor.title}</span>
                          {open ? <ChevronUp className="h-4 w-4 flex-shrink-0 text-slate-400" /> : <ChevronDown className="h-4 w-4 flex-shrink-0 text-slate-400" />}
                        </span>
                        <span className="mt-0.5 block text-[10px] uppercase tracking-wider text-slate-400">{factor.kind}</span>
                        <span className="mt-1 block text-[11px] leading-5 text-slate-500">{factor.summary}</span>
                        <ConfidenceMeter value={factor.confidence} className="mt-2" />
                      </span>
                    </button>
                    {open && (
                      <div className="border-t border-slate-200/70 px-3 pb-3 pt-2">
                        <p className="text-[11px] leading-5 text-slate-600">{factor.detail}</p>
                        <div className="mt-2 rounded-md bg-amber-50 px-2.5 py-1.5 text-[10px] leading-4 text-amber-800">
                          This is a possible influence only. The prototype does not use source apportionment or chemical transport modelling.
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Panel>

          <Panel className="mt-4">
            <SectionTitle title="Local observations" description="Community reports near the elevated zones." />
            <div className="mt-3 space-y-2">
              {MOCK_CITIZEN_REPORTS.slice(0, 4).map((report) => (
                <div key={report.id} className="flex items-start gap-2.5 rounded-lg bg-slate-50 p-2.5">
                  <span className="mt-0.5 h-2 w-2 flex-shrink-0 rounded-full bg-amber-400" />
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-medium text-navy-800">{report.title}</p>
                    <p className="text-[10px] text-slate-500">{report.location.address} · {report.categoryLabel} · {report.status}</p>
                  </div>
                </div>
              ))}
            </div>
            <SourceNote className="mt-2">Community reports are unverified observations and are not treated as source evidence.</SourceNote>
          </Panel>

          <Panel className="mt-4 border-sky-200 bg-sky-50/50">
            <SectionTitle title="Reading the evidence" description="Three questions this page does not answer." />
            <ul className="mt-2 space-y-2 text-[11px] leading-5 text-slate-600">
              <li className="flex gap-2"><span className="font-semibold text-sky-700">1.</span> Which specific source emitted the pollution? <span className="text-amber-700">Not determined.</span></li>
              <li className="flex gap-2"><span className="font-semibold text-sky-700">2.</span> How much did each factor contribute? <span className="text-amber-700">Not estimated.</span></li>
              <li className="flex gap-2"><span className="font-semibold text-sky-700">3.</span> Would an intervention have prevented the rise? <span className="text-amber-700">Not claimed.</span></li>
            </ul>
            <p className="mt-2 flex items-center gap-1 text-[10px] font-medium text-sky-800"><ArrowUpRight className="h-3 w-3" /> Use the recommendation and action pages for the next review step.</p>
          </Panel>
        </div>
      </div>

      <Panel>
        <SectionTitle title="Weather context used on this page" description="Values from the shared demo snapshot." />
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {[
            ['Condition', weather.condition],
            ['Temperature', `${weather.temperature}°C`],
            ['Humidity', `${weather.humidity}%`],
            ['Wind', `${weather.windDirection} · ${weather.windSpeed} m/s`],
            ['Mixing height', `${weather.mixingHeight} m`],
          ].map(([label, value]) => (
            <InlineMetric key={label} label={label} value={value} />
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <ProgressBar value={72} tone="warning" className="flex-1" />
          <span className="text-[10px] text-slate-500">Demo confidence in the weather context</span>
        </div>
        <SourceNote className="mt-2">No live weather feed, atmospheric inversion model or source apportionment is used in this prototype.</SourceNote>
      </Panel>

      <FeatureBackgroundCard featureKey="gov-why-rising" />
    </div>
  );
}
