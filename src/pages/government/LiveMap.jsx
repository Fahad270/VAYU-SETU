// VAYUSETU - Government Live Air Quality Map

import { useMemo, useState } from 'react';
import {
  Activity, Clock, Filter, MapPin, Radio, Search, Signal, SignalLow, SignalZero, Wind,
} from 'lucide-react';
import {
  DEMO_CENTER, DEMO_LAST_UPDATED_LABEL, MOCK_CITY_SUMMARY, MOCK_HOTSPOTS, MOCK_STATIONS,
  POLLUTANT_INFO, getAQICategoryInfo,
} from '../../data/mockData';
import { AirQualityMap, MapControls } from '../../components/maps/MapComponents';
import { Sparkline } from '../../components/charts/ChartComponents';
import { FeatureBackgroundCard } from '../../components/common/FeatureBackgroundCard';
import { PageDemoBanner } from '../../components/common/DemoLabel';
import { PageIntro, Panel, SectionTitle, SourceNote, StatCard, StatusBadge } from '../../components/common/PageComponents';
import { cn } from '../../utils/helpers';

const statusIcon = { online: Signal, warning: SignalLow, offline: SignalZero };

function stationTrend(station) {
  const ratio = station.readings.aqi ? station.readings.aqi / 136 : 0.7;
  return [
    { time: '06:00', aqi: Math.round(118 * ratio) },
    { time: '07:00', aqi: Math.round(126 * ratio) },
    { time: '08:00', aqi: Math.round(131 * ratio) },
    { time: '09:00', aqi: Math.round(136 * ratio) },
    { time: '10:00', aqi: Math.round(141 * ratio) },
    { time: '11:00', aqi: Math.round(139 * ratio) },
  ];
}

export default function LiveMap() {
  const [filterPollutant, setFilterPollutant] = useState('aqi');
  const [filterCategory, setFilterCategory] = useState('all');
  const [showHotspots, setShowHotspots] = useState(true);
  const [showStations, setShowStations] = useState(true);
  const [query, setQuery] = useState('');
  const [selectedStation, setSelectedStation] = useState(MOCK_STATIONS.find((station) => station.id === 'STN-08') || null);

  const filteredStations = useMemo(() => MOCK_STATIONS.filter((station) => {
    const matchesQuery = `${station.name} ${station.area} ${station.address}`.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = filterCategory === 'all' || station.readings.aqiCategory === filterCategory;
    return matchesQuery && matchesCategory;
  }), [query, filterCategory]);

  const reading = selectedStation?.readings || {};
  const selectedCategory = getAQICategoryInfo(reading.aqi);

  return (
    <div className="space-y-4">
      <PageDemoBanner />

      <PageIntro
        eyebrow="Monitoring · station-level view"
        title="Live air quality map"
        description="Compare station readings across Mumbai instead of relying on one city-wide number. Toggle between the schematic city view and OpenStreetMap tiles."
        actions={
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
            <Clock className="h-3.5 w-3.5" /> Demo snapshot {DEMO_LAST_UPDATED_LABEL}
          </div>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Stations shown" value={`${filteredStations.length}/${MOCK_STATIONS.length}`} icon={Radio} tone="primary" hint="Filtered from the demo station registry" />
        <StatCard label="City AQI" value={MOCK_CITY_SUMMARY.overallAQI} icon={Activity} tone="danger" hint={getAQICategoryInfo(MOCK_CITY_SUMMARY.overallAQI).label} />
        <StatCard label="Worst station" value={MOCK_CITY_SUMMARY.worstStation.aqi} icon={Signal} tone="warning" hint={MOCK_CITY_SUMMARY.worstStation.name} />
        <StatCard label="Unknown / offline" value={MOCK_CITY_SUMMARY.stationsOffline} icon={SignalZero} tone="neutral" hint="Kalyan demonstration station" />
      </div>

      <MapControls
        filterPollutant={filterPollutant}
        setFilterPollutant={setFilterPollutant}
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
        showHotspots={showHotspots}
        setShowHotspots={setShowHotspots}
        extra={
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-1.5 text-xs text-slate-600">
              <input type="checkbox" checked={showStations} onChange={(event) => setShowStations(event.target.checked)} className="h-3.5 w-3.5 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
              Stations
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search station or area"
                className="w-52 rounded-lg border border-slate-300 py-1.5 pl-8 pr-2 text-xs focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500"
                aria-label="Search stations"
              />
            </div>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <Panel className="p-2 sm:p-3">
            <AirQualityMap
              stations={filteredStations}
              hotspots={MOCK_HOTSPOTS}
              selectedStation={selectedStation}
              onStationClick={setSelectedStation}
              showStations={showStations}
              showHotspots={showHotspots}
              filterPollutant={filterPollutant}
              filterCategory={filterCategory}
              center={DEMO_CENTER}
              zoom={11}
              height="560px"
              windDirection="NE"
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-slate-500">
              <span className="flex items-center gap-1"><Filter className="h-3 w-3" /> Markers show {filterPollutant === 'aqi' ? 'AQI' : POLLUTANT_INFO[filterPollutant]?.name} values where available.</span>
              <span>Marker positions are schematic demo positions · not measured coordinates.</span>
            </div>
          </Panel>

          {selectedStation && (
            <Panel className="mt-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-navy-900">{selectedStation.name}</h3>
                      <StatusBadge status={selectedStation.status} />
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">{selectedStation.address} · {selectedStation.area}</p>
                    <p className="mt-1 text-[11px] text-slate-400">Last demo reading {new Date(selectedStation.lastUpdated).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })} IST</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-wider text-slate-400">AQI</p>
                    <p className="text-3xl font-bold leading-none" style={{ color: selectedCategory.color }}>{reading.aqi ?? '—'}</p>
                    <p className="mt-0.5 text-[10px]" style={{ color: selectedCategory.color }}>{selectedCategory.label}</p>
                  </div>
                  <div className="w-24">
                    <Sparkline data={stationTrend(selectedStation)} height={38} color={selectedCategory.color} />
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {Object.entries(POLLUTANT_INFO).map(([key, info]) => (
                  <div key={key} className="rounded-lg bg-slate-50 px-2.5 py-2">
                    <p className="text-[10px] font-medium text-slate-500">{info.name}</p>
                    <p className="mt-0.5 font-mono text-sm font-semibold text-navy-900">{reading[key] ?? '—'}</p>
                    <p className="text-[9px] text-slate-400">{info.unit}</p>
                  </div>
                ))}
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] sm:grid-cols-4">
                <div className="rounded-lg border border-slate-200 px-2.5 py-2"><span className="text-slate-500">Uptime</span><p className="font-semibold text-navy-900">{selectedStation.uptime}%</p></div>
                <div className="rounded-lg border border-slate-200 px-2.5 py-2"><span className="text-slate-500">Completeness</span><p className="font-semibold text-navy-900">{selectedStation.completeness}%</p></div>
                <div className="rounded-lg border border-slate-200 px-2.5 py-2"><span className="text-slate-500">Freshness</span><p className="font-semibold text-navy-900">{selectedStation.staleMinutes} min</p></div>
                <div className="rounded-lg border border-slate-200 px-2.5 py-2"><span className="text-slate-500">Calibration</span><p className="font-semibold capitalize text-navy-900">{selectedStation.calibrationStatus.replace('-', ' ')}</p></div>
              </div>
              <SourceNote className="mt-3">Selected-station values are synthetic. The mini trend is illustrative and does not represent a measured time series.</SourceNote>
            </Panel>
          )}
        </div>

        <div className="xl:col-span-4">
          <Panel className="flex h-full flex-col">
            <SectionTitle
              title="Station rail"
              description="Click a station to update the map selection."
              action={<span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">{filteredStations.length}</span>}
            />
            <div className="mt-3 max-h-[612px] flex-1 space-y-1.5 overflow-y-auto pr-1">
              {filteredStations.length === 0 && (
                <p className="rounded-lg border border-dashed border-slate-200 px-3 py-8 text-center text-xs text-slate-500">No stations match the current search and filters.</p>
              )}
              {filteredStations
                .slice()
                .sort((a, b) => (b.readings.aqi ?? -1) - (a.readings.aqi ?? -1))
                .map((station) => {
                  const info = getAQICategoryInfo(station.readings.aqi);
                  const Icon = statusIcon[station.status] || Signal;
                  const active = selectedStation?.id === station.id;
                  return (
                    <button
                      key={station.id}
                      type="button"
                      onClick={() => setSelectedStation(station)}
                      className={cn(
                        'w-full rounded-lg border px-3 py-2.5 text-left transition-colors',
                        active ? 'border-primary-300 bg-primary-50/60' : 'border-transparent hover:border-slate-200 hover:bg-slate-50'
                      )}
                      aria-pressed={active}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex min-w-0 items-center gap-1.5">
                          <Icon className={cn('h-3.5 w-3.5 flex-shrink-0', station.status === 'online' ? 'text-green-600' : station.status === 'warning' ? 'text-amber-500' : 'text-red-500')} />
                          <span className="truncate text-sm font-medium text-navy-900">{station.name}</span>
                        </span>
                        <span className="font-mono text-sm font-bold" style={{ color: info.color }}>{station.readings.aqi ?? '—'}</span>
                      </div>
                      <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500">
                        <span>{station.area}</span>
                        <span>PM2.5 {station.readings.pm25 ?? '—'} · PM10 {station.readings.pm10 ?? '—'}</span>
                      </div>
                    </button>
                  );
                })}
            </div>
            <div className="mt-3 border-t border-slate-100 pt-3">
              <p className="flex items-center gap-1.5 text-[10px] text-slate-500"><Wind className="h-3 w-3" /> North-easterly flow in the demo snapshot may favour the south-west of the region.</p>
              <p className="mt-1 text-[10px] text-slate-400">Possible influence only · no confirmed source attribution.</p>
            </div>
          </Panel>
        </div>
      </div>

      <FeatureBackgroundCard featureKey="gov-live-map" />
    </div>
  );
}
