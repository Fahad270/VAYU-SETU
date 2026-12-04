// VAYUSETU - Government Overview

import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle, ArrowRight, ArrowUpRight, Building2, FileText, Gauge,
  MapPin, Radio, Target, TrendingUp, Wind,
} from 'lucide-react';
import {
  MOCK_CITY_SUMMARY, MOCK_FORECAST, MOCK_HOTSPOTS, MOCK_RECOMMENDATIONS,
  MOCK_STATIONS, MOCK_TODAY_TREND, MOCK_24H_TREND, getAQICategoryInfo,
} from '../../data/mockData';
import { AQITrendChart } from '../../components/charts/ChartComponents';
import { AQICategoryLegend } from '../../components/common/AQIBadge';
import { FeatureBackgroundCard } from '../../components/common/FeatureBackgroundCard';
import { PageDemoBanner } from '../../components/common/DemoLabel';
import {
  CategoryPill, ConfidenceMeter, PageIntro, Panel, SectionTitle, SourceNote, StatCard, StatusBadge,
} from '../../components/common/PageComponents';
import { cn } from '../../utils/helpers';

export default function GovernmentOverview() {
  const [trend, setTrend] = useState('today');
  const category = getAQICategoryInfo(MOCK_CITY_SUMMARY.overallAQI);
  const stats = MOCK_CITY_SUMMARY;
  const priority = MOCK_RECOMMENDATIONS.filter((item) => item.priority === 'critical' || item.priority === 'high').slice(0, 3);
  const forecastPeak = MOCK_FORECAST.reduce((max, point) => (point.aqi > max.aqi ? point : max), MOCK_FORECAST[0]);

  return (
    <div className="space-y-5">
      <PageDemoBanner />

      <PageIntro
        eyebrow="Government workspace · Mumbai Metropolitan Region"
        title="Mumbai air quality at a glance"
        description="One operational picture of monitoring, persistent hotspots, forecast risk and action status. Values come from a single synthetic demo snapshot."
        actions={
          <>
            <Link to="/government/live-map" className="inline-flex items-center gap-1.5 rounded-lg bg-primary-600 px-3 py-2 text-sm font-medium text-white hover:bg-primary-700">
              <MapPin className="h-4 w-4" /> Open live map
            </Link>
            <Link to="/government/recommendations" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-navy-700 hover:bg-slate-50">
              Review recommendations <ArrowRight className="h-4 w-4" />
            </Link>
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-500">
          <AQICategoryLegend compact />
          <span className="hidden h-3 w-px bg-slate-200 sm:block" />
          <span>Snapshot: 04 Dec 2026, 09:30 IST</span>
        </div>
      </PageIntro>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="City-wide AQI" value={stats.overallAQI} unit={category.label} icon={Gauge} tone="danger" trend="up" trendLabel={`+${stats.trendValue} vs 24h`} hint="Modelled city average of the demo stations" />
        <StatCard label="Active hotspots" value={stats.activeHotspots} unit="localities" icon={AlertTriangle} tone="warning" hint="Persistent elevated patterns, not single spikes" />
        <StatCard label="Stations online" value={`${stats.stationsOnline}/${stats.totalStations}`} unit="reporting" icon={Radio} tone="success" hint={`${stats.stationsWarning} warning · ${stats.stationsOffline} offline`} />
        <StatCard label="Actions pending" value={stats.actionsPending} unit="department tasks" icon={FileText} tone="sky" hint={`${stats.actionsOverdue} overdue · ${stats.actionsInProgress} in progress`} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="space-y-4 xl:col-span-8">
          <Panel>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <SectionTitle
                title="Pollution trend"
                description="AQI against PM2.5 and PM10, with reference bands for action thresholds."
              />
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                {[{ id: 'today', label: 'Today' }, { id: '24h', label: 'Last 24h' }].map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setTrend(option.id)}
                    className={cn('rounded-md px-2.5 py-1 text-xs font-medium transition-colors', trend === option.id ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-500 hover:text-navy-700')}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-3">
              <AQITrendChart data={trend === 'today' ? MOCK_TODAY_TREND : MOCK_24H_TREND} height={286} />
            </div>
            <SourceNote className="mt-2">Charts use synthetic hourly values. Reference lines are informational thresholds, not regulatory determinations.</SourceNote>
          </Panel>

          <Panel>
            <SectionTitle
              title="Priority hotspots"
              description="Persistent local patterns with the strongest case for review."
              action={<Link to="/government/hotspots" className="text-xs font-medium text-primary-700 hover:text-primary-800">View all hotspots →</Link>}
            />
            <div className="mt-3 divide-y divide-slate-100">
              {MOCK_HOTSPOTS.slice(0, 4).map((hotspot) => {
                const info = getAQICategoryInfo(hotspot.aqi);
                return (
                  <div key={hotspot.id} className="flex items-center gap-3 py-3 first:pt-1 last:pb-1">
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: `${info.color}18`, color: info.color }}>
                      <AlertTriangle className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <p className="truncate text-sm font-medium text-navy-900">{hotspot.name}</p>
                        <CategoryPill category={hotspot.severity} />
                      </div>
                      <p className="mt-0.5 truncate text-[11px] text-slate-500">{hotspot.area} · {hotspot.duration} persistent · ~{hotspot.populationAffected.toLocaleString('en-IN')} people in area</p>
                    </div>
                    <div className="flex flex-shrink-0 items-center gap-3">
                      <ConfidenceMeter value={hotspot.confidence} className="hidden sm:flex" />
                      <span className="font-mono text-lg font-bold" style={{ color: info.color }}>{hotspot.aqi}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </Panel>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { label: 'Best station', value: stats.bestStation.name, sub: `AQI ${stats.bestStation.aqi}`, icon: Wind, tone: 'success' },
              { label: 'Worst station', value: stats.worstStation.name, sub: `AQI ${stats.worstStation.aqi}`, icon: AlertTriangle, tone: 'danger' },
              { label: 'Forecast peak', value: `${forecastPeak.aqi} AQI`, sub: forecastPeak.label, icon: TrendingUp, tone: 'warning' },
            ].map((card) => (
              <div key={card.label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-card">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-medium text-slate-500">{card.label}</p>
                  <card.icon className="h-4 w-4 text-slate-400" />
                </div>
                <p className="mt-1 truncate text-lg font-semibold text-navy-900">{card.value}</p>
                <p className="text-[11px] text-slate-500">{card.sub}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4 xl:col-span-4">
          <Panel className="overflow-hidden p-0">
            <div className="border-b border-slate-100 px-5 py-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Current city reading</p>
              <div className="mt-2 flex items-end gap-3">
                <span className="text-6xl font-extrabold leading-none tracking-tight" style={{ color: category.color }}>{stats.overallAQI}</span>
                <div className="pb-1">
                  <p className="text-sm font-semibold" style={{ color: category.color }}>{category.label}</p>
                  <p className="text-[11px] text-slate-500">CPCB-style AQI band {category.range}</p>
                </div>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full" style={{ width: `${Math.min(100, stats.overallAQI / 3)}%`, backgroundColor: category.color }} />
              </div>
            </div>
            <div className="grid grid-cols-3 divide-x divide-slate-100">
              {[
                { label: 'PM2.5', value: `${stats.avgPM25}`, unit: 'µg/m³' },
                { label: 'PM10', value: `${stats.avgPM10}`, unit: 'µg/m³' },
                { label: 'Hotspots', value: stats.activeHotspots, unit: 'active' },
              ].map((metric) => (
                <div key={metric.label} className="px-3 py-3 text-center">
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">{metric.label}</p>
                  <p className="mt-0.5 text-lg font-semibold text-navy-900">{metric.value}</p>
                  <p className="text-[10px] text-slate-400">{metric.unit}</p>
                </div>
              ))}
            </div>
          </Panel>

          <Panel>
            <SectionTitle title="Station network" description="Demo reporting health across 12 stations." />
            <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-slate-100">
              <span className="bg-green-500" style={{ width: `${(stats.stationsOnline / stats.totalStations) * 100}%` }} title={`${stats.stationsOnline} online`} />
              <span className="bg-amber-400" style={{ width: `${(stats.stationsWarning / stats.totalStations) * 100}%` }} title={`${stats.stationsWarning} warning`} />
              <span className="bg-red-500" style={{ width: `${(stats.stationsOffline / stats.totalStations) * 100}%` }} title={`${stats.stationsOffline} offline`} />
            </div>
            <div className="mt-3 space-y-2">
              {MOCK_STATIONS.slice(0, 5).map((station) => (
                <div key={station.id} className="flex items-center justify-between gap-2 text-xs">
                  <span className="flex min-w-0 items-center gap-2">
                    <span className={cn('h-2 w-2 rounded-full', station.status === 'online' ? 'bg-green-500' : station.status === 'warning' ? 'bg-amber-400' : 'bg-red-500')} />
                    <span className="truncate text-slate-600">{station.name}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-slate-500">{station.readings.aqi ?? '—'}</span>
                    <StatusBadge status={station.status} />
                  </span>
                </div>
              ))}
            </div>
            <Link to="/government/sensor-health" className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary-700 hover:text-primary-800">
              Inspect data quality <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Panel>

          <Panel>
            <SectionTitle title="Next 72 hours" description="Forecast confidence decreases with lead time." action={<StatusBadge status="in-progress" />} />
            <div className="mt-3 space-y-2">
              {MOCK_FORECAST.filter((_, index) => index % 6 === 0).slice(0, 4).map((point) => {
                const info = getAQICategoryInfo(point.aqi);
                return (
                  <div key={point.datetime} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
                    <div>
                      <p className="text-xs font-medium text-navy-800">{point.label}</p>
                      <p className="text-[10px] text-slate-500">{point.confidence}% confidence · wind {point.windSpeed} m/s</p>
                    </div>
                    <span className="font-mono text-sm font-bold" style={{ color: info.color }}>{point.aqi}</span>
                  </div>
                );
              })}
            </div>
            <SourceNote className="mt-3">No trained forecasting model is included in this static prototype. Values are illustrative.</SourceNote>
          </Panel>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Panel className="lg:col-span-2">
          <SectionTitle
            title="What needs attention"
            description="Reviewable recommendations generated for the demo snapshot."
            action={<Link to="/government/recommendations" className="text-xs font-medium text-primary-700 hover:text-primary-800">Open recommendations →</Link>}
          />
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {priority.map((item) => (
              <Link key={item.id} to="/government/recommendations" className="group rounded-xl border border-slate-200 p-3 transition-colors hover:border-primary-200 hover:bg-primary-50/40">
                <div className="flex items-center justify-between">
                  <CategoryPill category={item.priority} />
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-300 group-hover:text-primary-600" />
                </div>
                <p className="mt-2 line-clamp-2 text-sm font-medium text-navy-900">{item.title}</p>
                <p className="mt-1 line-clamp-1 text-[10px] text-slate-500">{item.location}</p>
                <p className="mt-2 flex items-center gap-1 text-[10px] font-medium text-slate-400"><Building2 className="h-3 w-3" /> {item.suggestedDepartment}</p>
              </Link>
            ))}
          </div>
        </Panel>

        <Panel>
          <SectionTitle title="Demo activity" description="A few recent prototype events." />
          <div className="mt-3 space-y-3 text-xs">
            {[
              { icon: FileText, text: '3 citizen reports awaiting review', time: '08:10 IST', tone: 'text-amber-700 bg-amber-50' },
              { icon: AlertTriangle, text: 'Chembur AQI crossed 180 in demo data', time: '08:45 IST', tone: 'text-red-700 bg-red-50' },
              { icon: Radio, text: 'Kalyan station offline since 18:40', time: '19:05 IST', tone: 'text-slate-700 bg-slate-100' },
              { icon: Target, text: 'Sewri–Wadala idling trial marked in progress', time: '03 Dec', tone: 'text-sky-700 bg-sky-50' },
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-2.5">
                <span className={cn('flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg', item.tone)}>
                  <item.icon className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="leading-5 text-slate-700">{item.text}</p>
                  <p className="text-[10px] text-slate-400">{item.time} · demo</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <FeatureBackgroundCard featureKey="gov-overview" />
    </div>
  );
}
