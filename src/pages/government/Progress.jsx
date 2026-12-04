// VAYUSETU - Government City Clean Air Progress

import { useMemo, useState } from 'react';
import {
  Activity, CheckCircle2, Clock, Gauge, MapPin, Target, TrendingDown, Trophy, Wind,
} from 'lucide-react';
import { Badge, Button } from '../../components/ui/UIComponents';
import {
  DonutChart, MultiMetricChart, ProgressRing,
} from '../../components/charts/ChartComponents';
import { FeatureBackgroundCard } from '../../components/common/FeatureBackgroundCard';
import { PageDemoBanner } from '../../components/common/DemoLabel';
import {
  FilterPills, PageIntro, Panel, ProgressBar, SectionTitle, SourceNote, StatCard, StatusBadge,
} from '../../components/common/PageComponents';
import { AQI_CATEGORIES, MOCK_CITY_PROGRESS } from '../../data/mockData';
import { cn } from '../../utils/helpers';

const DAYS_BY_CATEGORY = [
  { name: 'Good', value: MOCK_CITY_PROGRESS.kpis.daysGoodAQI, color: '#22c55e' },
  { name: 'Moderate', value: MOCK_CITY_PROGRESS.kpis.daysModerateAQI, color: '#eab308' },
  { name: 'Unhealthy (sensitive)', value: MOCK_CITY_PROGRESS.kpis.daysUnhealthySensitiveAQI, color: '#f97316' },
  { name: 'Unhealthy', value: MOCK_CITY_PROGRESS.kpis.daysUnhealthyAQI, color: '#ef4444' },
];

export default function Progress() {
  const { yearlyTrend, monthlyTrend2026, targets, kpis, interventions } = MOCK_CITY_PROGRESS;
  const [metric, setMetric] = useState('aqi');
  const [trendView, setTrendView] = useState('yearly');
  const [interventionFilter, setInterventionFilter] = useState('all');
  const [progressOverrides, setProgressOverrides] = useState({});

  const latest = yearlyTrend[yearlyTrend.length - 1];
  const first = yearlyTrend[0];
  const change = latest.pm25 - first.pm25;
  const pm25TargetProgress = Math.round((targets.currentReduction / targets.pm25ReductionTarget) * 100);
  const hotspotTargetProgress = Math.round((targets.currentHotspotReduction / targets.hotspotReductionTarget) * 100);

  const filteredInterventions = useMemo(
    () => interventions.filter((item) => interventionFilter === 'all' || item.status === interventionFilter),
    [interventions, interventionFilter]
  );

  function advanceIntervention(id) {
    setProgressOverrides((prev) => {
      const item = interventions.find((entry) => entry.id === id);
      const current = prev[id] ?? item.progress;
      return { ...prev, [id]: Math.min(100, current + 10) };
    });
  }

  return (
    <div className="space-y-4">
      <PageDemoBanner />

      <PageIntro
        eyebrow="Accountability · year to date"
        title="City clean air progress"
        description="Track whether the city is moving toward its clean-air goals. Trend, target and intervention progress are shown together so a single good month is not mistaken for sustained improvement."
        actions={<Badge variant="outline-primary"><Target className="mr-1 h-3 w-3" /> Demo reporting year 2026</Badge>}
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="City-wide AQI" value={latest.aqi} icon={Gauge} tone="warning" hint="Latest demo annual value" trend={change <= 0 ? 'down' : 'up'} trendLabel={`${change <= 0 ? '' : '+'}${change} µg/m³ PM2.5 vs 2019`} />
        <StatCard label="Active hotspots" value={latest.hotspots} icon={MapPin} tone="danger" hint={`${kpis.hotspotsResolvedYTD} resolved year to date`} />
        <StatCard label="Actions completed" value={kpis.actionsCompletedYTD} icon={CheckCircle2} tone="success" hint="Year-to-date demonstration total" />
        <StatCard label="Station uptime" value={`${kpis.stationUptime}%`} icon={Activity} tone="sky" hint="Network average across the demo year" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="xl:col-span-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <SectionTitle
              title={trendView === 'yearly' ? 'Multi-year city trend' : '2026 month by month'}
              description={trendView === 'yearly' ? 'Annual PM2.5, PM10 and AQI values across the demo record.' : 'Within-year variation, including the winter rise and monsoon improvement.'}
            />
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                {[{ id: 'yearly', label: 'Yearly' }, { id: 'monthly', label: '2026 months' }].map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setTrendView(option.id)}
                    className={cn('rounded-md px-2.5 py-1 text-xs font-medium transition-colors', trendView === option.id ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-500 hover:text-navy-700')}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              <select value={metric} onChange={(event) => setMetric(event.target.value)} aria-label="Trend metric" className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option value="aqi">AQI</option>
                <option value="pm25">PM2.5</option>
                <option value="pm10">PM10</option>
              </select>
            </div>
          </div>

          <div className="mt-3">
            <MultiMetricChart
              data={trendView === 'yearly' ? yearlyTrend : monthlyTrend2026}
              xKey={trendView === 'yearly' ? 'year' : 'month'}
              height={290}
              metrics={metric === 'aqi'
                ? [{ key: 'aqi', name: 'AQI', color: '#16a34a' }, { key: 'pm25', name: 'PM2.5', color: '#f97316', dashed: true }]
                : metric === 'pm25'
                  ? [{ key: 'pm25', name: 'PM2.5', color: '#f97316' }, { key: 'pm10', name: 'PM10', color: '#ef4444', dashed: true }]
                  : [{ key: 'pm10', name: 'PM10', color: '#ef4444' }, { key: 'pm25', name: 'PM2.5', color: '#f97316', dashed: true }]}
            />
          </div>
          <SourceNote className="mt-2">Trend values are synthetic demonstration data, not official Mumbai or MPCB records. A short record can be affected by weather as well as interventions.</SourceNote>
        </Panel>

        <div className="space-y-4 xl:col-span-4">
          <Panel>
            <SectionTitle title="Target progress" description="Demonstration targets, shown with the current reported value." />
            <div className="mt-3 flex items-center justify-around gap-2">
              <div className="text-center">
                <ProgressRing value={pm25TargetProgress} tone={pm25TargetProgress >= 80 ? '#16a34a' : '#f59e0b'} size={108} />
                <p className="mt-1 text-[10px] text-slate-500">PM2.5 reduction</p>
                <p className="text-[10px] font-medium text-slate-700">{targets.currentReduction}% of {targets.pm25ReductionTarget}% target</p>
              </div>
              <div className="text-center">
                <ProgressRing value={hotspotTargetProgress} tone={hotspotTargetProgress >= 80 ? '#16a34a' : '#0d9488'} size={108} />
                <p className="mt-1 text-[10px] text-slate-500">Hotspot reduction</p>
                <p className="text-[10px] font-medium text-slate-700">{targets.currentHotspotReduction}% of {targets.hotspotReductionTarget}% target</p>
              </div>
            </div>
            <div className="mt-3 space-y-2">
              <div>
                <div className="flex items-center justify-between text-[11px]"><span className="text-slate-500">PM2.5 target</span><span className="font-semibold text-navy-900">{pm25TargetProgress}%</span></div>
                <ProgressBar value={pm25TargetProgress} tone="warning" className="mt-1" />
              </div>
              <div>
                <div className="flex items-center justify-between text-[11px]"><span className="text-slate-500">Hotspot target</span><span className="font-semibold text-navy-900">{hotspotTargetProgress}%</span></div>
                <ProgressBar value={hotspotTargetProgress} tone="teal" className="mt-1" />
              </div>
            </div>
          </Panel>

          <Panel>
            <SectionTitle title="Days in each AQI band" description="365 demonstration days." />
            <div className="mt-2">
              <DonutChart data={DAYS_BY_CATEGORY} height={210} centerValue="365" centerLabel="demo days" />
            </div>
            <div className="mt-1 grid grid-cols-2 gap-1.5">
              {DAYS_BY_CATEGORY.map((item) => (
                <div key={item.name} className="flex items-center justify-between rounded-md bg-slate-50 px-2 py-1 text-[10px]">
                  <span className="flex min-w-0 items-center gap-1.5 text-slate-600"><span className="h-2 w-2 flex-shrink-0 rounded-full" style={{ backgroundColor: item.color }} /><span className="truncate">{item.name}</span></span>
                  <span className="font-semibold text-navy-900">{item.value}</span>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Panel className="lg:col-span-2">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <SectionTitle title="Intervention progress" description="Current demonstration initiatives and their reported completion." />
            <FilterPills
              ariaLabel="Filter interventions"
              value={interventionFilter}
              onChange={setInterventionFilter}
              options={[
                { value: 'all', label: 'All' },
                { value: 'in-progress', label: 'In progress' },
                { value: 'pending', label: 'Pending' },
                { value: 'completed', label: 'Completed' },
              ]}
            />
          </div>
          <div className="mt-3 space-y-2.5">
            {filteredInterventions.map((item) => {
              const progress = progressOverrides[item.id] ?? item.progress;
              const status = progress >= 100 ? 'completed' : progress > 0 ? 'in-progress' : item.status;
              return (
                <div key={item.id} className="rounded-lg border border-slate-200 p-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-navy-900">{item.title}</p>
                      <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-slate-500">
                        <span>{item.department}</span><span>·</span><span>{item.hotspot}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={status} />
                      <Button variant="ghost" size="sm" onClick={() => advanceIntervention(item.id)} disabled={progress >= 100}>
                        {progress >= 100 ? 'Done' : 'Update +10%'}
                      </Button>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <ProgressBar value={progress} tone={progress >= 100 ? 'success' : status === 'pending' ? 'warning' : 'primary'} className="flex-1" />
                    <span className="w-9 text-right font-mono text-[11px] font-semibold text-slate-700">{progress}%</span>
                  </div>
                  <p className="mt-1 text-[10px] leading-4 text-slate-500">{item.note}</p>
                </div>
              );
            })}
          </div>
          <SourceNote className="mt-3">Update actions change local prototype state only. They are not official progress reports or verified outcomes.</SourceNote>
        </Panel>

        <div className="space-y-4">
          <Panel>
            <SectionTitle title="Year-to-date scorecard" />
            <div className="mt-2 space-y-1.5">
              {[
                { label: 'Hotspots resolved', value: kpis.hotspotsResolvedYTD, icon: MapPin },
                { label: 'Actions completed', value: kpis.actionsCompletedYTD, icon: CheckCircle2 },
                { label: 'Citizen reports reviewed', value: kpis.citizenReportsReviewedYTD, icon: Activity },
                { label: 'Good-AQI days', value: kpis.daysGoodAQI, icon: Wind },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
                  <span className="flex items-center gap-2 text-xs text-slate-600"><item.icon className="h-3.5 w-3.5 text-primary-700" /> {item.label}</span>
                  <span className="font-mono text-sm font-semibold text-navy-900">{item.value}</span>
                </div>
              ))}
            </div>
          </Panel>

          <Panel>
            <SectionTitle title="Reading the trend" description="Keep the interpretation modest." />
            <div className="mt-2 space-y-2">
              {[
                { icon: TrendingDown, text: 'A lower annual value is encouraging, but weather and monitoring changes can affect the comparison.' },
                { icon: Clock, text: 'Progress should be judged over several years, not one season or one good month.' },
                { icon: Trophy, text: 'Intervention completion is not the same as measured improvement in air quality.' },
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-2">
                  <item.icon className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary-700" />
                  <p className="text-[11px] leading-5 text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[10px] text-slate-400">AQI bands: {AQI_CATEGORIES.map((category) => category.label).join(' · ')}.</p>
          </Panel>
        </div>
      </div>

      <FeatureBackgroundCard featureKey="gov-progress" />
    </div>
  );
}
