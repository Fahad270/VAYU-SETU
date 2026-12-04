// VAYUSETU - Government Regional Pollution Movement

import { useState } from 'react';
import {
  Activity, ArrowRight, Compass, Gauge, Globe2, Info, MapPin, Minus, TrendingDown,
  TrendingUp, Wind,
} from 'lucide-react';
import { Badge } from '../../components/ui/UIComponents';
import { HorizontalRankChart } from '../../components/charts/ChartComponents';
import { FeatureBackgroundCard } from '../../components/common/FeatureBackgroundCard';
import { PageDemoBanner } from '../../components/common/DemoLabel';
import {
  InlineMetric, PageIntro, Panel, SectionTitle, SourceNote, StatCard,
} from '../../components/common/PageComponents';
import {
  MOCK_REGIONAL_AREAS, MOCK_REGIONAL_FLOW, getAQICategoryInfo,
} from '../../data/mockData';
import { cn } from '../../utils/helpers';

const TREND_ICON = { worsening: TrendingUp, improving: TrendingDown, stable: Minus };

function AreaChip({ area, active, onClick }) {
  const info = getAQICategoryInfo(area.aqi);
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'w-full rounded-lg border bg-white px-2.5 py-2 text-left transition-all',
        active ? 'border-primary-300 ring-1 ring-primary-200' : 'border-slate-200 hover:border-slate-300'
      )}
      aria-pressed={active}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-xs font-medium text-navy-900">{area.name}</span>
        <span className="font-mono text-sm font-bold" style={{ color: info.color }}>{area.aqi}</span>
      </div>
      <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500">
        <span>{info.label}</span>
        <span className="capitalize">{area.trend}</span>
      </div>
    </button>
  );
}

export default function RegionalMovement() {
  const [selectedId, setSelectedId] = useState('R-02');
  const selected = MOCK_REGIONAL_AREAS.find((area) => area.id === selectedId) || MOCK_REGIONAL_AREAS[0];
  const info = getAQICategoryInfo(selected.aqi);
  const TrendIcon = TREND_ICON[selected.trend] || Minus;

  const upwind = MOCK_REGIONAL_AREAS.filter((area) => area.role === 'upwind');
  const downwind = MOCK_REGIONAL_AREAS.filter((area) => area.role === 'downwind');
  const ranked = MOCK_REGIONAL_AREAS.slice().sort((a, b) => b.aqi - a.aqi);

  return (
    <div className="space-y-4">
      <PageDemoBanner />

      <PageIntro
        eyebrow="Regional context · possible transport"
        title="Regional pollution movement"
        description="Look beyond the city boundary. Wind and nearby readings can suggest how pollution may move across the Mumbai Metropolitan Region, but this prototype cannot confirm where pollution came from."
        actions={<Badge variant="outline-primary"><Compass className="mr-1 h-3 w-3" /> Wind from {MOCK_REGIONAL_FLOW.windDirection}</Badge>}
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Regional wind" value={`${MOCK_REGIONAL_FLOW.windSpeed} m/s`} icon={Wind} tone="sky" hint={`From ${MOCK_REGIONAL_FLOW.windDirection} in the demo snapshot`} />
        <StatCard label="Possible transport" value={`towards ${MOCK_REGIONAL_FLOW.transportDirection}`} icon={ArrowRight} tone="primary" hint="A directional hint, not a source finding" />
        <StatCard label="Upwind areas" value={upwind.length} icon={Globe2} tone="warning" hint={upwind.map((area) => area.name).join(', ')} />
        <StatCard label="Confidence" value={MOCK_REGIONAL_FLOW.confidence} icon={Gauge} tone="neutral" hint="No chemical source apportionment in this prototype" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="xl:col-span-8">
          <SectionTitle
            title="Possible direction of movement"
            description="Select an area to compare its reading and role in the demo snapshot."
          />

          <div className="mt-4 grid grid-cols-1 items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr]">
            <div>
              <p className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-amber-700">
                <Wind className="h-3 w-3" /> Upwind context
              </p>
              <div className="space-y-1.5">
                {upwind.map((area) => <AreaChip key={area.id} area={area} active={area.id === selected.id} onClick={() => setSelectedId(area.id)} />)}
              </div>
            </div>

            <div className="flex flex-col items-center justify-center py-1 sm:px-2">
              <div className="flex w-full items-center justify-center gap-1 rounded-full bg-gradient-to-r from-sky-100 via-primary-100 to-teal-100 px-3 py-2 text-[10px] font-semibold text-slate-700 sm:w-auto sm:flex-col sm:rounded-xl sm:px-2 sm:py-3">
                <span>NE</span>
                <ArrowRight className="h-4 w-4 text-primary-600 sm:rotate-90" />
                <span>SW</span>
              </div>
              <p className="mt-1.5 max-w-[8rem] text-center text-[9px] leading-3 text-slate-400">Possible transport direction, not confirmed attribution</p>
            </div>

            <div>
              <p className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-teal-700">
                <MapPin className="h-3 w-3" /> Downwind context
              </p>
              <div className="space-y-1.5">
                {downwind.map((area) => <AreaChip key={area.id} area={area} active={area.id === selected.id} onClick={() => setSelectedId(area.id)} />)}
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
            <p className="text-xs leading-5 text-slate-600">{MOCK_REGIONAL_FLOW.summary}</p>
          </div>

          <div className="mt-3">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">Demo evidence used</p>
            <ul className="space-y-1">
              {MOCK_REGIONAL_FLOW.evidence.map((item) => (
                <li key={item} className="flex items-start gap-1.5 text-[11px] text-slate-600">
                  <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-primary-500" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </Panel>

        <div className="space-y-4 xl:col-span-4">
          <Panel>
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Selected area</p>
                <h3 className="mt-0.5 text-base font-semibold text-navy-900">{selected.name}</h3>
              </div>
              <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize', selected.role === 'upwind' ? 'bg-amber-100 text-amber-800' : 'bg-teal-100 text-teal-800')}>{selected.role}</span>
            </div>

            <div className="mt-3 flex items-end gap-3">
              <span className="text-5xl font-extrabold leading-none" style={{ color: info.color }}>{selected.aqi}</span>
              <div className="pb-0.5">
                <p className="text-xs font-semibold" style={{ color: info.color }}>{info.label}</p>
                <p className="text-[10px] text-slate-500">Demo regional AQI</p>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <InlineMetric label="PM2.5" value={`${selected.pm25} µg/m³`} tone="warning" />
              <InlineMetric label="Role" value={selected.role} tone="info" />
              <InlineMetric label="Trend" value={<span className="inline-flex items-center gap-1 capitalize"><TrendIcon className="h-3.5 w-3.5" /> {selected.trend}</span>} />
              <InlineMetric label="Category" value={info.range} />
            </div>

            <p className="mt-3 text-[11px] leading-5 text-slate-500">
              {selected.role === 'upwind'
                ? `${selected.name} sits on the upwind side of the demo flow. Its reading may be useful context when looking at downwind areas, but it is not proof that pollution originated there.`
                : `${selected.name} sits on the downwind side of the demo flow. Higher readings here may reflect local sources, regional movement, or both; this prototype cannot separate them.`}
            </p>
            <SourceNote className="mt-2">Role labels are based on a simple wind-direction demo, not a dispersion or receptor model.</SourceNote>
          </Panel>

          <Panel>
            <SectionTitle title="Regional ranking" description="Highest demo AQI first." />
            <div className="mt-2">
              <HorizontalRankChart
                data={ranked}
                dataKey="aqi"
                nameKey="name"
                height={210}
                tooltipName="Regional AQI"
                colorByValue={(entry) => getAQICategoryInfo(entry.aqi).color}
              />
            </div>
          </Panel>
        </div>
      </div>

      <Panel>
        <SectionTitle title="Regional area register" description="Readings, roles and trends used in this demo view." />
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-left text-[11px] uppercase tracking-wider text-slate-500">
                <th className="px-3 py-2 font-medium">Area</th>
                <th className="px-3 py-2 font-medium">AQI</th>
                <th className="px-3 py-2 font-medium">PM2.5</th>
                <th className="px-3 py-2 font-medium">Category</th>
                <th className="px-3 py-2 font-medium">Role</th>
                <th className="px-3 py-2 font-medium">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ranked.map((area) => {
                const areaInfo = getAQICategoryInfo(area.aqi);
                const AreaTrend = TREND_ICON[area.trend] || Minus;
                return (
                  <tr key={area.id} onClick={() => setSelectedId(area.id)} className={cn('cursor-pointer transition-colors', area.id === selected.id ? 'bg-primary-50/60' : 'hover:bg-slate-50')}>
                    <td className="px-3 py-2.5 font-medium text-navy-900">{area.name}</td>
                    <td className="px-3 py-2.5 font-mono font-semibold" style={{ color: areaInfo.color }}>{area.aqi}</td>
                    <td className="px-3 py-2.5 text-slate-600">{area.pm25} µg/m³</td>
                    <td className="px-3 py-2.5 text-slate-600">{areaInfo.label}</td>
                    <td className="px-3 py-2.5"><Badge variant={area.role === 'upwind' ? 'warning' : 'teal'}>{area.role}</Badge></td>
                    <td className="px-3 py-2.5">
                      <span className={cn('inline-flex items-center gap-1 text-xs capitalize', area.trend === 'worsening' ? 'text-red-700' : area.trend === 'improving' ? 'text-green-700' : 'text-slate-600')}>
                        <AreaTrend className="h-3.5 w-3.5" /> {area.trend}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel>
        <SectionTitle title="How to read this page responsibly" description="What the interface can and cannot say." />
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { icon: Wind, title: 'Direction is context', text: 'Wind direction suggests where air may travel, but pollutants can be local, mixed or transformed in the atmosphere.' },
            { icon: Activity, title: 'Timing matters', text: 'A reading at one moment is not proof of a source. Persistence and timing across areas would be needed.' },
            { icon: Info, title: 'No source apportionment', text: 'This prototype has no chemical analysis or dispersion model, so it does not identify a responsible source.' },
          ].map((item) => (
            <div key={item.title} className="rounded-lg bg-slate-50 p-3">
              <item.icon className="h-4 w-4 text-primary-700" />
              <p className="mt-2 text-xs font-semibold text-navy-900">{item.title}</p>
              <p className="mt-1 text-[11px] leading-5 text-slate-500">{item.text}</p>
            </div>
          ))}
        </div>
      </Panel>

      <FeatureBackgroundCard featureKey="gov-regional-movement" />
    </div>
  );
}
