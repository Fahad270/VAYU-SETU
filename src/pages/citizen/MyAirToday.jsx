// VAYUSETU - Citizen My Air Today

import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle, ArrowRight, Bell, Calendar, Clock, Heart, MapPin, Navigation,
  RefreshCw, Wind,
} from 'lucide-react';
import {
  DEMO_LAST_UPDATED_LABEL, HEALTH_GUIDANCE, MOCK_ALERTS, MOCK_CITY_SUMMARY,
  MOCK_STATIONS, MOCK_TODAY_TREND, POLLUTANT_INFO, getAQICategory, getAQICategoryInfo,
} from '../../data/mockData';
import { Sparkline } from '../../components/charts/ChartComponents';
import { AQICategoryLegend } from '../../components/common/AQIBadge';
import { FeatureBackgroundCard } from '../../components/common/FeatureBackgroundCard';
import { PageDemoBanner } from '../../components/common/DemoLabel';
import { InlineMetric, Panel, SectionTitle, SourceNote } from '../../components/common/PageComponents';
import { useApp } from '../../context/AppContext';
import { cn, findNearestStation } from '../../utils/helpers';

export default function MyAirToday() {
  const { activeLocation, savedLocations, activeLocationIndex, setActiveLocation } = useApp();

  const nearest = useMemo(() => {
    if (!activeLocation) return { station: MOCK_STATIONS[0], distance: 0 };
    return findNearestStation(activeLocation.lat, activeLocation.lng, MOCK_STATIONS);
  }, [activeLocation]);

  const station = nearest.station;
  const reading = station.readings;
  const aqi = reading.aqi ?? MOCK_CITY_SUMMARY.overallAQI;
  const category = getAQICategoryInfo(aqi);
  const categoryKey = getAQICategory(aqi).key;
  const guidance = HEALTH_GUIDANCE[categoryKey] || HEALTH_GUIDANCE.moderate;
  const alert = MOCK_ALERTS.find((item) => item.severity === 'critical') || MOCK_ALERTS[0];

  const trend = MOCK_TODAY_TREND.map((point) => ({ time: point.time, aqi: point.aqi }));

  const quickLinks = [
    { to: '/citizen/forecast', icon: Calendar, title: 'Plan around the forecast', text: 'Find the better windows for the next 24–72 hours.' },
    { to: '/citizen/report', icon: AlertTriangle, title: 'Report something you can see', text: 'Share a local observation with the review team.' },
    { to: '/citizen/alerts', icon: Bell, title: 'Check local alerts', text: 'See area-specific updates and precautions.' },
  ];

  return (
    <div className="space-y-4">
      <PageDemoBanner />

      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:p-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-700">Citizen portal · your neighbourhood</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">My air today</h1>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {activeLocation?.address || 'Mumbai'}</span>
            <span className="flex items-center gap-1"><RefreshCw className="h-3.5 w-3.5" /> {DEMO_LAST_UPDATED_LABEL}</span>
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="my-air-location" className="text-[11px] font-medium text-slate-500">Showing air near</label>
          <select
            id="my-air-location"
            value={activeLocationIndex}
            onChange={(event) => setActiveLocation(Number(event.target.value))}
            className="min-w-[220px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {savedLocations.map((location, index) => (
              <option key={location.id} value={index}>{location.name} — {location.address}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="space-y-4 xl:col-span-8">
          <Panel className="overflow-hidden p-0">
            <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr]">
              <div className="flex flex-col justify-center border-b border-slate-100 p-5 sm:border-b-0 sm:border-r sm:p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Current AQI</p>
                <div className="mt-1 flex items-end gap-3">
                  <span className="text-7xl font-extrabold leading-none tracking-tight" style={{ color: category.color }}>{aqi}</span>
                  <div className="pb-1">
                    <p className="text-sm font-semibold" style={{ color: category.color }}>{category.label}</p>
                    <p className="text-[11px] text-slate-500">Band {category.range}</p>
                  </div>
                </div>
                <div className="mt-3 h-2 w-full max-w-[240px] overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full" style={{ width: `${Math.min(100, aqi / 3)}%`, backgroundColor: category.color }} />
                </div>
                <p className="mt-2 text-[11px] text-slate-500">Nearest demo station: {station.name} ({nearest.distance.toFixed(1)} km away)</p>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-start gap-2">
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: `${category.color}18`, color: category.color }}>
                    <Heart className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-navy-900">{guidance.headline}</p>
                    <p className="mt-1 text-xs leading-5 text-slate-600">{guidance.general}</p>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <InlineMetric label="For you" value={guidance.sensitive} className="col-span-2" />
                  <InlineMetric label="Best window" value={guidance.window} className="col-span-2" />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link to="/citizen/health" className="inline-flex items-center gap-1 rounded-lg bg-primary-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-primary-700">
                    Full health guidance <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[10px] text-slate-500">
                    <Clock className="h-3 w-3" /> Next 24h plan available
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-px border-t border-slate-100 bg-slate-100 sm:grid-cols-6">
              {Object.entries(POLLUTANT_INFO).map(([key, info]) => (
                <div key={key} className="bg-white px-3 py-2.5 text-center">
                  <p className="text-[10px] font-medium text-slate-500">{info.name}</p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-navy-900">{reading[key] ?? '—'}</p>
                  <p className="text-[9px] text-slate-400">{info.unit}</p>
                </div>
              ))}
            </div>
          </Panel>

          <Panel>
            <SectionTitle
              title="Today so far"
              description="A simple view of how the demo AQI has moved through the morning."
              action={<Link to="/citizen/forecast" className="text-xs font-medium text-primary-700 hover:text-primary-800">See forecast →</Link>}
            />
            <div className="mt-3">
              <Sparkline data={trend} height={70} color={category.color} />
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
              <span>00:00 → 09:00 · {MOCK_TODAY_TREND[0].aqi} → {MOCK_TODAY_TREND[MOCK_TODAY_TREND.length - 1].aqi} AQI</span>
              <span className="flex items-center gap-1"><Wind className="h-3 w-3" /> Wind from the north-east in the demo snapshot</span>
            </div>
            <AQICategoryLegend compact className="mt-3" />
          </Panel>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {quickLinks.map((item) => (
              <Link key={item.to} to={item.to} className="group rounded-xl border border-slate-200 bg-white p-4 shadow-card transition-colors hover:border-primary-200 hover:bg-primary-50/40">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-50 text-primary-700">
                  <item.icon className="h-4 w-4" />
                </span>
                <p className="mt-2 text-sm font-semibold text-navy-900">{item.title}</p>
                <p className="mt-1 text-[11px] leading-5 text-slate-500">{item.text}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-primary-700 opacity-0 transition-opacity group-hover:opacity-100">Open <ArrowRight className="h-3 w-3" /></span>
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-4 xl:col-span-4">
          <Panel className="border-red-200 bg-red-50/40">
            <div className="flex items-start gap-2">
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-red-100 text-red-700"><AlertTriangle className="h-4 w-4" /></span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-red-700">Local alert · demo</p>
                <p className="mt-0.5 text-sm font-semibold text-navy-900">{alert.title}</p>
                <p className="mt-1 text-[11px] leading-5 text-slate-600">{alert.message}</p>
              </div>
            </div>
            <Link to="/citizen/alerts" className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-red-700 hover:text-red-800">
              View all local alerts <ArrowRight className="h-3 w-3" />
            </Link>
          </Panel>

          <Panel>
            <SectionTitle title="Nearby stations" description="Closest demo readings to your selected place." />
            <div className="mt-3 space-y-2">
              {MOCK_STATIONS
                .filter((item) => item.status !== 'offline')
                .slice(0, 5)
                .map((item) => {
                  const itemInfo = getAQICategoryInfo(item.readings.aqi);
                  return (
                    <div key={item.id} className="flex items-center justify-between gap-2 text-xs">
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="h-2 w-2 flex-shrink-0 rounded-full" style={{ backgroundColor: itemInfo.color }} />
                        <span className="truncate text-slate-600">{item.name}</span>
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="text-[10px] text-slate-400">{item.area}</span>
                        <span className="font-mono text-sm font-bold" style={{ color: itemInfo.color }}>{item.readings.aqi}</span>
                      </span>
                    </div>
                  );
                })}
            </div>
            <Link to="/citizen/air-map" className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary-700 hover:text-primary-800">
              <Navigation className="h-3 w-3" /> Open the air-quality map
            </Link>
          </Panel>

          <Panel>
            <SectionTitle title="Your saved places" description="Switch the snapshot quickly." />
            <div className="mt-2 space-y-1.5">
              {savedLocations.map((location, index) => (
                <button
                  key={location.id}
                  type="button"
                  onClick={() => setActiveLocation(index)}
                  className={cn(
                    'flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition-colors',
                    index === activeLocationIndex ? 'border-primary-300 bg-primary-50/60 text-primary-800' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2"><MapPin className="h-3.5 w-3.5 flex-shrink-0" /><span className="truncate">{location.name}</span></span>
                  <span className="truncate text-[10px] text-slate-400">{location.address}</span>
                </button>
              ))}
            </div>
            <Link to="/citizen/locations" className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-primary-700 hover:text-primary-800">Manage locations →</Link>
          </Panel>

          <SourceNote>All readings, health text and alerts are synthetic demo content. They are not live monitoring or medical advice. Snapshot {DEMO_LAST_UPDATED_LABEL}.</SourceNote>
        </div>
      </div>

      <FeatureBackgroundCard featureKey="citizen-my-air" />
    </div>
  );
}
