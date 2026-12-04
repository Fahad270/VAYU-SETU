// VAYUSETU - Government Pollution Hotspots

import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle, ArrowRight, CheckCircle2, ChevronRight, Clock, Factory, Info, MapPin,
  Radar, Search, Users, XCircle,
} from 'lucide-react';
import { MOCK_HOTSPOTS, getAQICategoryInfo } from '../../data/mockData';
import { AQITrendChart } from '../../components/charts/ChartComponents';
import { FeatureBackgroundCard } from '../../components/common/FeatureBackgroundCard';
import { PageDemoBanner } from '../../components/common/DemoLabel';
import {
  CategoryPill, ConfidenceMeter, FilterPills, InlineMetric, PageIntro, Panel,
  ProgressBar, SectionTitle, SourceNote, StatCard,
} from '../../components/common/PageComponents';
import { cn } from '../../utils/helpers';

const EVIDENCE_LABELS = {
  persistentReadings: 'Persistent elevated readings',
  multipleStations: 'More than one nearby station',
  weatherStagnation: 'Stagnant weather conditions',
  industrialProximity: 'Industrial / freight proximity',
};

export default function Hotspots() {
  const [severity, setSeverity] = useState('all');
  const [sort, setSort] = useState('aqi');
  const [selectedId, setSelectedId] = useState(MOCK_HOTSPOTS[0].id);
  const [reviewed, setReviewed] = useState({});

  const visible = useMemo(() => {
    let list = MOCK_HOTSPOTS.filter((hotspot) => severity === 'all' || hotspot.severity === severity);
    list = list.slice().sort((a, b) => (sort === 'aqi' ? b.aqi - a.aqi : sort === 'confidence' ? b.confidence - a.confidence : b.durationHours - a.durationHours));
    return list;
  }, [severity, sort]);

  const selected = MOCK_HOTSPOTS.find((hotspot) => hotspot.id === selectedId) || visible[0] || MOCK_HOTSPOTS[0];
  const info = getAQICategoryInfo(selected.aqi);
  const totalPopulation = MOCK_HOTSPOTS.reduce((sum, item) => sum + item.populationAffected, 0);

  return (
    <div className="space-y-4">
      <PageDemoBanner />

      <PageIntro
        eyebrow="Analysis · persistent local patterns"
        title="Find pollution hotspots"
        description="Move from a single city average to the local patterns that persist long enough to deserve investigation. Confidence is shown separately from the AQI value."
        actions={<Link to="/government/live-map" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-navy-700 hover:bg-slate-50"><MapPin className="h-4 w-4" /> Inspect on map</Link>}
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Active hotspots" value={MOCK_HOTSPOTS.length} icon={Radar} tone="danger" hint="Detected in the demo snapshot" />
        <StatCard label="Critical zones" value={MOCK_HOTSPOTS.filter((item) => item.severity === 'critical').length} icon={AlertTriangle} tone="warning" hint="Chembur and Sewri–Wadala" />
        <StatCard label="Population in zones" value={`${(totalPopulation / 100000).toFixed(1)}L`} icon={Users} tone="sky" hint="Approximate demo estimate" />
        <StatCard label="Median confidence" value={`${Math.round(MOCK_HOTSPOTS.reduce((sum, item) => sum + item.confidence, 0) / MOCK_HOTSPOTS.length)}%`} icon={CheckCircle2} tone="teal" hint="Evidence-strength signal, not a probability" />
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <FilterPills
          ariaLabel="Filter hotspot severity"
          value={severity}
          onChange={setSeverity}
          options={[
            { value: 'all', label: 'All hotspots', count: MOCK_HOTSPOTS.length },
            { value: 'critical', label: 'Critical', count: MOCK_HOTSPOTS.filter((item) => item.severity === 'critical').length },
            { value: 'high', label: 'High', count: MOCK_HOTSPOTS.filter((item) => item.severity === 'high').length },
          ]}
        />
        <label className="flex items-center gap-2 text-xs text-slate-500">
          <Search className="h-3.5 w-3.5" /> Sort by
          <select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500">
            <option value="aqi">Highest AQI</option>
            <option value="duration">Longest duration</option>
            <option value="confidence">Strongest evidence</option>
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="space-y-2.5 xl:col-span-5">
          {visible.map((hotspot) => {
            const hotspotInfo = getAQICategoryInfo(hotspot.aqi);
            const active = hotspot.id === selected.id;
            return (
              <button
                key={hotspot.id}
                type="button"
                onClick={() => setSelectedId(hotspot.id)}
                className={cn(
                  'w-full rounded-xl border bg-white p-3.5 text-left shadow-card transition-all',
                  active ? 'border-primary-300 ring-1 ring-primary-200' : 'border-slate-200 hover:border-slate-300 hover:shadow-card-hover'
                )}
                aria-pressed={active}
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: `${hotspotInfo.color}16`, color: hotspotInfo.color }}>
                    <AlertTriangle className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-navy-900">{hotspot.name}</p>
                      <span className="flex-shrink-0 font-mono text-lg font-bold" style={{ color: hotspotInfo.color }}>{hotspot.aqi}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-500">{hotspot.area} · {hotspot.duration} persistent</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <CategoryPill category={hotspot.severity} />
                      <span className="text-[10px] text-slate-400">{hotspot.affectedArea} · {hotspot.primaryPollutants.join(' · ')}</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <ConfidenceMeter value={hotspot.confidence} />
                      <ChevronRight className={cn('h-4 w-4', active ? 'text-primary-600' : 'text-slate-300')} />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="xl:col-span-7">
          <Panel>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-semibold text-navy-900">{selected.name}</h2>
                  <CategoryPill category={selected.severity} />
                  <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-medium capitalize', selected.trend === 'worsening' ? 'bg-red-50 text-red-700' : selected.trend === 'improving' ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-600')}>
                    {selected.trend}
                  </span>
                </div>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500"><MapPin className="h-3.5 w-3.5" /> {selected.area} · {selected.persistence}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-wider text-slate-400">Hotspot AQI</p>
                <p className="text-4xl font-extrabold leading-none" style={{ color: info.color }}>{selected.aqi}</p>
                <p className="text-[10px]" style={{ color: info.color }}>{info.label}</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              <InlineMetric label="PM2.5" value={`${selected.pm25} µg/m³`} tone="danger" />
              <InlineMetric label="PM10" value={`${selected.pm10} µg/m³`} tone="warning" />
              <InlineMetric label="Duration" value={selected.duration} />
              <InlineMetric label="Population" value={selected.populationAffected.toLocaleString('en-IN')} tone="info" />
            </div>

            <div className="mt-4 rounded-lg border border-slate-200 p-3">
              <SectionTitle title="Demo trend around the hotspot" description="Hourly AQI and PM2.5 values used to illustrate persistence." />
              <AQITrendChart data={selected.trendSeries.map((point) => ({ night: point.time, time: point.time, aqi: point.aqi, pm25: point.pm25 }))} height={220} showLegend={false} />
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="rounded-lg border border-slate-200 p-3">
                <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500"><Search className="h-3.5 w-3.5" /> Evidence used</h3>
                <ul className="mt-2 space-y-1.5">
                  {Object.entries(selected.evidence).map(([key, value]) => (
                    <li key={key} className="flex items-center gap-2 text-xs">
                      {value ? <CheckCircle2 className="h-3.5 w-3.5 text-green-600" /> : <XCircle className="h-3.5 w-3.5 text-slate-300" />}
                      <span className={value ? 'text-slate-700' : 'text-slate-400'}>{EVIDENCE_LABELS[key]}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 rounded-md bg-slate-50 px-2.5 py-2">
                  <p className="text-[10px] text-slate-500">Confidence signal</p>
                  <ProgressBar value={selected.confidence} tone={selected.confidence >= 75 ? 'teal' : 'warning'} className="mt-1" />
                </div>
              </div>

              <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-3">
                <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-800"><Factory className="h-3.5 w-3.5" /> Possible sources</h3>
                <p className="mt-1 text-[10px] leading-4 text-amber-700">Hypotheses for investigation only. The prototype does not claim confirmed source attribution.</p>
                <ul className="mt-2 space-y-1.5">
                  {selected.possibleSources.map((source) => (
                    <li key={source} className="flex items-start gap-1.5 text-[11px] leading-5 text-amber-900">
                      <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-amber-500" /> {source}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-medium text-navy-800">{reviewed[selected.id] ? 'Marked for recommendation drafting' : 'Ready for an official review step'}</p>
                <p className="mt-0.5 text-[10px] text-slate-500">Creating a recommendation does not issue a government order.</p>
              </div>
              <div className="flex gap-2">
                <Link to="/government/recommendations" className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-navy-700 hover:bg-white">
                  Open review queue
                </Link>
                <button
                  type="button"
                  onClick={() => setReviewed((prev) => ({ ...prev, [selected.id]: true }))}
                  className={cn('inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-white', reviewed[selected.id] ? 'bg-teal-600 hover:bg-teal-700' : 'bg-primary-600 hover:bg-primary-700')}
                >
                  {reviewed[selected.id] ? <CheckCircle2 className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
                  {reviewed[selected.id] ? 'Marked for review' : 'Draft recommendation'}
                </button>
              </div>
            </div>
          </Panel>
        </div>
      </div>

      <Panel>
        <SectionTitle title="How this prototype identifies a hotspot" description="A deliberately simple, explainable rule set — not a trained spatial model." />
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { icon: Clock, title: '1 · Persistence', text: 'The elevated reading must persist across multiple hours or days, not appear in one sample.' },
            { icon: Radar, title: '2 · Neighbourhood support', text: 'Nearby stations or repeated local reports strengthen the signal where available.' },
            { icon: Info, title: '3 · Evidence label', text: 'Weather and proximity context are shown as possible influences, with an explicit confidence signal.' },
          ].map((step) => (
            <div key={step.title} className="rounded-lg bg-slate-50 p-3">
              <step.icon className="h-4 w-4 text-primary-700" />
              <p className="mt-2 text-xs font-semibold text-navy-900">{step.title}</p>
              <p className="mt-1 text-[11px] leading-5 text-slate-500">{step.text}</p>
            </div>
          ))}
        </div>
        <SourceNote className="mt-3">Hotspot radius, population and affected area are synthetic demo values. This page does not use a dispersion model or chemical source apportionment.</SourceNote>
      </Panel>

      <FeatureBackgroundCard featureKey="gov-hotspots" />
    </div>
  );
}
