// VAYUSETU - Citizen Air Quality Map

import { useMemo, useState } from 'react';
import {
  CheckCircle2, Filter, MapPin, Navigation, Plus, Radio, Search, Star, Wind,
} from 'lucide-react';
import { Badge, Button } from '../../components/ui/UIComponents';
import { AirQualityMap, MapControls } from '../../components/maps/MapComponents';
import { Sparkline } from '../../components/charts/ChartComponents';
import { FeatureBackgroundCard } from '../../components/common/FeatureBackgroundCard';
import { PageDemoBanner } from '../../components/common/DemoLabel';
import {
  EmptyPanel, InlineMetric, PageIntro, Panel, SectionTitle, SourceNote, StatCard, StatusBadge,
} from '../../components/common/PageComponents';
import {
  DEMO_CENTER, DEMO_LAST_UPDATED_LABEL, MOCK_HOTSPOTS, MOCK_STATIONS, POLLUTANT_INFO,
  getAQICategoryInfo,
} from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { cn, findNearestStation } from '../../utils/helpers';

export default function CitizenAirQualityMap() {
  const { activeLocation, addSavedLocation, savedLocations } = useApp();
  const nearest = useMemo(() => {
    if (!activeLocation) return { station: MOCK_STATIONS[0], distance: 0 };
    return findNearestStation(activeLocation.lat, activeLocation.lng, MOCK_STATIONS);
  }, [activeLocation]);

  const [filterPollutant, setFilterPollutant] = useState('aqi');
  const [filterCategory, setFilterCategory] = useState('all');
  const [showHotspots, setShowHotspots] = useState(true);
  const [showOnlyOnline, setShowOnlyOnline] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedStation, setSelectedStation] = useState(nearest.station);
  const [toast, setToast] = useState('');

  const filteredStations = useMemo(() => MOCK_STATIONS.filter((station) => {
    const matchesQuery = `${station.name} ${station.area} ${station.address}`.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = filterCategory === 'all' || station.readings.aqiCategory === filterCategory;
    const matchesOnline = !showOnlyOnline || station.status === 'online';
    return matchesQuery && matchesCategory && matchesOnline;
  }), [query, filterCategory, showOnlyOnline]);

  const reading = selectedStation.readings || {};
  const info = getAQICategoryInfo(reading.aqi);
  const alreadySaved = savedLocations.some((location) => location.name === selectedStation.name);

  const trend = [
    { time: '06:00', aqi: Math.round((reading.aqi || 120) * 0.87) },
    { time: '07:00', aqi: Math.round((reading.aqi || 120) * 0.92) },
    { time: '08:00', aqi: Math.round((reading.aqi || 120) * 0.96) },
    { time: '09:00', aqi: reading.aqi || 120 },
    { time: '10:00', aqi: Math.round((reading.aqi || 120) * 1.03) },
  ];

  function saveStation() {
    if (alreadySaved) {
      setToast(`${selectedStation.name} is already in your saved places.`);
      return;
    }
    addSavedLocation({
      name: selectedStation.name,
      address: selectedStation.address,
      lat: selectedStation.lat,
      lng: selectedStation.lng,
    });
    setToast(`${selectedStation.name} added to your saved places.`);
  }

  return (
    <div className="space-y-4">
      <PageDemoBanner />

      <PageIntro
        eyebrow="Explore · station level"
        title="Air quality map"
        description="See which parts of Mumbai are cleaner or more polluted right now. Select a station to compare pollutants and decide whether to save the area for later."
        actions={
          <Button variant="secondary" size="sm" onClick={() => { setSelectedStation(nearest.station); setQuery(''); setFilterCategory('all'); }}>
            <Navigation className="mr-1.5 h-3.5 w-3.5" /> Near {activeLocation?.name || 'me'}
          </Button>
        }
      />

      {toast && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-2.5 text-xs text-green-800">
          <span className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5" /> {toast}</span>
          <button type="button" onClick={() => setToast('')} className="font-medium hover:underline">Dismiss</button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Stations shown" value={`${filteredStations.length}/${MOCK_STATIONS.length}`} icon={Radio} tone="primary" hint="Filtered demo network" />
        <StatCard label="Nearest to you" value={nearest.station.name} icon={MapPin} tone="teal" hint={`${nearest.distance.toFixed(1)} km from ${activeLocation?.name || 'your place'}`} />
        <StatCard label="Worst shown" value={Math.max(...filteredStations.map((station) => station.readings.aqi ?? 0), 0) || '—'} icon={Wind} tone="danger" hint="Highest AQI in the current filter" />
        <StatCard label="Saved places" value={savedLocations.length} icon={Star} tone="warning" hint="Manage them in My Locations" />
      </div>

      <MapControls
        filterPollutant={filterPollutant}
        setFilterPollutant={setFilterPollutant}
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
        showHotspots={showHotspots}
        setShowHotspots={setShowHotspots}
        extra={
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-1.5 text-xs text-slate-600">
              <input type="checkbox" checked={showOnlyOnline} onChange={(event) => setShowOnlyOnline(event.target.checked)} className="h-3.5 w-3.5 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
              Online only
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search station or area"
                aria-label="Search stations"
                className="w-52 rounded-lg border border-slate-300 py-1.5 pl-8 pr-2 text-xs focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500"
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
              showStations
              showHotspots={showHotspots}
              filterPollutant={filterPollutant}
              filterCategory={filterCategory}
              center={DEMO_CENTER}
              zoom={11}
              height="520px"
              windDirection="NE"
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-slate-500">
              <span className="flex items-center gap-1"><Filter className="h-3 w-3" /> Markers show {filterPollutant === 'aqi' ? 'AQI' : POLLUTANT_INFO[filterPollutant]?.name} where available.</span>
              <span>Demo positions · not measured coordinates.</span>
            </div>
          </Panel>

          {selectedStation && (
            <Panel className="mt-3">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700"><MapPin className="h-5 w-5" /></span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-navy-900">{selectedStation.name}</h3>
                      <StatusBadge status={selectedStation.status} />
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">{selectedStation.address} · {selectedStation.area}</p>
                    <p className="mt-1 text-[10px] text-slate-400">Demo snapshot {DEMO_LAST_UPDATED_LABEL}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-[10px] uppercase tracking-wider text-slate-400">AQI</p>
                    <p className="text-3xl font-bold leading-none" style={{ color: info.color }}>{reading.aqi ?? '—'}</p>
                    <p className="mt-0.5 text-[10px]" style={{ color: info.color }}>{info.label}</p>
                  </div>
                  <div className="w-24"><Sparkline data={trend} height={38} color={info.color} /></div>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {Object.entries(POLLUTANT_INFO).map(([key, pollutant]) => (
                  <InlineMetric key={key} label={pollutant.name} value={`${reading[key] ?? '—'} ${pollutant.unit}`} />
                ))}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] text-slate-500">The nearest station is a useful guide, not a measurement at your exact address.</p>
                <Button variant={alreadySaved ? 'success' : 'secondary'} size="sm" onClick={saveStation}>
                  {alreadySaved ? <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" /> : <Plus className="mr-1.5 h-3.5 w-3.5" />}
                  {alreadySaved ? 'Saved place' : 'Save this area'}
                </Button>
              </div>
            </Panel>
          )}
        </div>

        <div className="space-y-4 xl:col-span-4">
          <Panel className="flex h-full flex-col">
            <SectionTitle
              title="Station list"
              description="Sorted by current demo AQI."
              action={<Badge variant="outline">{filteredStations.length}</Badge>}
            />
            <div className="mt-3 max-h-[540px] flex-1 space-y-1.5 overflow-y-auto pr-1">
              {filteredStations
                .slice()
                .sort((a, b) => (b.readings.aqi ?? -1) - (a.readings.aqi ?? -1))
                .map((station) => {
                  const stationInfo = getAQICategoryInfo(station.readings.aqi);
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
                          <span className="h-2 w-2 flex-shrink-0 rounded-full" style={{ backgroundColor: stationInfo.color }} />
                          <span className="truncate text-sm font-medium text-navy-900">{station.name}</span>
                        </span>
                        <span className="font-mono text-sm font-bold" style={{ color: stationInfo.color }}>{station.readings.aqi ?? '—'}</span>
                      </div>
                      <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500">
                        <span>{station.area}</span>
                        <span>{stationInfo.label}</span>
                      </div>
                    </button>
                  );
                })}
              {filteredStations.length === 0 && (
                <EmptyPanel title="No stations match" description="Clear the search or filters to see the full demo network." action={<Button variant="secondary" size="sm" onClick={() => { setQuery(''); setFilterCategory('all'); setShowOnlyOnline(false); }}>Reset filters</Button>} />
              )}
            </div>
          </Panel>

          <Panel className="border-sky-200 bg-sky-50/50">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-sky-900"><Wind className="h-3.5 w-3.5" /> A note on the map</p>
            <p className="mt-1 text-[11px] leading-5 text-sky-800">The schematic view is designed to remain readable if OpenStreetMap tiles are unavailable. Switch to the street map to see the same demo stations over a geographic basemap.</p>
          </Panel>

          <SourceNote>Station values, saved places and map positions are synthetic demo data. No live sensor feed or real-time location tracking is used.</SourceNote>
        </div>
      </div>

      <FeatureBackgroundCard featureKey="citizen-air-map" />
    </div>
  );
}
