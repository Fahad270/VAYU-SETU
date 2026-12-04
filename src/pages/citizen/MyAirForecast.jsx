// VAYUSETU - Citizen My Air Forecast

import { useMemo, useState } from 'react';
import { Bell, CalendarClock, CheckCircle2, Clock, Info, MapPin, Sparkles, Sunrise, Sunset, Wind } from 'lucide-react';
import { Badge, Button } from '../../components/ui/UIComponents';
import { ForecastChart } from '../../components/charts/ChartComponents';
import { FeatureBackgroundCard } from '../../components/common/FeatureBackgroundCard';
import { PageDemoBanner } from '../../components/common/DemoLabel';
import {
  DemoNote, InlineMetric, PageIntro, Panel, SectionTitle, SourceNote, StatCard,
} from '../../components/common/PageComponents';
import {
  HEALTH_GUIDANCE, MOCK_FORECAST, MOCK_STATIONS, MOCK_WEATHER_CONTEXT,
  getAQICategory, getAQICategoryInfo,
} from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { cn, findNearestStation } from '../../utils/helpers';

const RANGES = [
  { id: '24', label: 'Next 24h', points: 8 },
  { id: '48', label: 'Next 48h', points: 16 },
  { id: '72', label: 'Next 72h', points: MOCK_FORECAST.length },
];

const PLANNER_SLOTS = [
  { label: 'Morning', icon: Sunrise, index: 0, hint: 'Start of the selected window' },
  { label: 'Afternoon', icon: Sparkles, index: 2, hint: 'Middle of the selected window' },
  { label: 'Evening', icon: Sunset, index: 4, hint: 'Later in the selected window' },
];

export default function MyAirForecast() {
  const { activeLocation, addNotification } = useApp();
  const nearest = useMemo(() => (activeLocation ? findNearestStation(activeLocation.lat, activeLocation.lng, MOCK_STATIONS) : { station: MOCK_STATIONS[0], distance: 0 }), [activeLocation]);
  const [range, setRange] = useState('24');
  const [toast, setToast] = useState('');

  const rangeConfig = RANGES.find((item) => item.id === range) || RANGES[0];
  const data = MOCK_FORECAST.slice(0, rangeConfig.points);
  const best = data.reduce((min, point) => (point.aqi < min.aqi ? point : min), data[0]);
  const worst = data.reduce((max, point) => (point.aqi > max.aqi ? point : max), data[0]);
  const bestInfo = getAQICategoryInfo(best.aqi);
  const worstInfo = getAQICategoryInfo(worst.aqi);
  const current = getAQICategoryInfo(data[0].aqi);
  const weather = MOCK_WEATHER_CONTEXT.current;

  function addReminder() {
    addNotification({
      message: `Demo reminder: better air expected around ${best.label} (AQI ${best.aqi}) near ${activeLocation?.name || 'your area'}.`,
      timestamp: new Date().toISOString(),
      tone: 'info',
    });
    setToast(`Reminder added for ${best.label}. Check the notification bell in the header.`);
  }

  return (
    <div className="space-y-4">
      <PageDemoBanner />

      <PageIntro
        eyebrow="Plan ahead · illustrative forecast"
        title="My air forecast"
        description="Use the next 24–72 hours to choose better times for a walk, a commute or outdoor work. Confidence falls with lead time, so treat the later points as a planning hint."
        actions={
          <div className="flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {RANGES.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setRange(option.id)}
                className={cn('rounded-md px-2.5 py-1 text-xs font-medium transition-colors', range === option.id ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-500 hover:text-navy-700')}
              >
                {option.label}
              </button>
            ))}
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
          <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> Nearest station {nearest.station.name} · {nearest.distance.toFixed(1)} km</span>
          <span className="flex items-center gap-1"><Wind className="h-3.5 w-3.5" /> {weather.condition} · {weather.temperature}°C · wind {weather.windSpeed} m/s {weather.windDirection}</span>
        </div>
      </PageIntro>

      {toast && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-2.5 text-xs text-green-800">
          <span className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5" /> {toast}</span>
          <button type="button" onClick={() => setToast('')} className="font-medium hover:underline">Dismiss</button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Now" value={data[0].aqi} icon={Clock} tone={data[0].aqi > 150 ? 'danger' : 'warning'} hint={current.label} />
        <StatCard label="Best window" value={best.aqi} icon={Sunrise} tone="success" hint={best.label} />
        <StatCard label="Highest point" value={worst.aqi} icon={Sunset} tone="danger" hint={worst.label} />
        <StatCard label="Confidence" value={`${data[0].confidence}%`} icon={CalendarClock} tone="sky" hint={`Drops to ${data[data.length - 1].confidence}% by the end of this window`} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="xl:col-span-8">
          <SectionTitle
            title={`${rangeConfig.label} outlook`}
            description="AQI with a shaded uncertainty band. Wider bands at the end reflect lower confidence."
            action={<Badge variant="outline-primary">Illustrative</Badge>}
          />
          <div className="mt-3">
            <ForecastChart data={data} height={320} currentValue={data[0].aqi} />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <InlineMetric label="Best time" value={best.label.replace('04 Dec, ', '').replace('05 Dec, ', '')} tone="success" />
            <InlineMetric label="Peak time" value={worst.label.replace('04 Dec, ', '').replace('05 Dec, ', '')} tone="danger" />
            <InlineMetric label="Best AQI" value={best.aqi} tone="success" />
            <InlineMetric label="Peak AQI" value={worst.aqi} tone="danger" />
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3">
            <p className="text-[11px] leading-5 text-slate-600">A reminder places a demo notification in the header. It does not send an SMS, email or push notification.</p>
            <Button variant="secondary" size="sm" onClick={addReminder}><Bell className="mr-1.5 h-3.5 w-3.5" /> Add demo reminder</Button>
          </div>
          <SourceNote className="mt-2">No trained forecasting model is included in this static prototype. Values are illustrative and should not be treated as an official prediction.</SourceNote>
        </Panel>

        <div className="space-y-4 xl:col-span-4">
          <Panel>
            <SectionTitle title="Best part of the window" description="Based only on the lowest forecast AQI in the selected range." />
            <div className="mt-3 rounded-xl border border-green-200 bg-green-50/60 p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-green-900">{best.label}</p>
                  <p className="text-[11px] text-green-800">{bestInfo.label} · wind {best.windSpeed} m/s {best.windDir}</p>
                </div>
                <span className="font-mono text-2xl font-bold text-green-800">{best.aqi}</span>
              </div>
              <p className="mt-2 text-[11px] leading-5 text-green-900">{HEALTH_GUIDANCE[getAQICategory(best.aqi).key]?.window}</p>
            </div>
            <div className="mt-2 rounded-xl border border-red-200 bg-red-50/60 p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-red-900">{worst.label}</p>
                  <p className="text-[11px] text-red-800">{worstInfo.label} · wind {worst.windSpeed} m/s {worst.windDir}</p>
                </div>
                <span className="font-mono text-2xl font-bold text-red-800">{worst.aqi}</span>
              </div>
              <p className="mt-2 text-[11px] leading-5 text-red-900">{HEALTH_GUIDANCE[getAQICategory(worst.aqi).key]?.activity}</p>
            </div>
          </Panel>

          <Panel>
            <SectionTitle title="Plan the day" description="A simple activity window from the selected forecast." />
            <div className="mt-2 space-y-2">
              {PLANNER_SLOTS.map((slot) => {
                const point = data[Math.min(slot.index, data.length - 1)];
                const pointInfo = getAQICategoryInfo(point.aqi);
                const slotGuidance = HEALTH_GUIDANCE[getAQICategory(point.aqi).key];
                return (
                  <div key={slot.label} className="rounded-lg border border-slate-200 p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-xs font-semibold text-navy-900"><slot.icon className="h-3.5 w-3.5 text-primary-700" /> {slot.label}</span>
                      <span className="font-mono text-sm font-bold" style={{ color: pointInfo.color }}>{point.aqi}</span>
                    </div>
                    <p className="mt-0.5 text-[10px] text-slate-500">{point.label} · {slot.hint}</p>
                    <p className="mt-1 text-[11px] leading-5 text-slate-600">{slotGuidance?.activity}</p>
                  </div>
                );
              })}
            </div>
            <DemoNote className="mt-2">Forecast values and health windows are synthetic. Follow official guidance if conditions are severe.</DemoNote>
          </Panel>

          <Panel>
            <SectionTitle title="Weather context" description="Weather can change how pollution disperses." />
            <div className="mt-2 grid grid-cols-2 gap-2">
              <InlineMetric label="Temperature" value={`${weather.temperature}°C`} />
              <InlineMetric label="Humidity" value={`${weather.humidity}%`} />
              <InlineMetric label="Wind" value={`${weather.windSpeed} m/s ${weather.windDirection}`} />
              <InlineMetric label="Mixing height" value={`${weather.mixingHeight} m`} />
            </div>
            <p className="mt-2 flex items-start gap-1.5 text-[10px] leading-4 text-slate-500"><Info className="mt-0.5 h-3 w-3 flex-shrink-0" /> Low wind and a shallow mixing layer can allow pollution to build up, but they do not identify a source.</p>
          </Panel>
        </div>
      </div>

      <FeatureBackgroundCard featureKey="citizen-forecast" />
    </div>
  );
}
