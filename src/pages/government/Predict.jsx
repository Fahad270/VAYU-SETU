// VAYUSETU - Government Air Quality Prediction

import { useMemo, useState } from 'react';
import {
  AlertTriangle, CheckCircle2, Gauge,
  HelpCircle, TrendingUp, Wind,
} from 'lucide-react';
import { MOCK_FORECAST, MOCK_STATIONS, getAQICategoryInfo, getAQICategory } from '../../data/mockData';
import { ForecastChart, MultiMetricChart } from '../../components/charts/ChartComponents';
import { FeatureBackgroundCard } from '../../components/common/FeatureBackgroundCard';
import { PageDemoBanner } from '../../components/common/DemoLabel';
import {
  ConfidenceMeter, FilterPills, InlineMetric, PageIntro, Panel, SectionTitle, SourceNote,
  StatCard, StatusBadge,
} from '../../components/common/PageComponents';
import { cn } from '../../utils/helpers';

const HORIZONS = [
  { value: '24', label: '24 hours', points: 9 },
  { value: '48', label: '48 hours', points: 17 },
  { value: '72', label: '72 hours', points: 24 },
];

function deriveForecast(station) {
  const ratio = station ? station.readings.aqi / 136 : 1;
  return MOCK_FORECAST.map((point) => ({
    ...point,
    aqi: Math.round(point.aqi * ratio),
    pm25: Math.round(point.pm25 * ratio),
    pm10: Math.round(point.pm10 * ratio),
  }));
}

export default function Predict() {
  const [horizon, setHorizon] = useState('24');
  const [stationId, setStationId] = useState('city');
  const station = MOCK_STATIONS.find((item) => item.id === stationId) || null;
  const forecast = useMemo(() => deriveForecast(station), [station]);
  const points = HORIZONS.find((item) => item.value === horizon)?.points || 9;
  const window = forecast.slice(0, points);
  const peak = window.reduce((max, point) => (point.aqi > max.aqi ? point : max), window[0]);
  const best = window.reduce((min, point) => (point.aqi < min.aqi ? point : min), window[0]);
  const avgConfidence = Math.round(window.reduce((sum, point) => sum + point.confidence, 0) / window.length);
  const current = station ? station.readings.aqi : 136;
  const baseline = window.map((point, index) => ({
    label: point.label,
    forecast: point.aqi,
    persistence: Math.round(current + index * 0.8 + (point.temp - 27) * 0.7),
  }));

  const peakKey = getAQICategory(peak.aqi).key;
  const worstWindow = ['unhealthy', 'very-unhealthy', 'hazardous'].includes(peakKey) ? 'Reduce prolonged outdoor activity' : 'Follow sensitive-group guidance';

  return (
    <div className="space-y-4">
      <PageDemoBanner />

      <PageIntro
        eyebrow="Forecasting · weather-aware outlook"
        title="Predict air quality"
        description="Prepare before conditions deteriorate. This demo shows a 24 / 48 / 72-hour illustrative outlook with visible uncertainty and weather context."
        actions={<StatusBadge status="pending" className="text-xs" />}
      >
        <p className="flex items-center gap-1.5 text-xs text-amber-700"><AlertTriangle className="h-3.5 w-3.5" /> No trained forecasting model is included in this static prototype.</p>
      </PageIntro>

      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-card sm:flex-row sm:items-center sm:justify-between">
        <FilterPills ariaLabel="Forecast horizon" value={horizon} onChange={setHorizon} options={HORIZONS.map((item) => ({ value: item.value, label: item.label }))} />
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="forecast-station" className="text-xs font-medium text-slate-500">Location</label>
          <select
            id="forecast-station"
            value={stationId}
            onChange={(event) => setStationId(event.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-700 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="city">Mumbai city average</option>
            {MOCK_STATIONS.filter((item) => item.status !== 'offline').map((item) => (
              <option key={item.id} value={item.id}>{item.name} (AQI {item.readings.aqi})</option>
            ))}
          </select>
          <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-800">Demo outlook</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label={`${horizon}h peak AQI`} value={peak.aqi} icon={TrendingUp} tone="danger" hint={`${peak.label} · confidence ${peak.confidence}%`} />
        <StatCard label="Cleanest window" value={best.aqi} icon={Wind} tone="success" hint={best.label} />
        <StatCard label="Average confidence" value={`${avgConfidence}%`} icon={CheckCircle2} tone="teal" hint="Decreases with lead time" />
        <StatCard label="Persistence baseline" value={Math.round(baseline[baseline.length - 1].persistence)} icon={Gauge} tone="neutral" hint="Simple comparison, not a production model" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="space-y-4 xl:col-span-8">
          <Panel>
            <SectionTitle
              title={`${station ? station.name : 'City'} forecast`}
              description="The shaded band widens as confidence decreases. The vertical marker separates the current reading from the outlook."
              action={<StatusBadge status="in-progress" />}
            />
            <div className="mt-3">
              <ForecastChart data={window} height={330} currentValue={current} splitIndex={0} />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <InlineMetric label="Weather driver" value={`${window[0].windDir} ${window[0].windSpeed} m/s`} tone="info" />
              <InlineMetric label="Temperature range" value={`${Math.min(...window.map((p) => p.temp))}–${Math.max(...window.map((p) => p.temp))} °C`} />
              <InlineMetric label="Peak category" value={getAQICategory(peak.aqi).label} tone="danger" />
            </div>
          </Panel>

          <Panel>
            <SectionTitle title="Forecast versus persistence" description="A measurable baseline is more useful than an unnamed 'AI' claim." />
            <div className="mt-3">
              <MultiMetricChart
                data={baseline}
                xKey="label"
                height={230}
                metrics={[
                  { key: 'forecast', name: 'Weather-aware demo outlook', color: '#16a34a' },
                  { key: 'persistence', name: 'Persistence baseline', color: '#94a3b8', dashed: true },
                ]}
              />
            </div>
            <SourceNote className="mt-2">Both lines are synthetic illustrations. The prototype does not claim that a weather-aware model has been trained or evaluated.</SourceNote>
          </Panel>
        </div>

        <div className="space-y-4 xl:col-span-4">
          <Panel>
            <SectionTitle title={`Next ${horizon} hours`} description="Selected windows from the demo outlook." />
            <div className="mt-3 space-y-1.5">
              {window.filter((_, index) => index % Math.max(1, Math.floor(points / 6)) === 0).slice(0, 6).map((point) => {
                const pointInfo = getAQICategoryInfo(point.aqi);
                return (
                  <div key={point.datetime} className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-navy-800">{point.label}</p>
                      <p className="text-[10px] text-slate-500">Confidence {point.confidence}%</p>
                    </div>
                    <span className="font-mono text-sm font-bold" style={{ color: pointInfo.color }}>{point.aqi}</span>
                  </div>
                );
              })}
            </div>
          </Panel>

          <Panel>
            <SectionTitle title="Planning guidance" description="Derived from the peak window, not a live advisory." />
            <div className="mt-3 space-y-2.5">
              <div className="rounded-lg border border-red-200 bg-red-50 p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-red-700">Plan for</p>
                <p className="mt-0.5 text-sm font-medium text-red-900">{peak.label} · AQI {peak.aqi}</p>
                <p className="mt-1 text-[11px] leading-4 text-red-800">{worstWindow}. This message is demo guidance only.</p>
              </div>
              <div className="rounded-lg border border-green-200 bg-green-50 p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-green-700">Cleaner window</p>
                <p className="mt-0.5 text-sm font-medium text-green-900">{best.label} · AQI {best.aqi}</p>
                <p className="mt-1 text-[11px] leading-4 text-green-800">Better for outdoor errands or exercise in this demo outlook.</p>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
                <span className="text-[11px] text-slate-500">Model status</span>
                <span className="text-[11px] font-semibold text-amber-700">Illustrative only</span>
              </div>
            </div>
          </Panel>

          <Panel className="bg-slate-50/60">
            <div className="flex items-start gap-2">
              <HelpCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-400" />
              <div>
                <p className="text-xs font-semibold text-navy-800">About uncertainty</p>
                <p className="mt-1 text-[11px] leading-5 text-slate-500">The band is a visual confidence cue derived from the synthetic confidence field. It is not a statistically calibrated prediction interval.</p>
                <ConfidenceMeter value={avgConfidence} className="mt-2" />
              </div>
            </div>
          </Panel>
        </div>
      </div>

      <Panel>
        <SectionTitle title="Forecast detail table" description="All selected windows, with the weather context used to describe the outlook." />
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-[10px] uppercase tracking-wider text-slate-400">
                <th className="py-2 pr-3 font-medium">Window</th>
                <th className="py-2 pr-3 font-medium">AQI</th>
                <th className="py-2 pr-3 font-medium">PM2.5</th>
                <th className="py-2 pr-3 font-medium">PM10</th>
                <th className="py-2 pr-3 font-medium">Temp</th>
                <th className="py-2 pr-3 font-medium">Humidity</th>
                <th className="py-2 pr-3 font-medium">Wind</th>
                <th className="py-2 font-medium">Confidence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {window.map((point) => (
                <tr key={point.datetime} className="text-slate-600">
                  <td className="py-2 pr-3 font-medium text-navy-800">{point.label}</td>
                  <td className="py-2 pr-3 font-mono font-semibold" style={{ color: getAQICategoryInfo(point.aqi).color }}>{point.aqi}</td>
                  <td className="py-2 pr-3 font-mono">{point.pm25}</td>
                  <td className="py-2 pr-3 font-mono">{point.pm10}</td>
                  <td className="py-2 pr-3">{point.temp}°C</td>
                  <td className="py-2 pr-3">{point.humidity}%</td>
                  <td className="py-2 pr-3">{point.windDir} · {point.windSpeed} m/s</td>
                  <td className="py-2">
                    <span className={cn('rounded-full px-1.5 py-0.5 text-[10px]', point.confidence >= 75 ? 'bg-green-50 text-green-700' : point.confidence >= 60 ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-600')}>{point.confidence}%</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <SourceNote className="mt-3">This table is a product demonstration. It does not contain a trained model output, a live weather feed or an official forecast.</SourceNote>
      </Panel>

      <FeatureBackgroundCard featureKey="gov-predict" />
    </div>
  );
}
