// VAYUSETU - Citizen My Locations

import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Bookmark, CheckCircle2, MapPin, Plus, Star, Trash2, TrendingDown, TrendingUp,
} from 'lucide-react';
import { Badge, Button, Input, Modal } from '../../components/ui/UIComponents';
import { HorizontalRankChart } from '../../components/charts/ChartComponents';
import { FeatureBackgroundCard } from '../../components/common/FeatureBackgroundCard';
import { PageDemoBanner } from '../../components/common/DemoLabel';
import {
  EmptyPanel, InlineMetric, PageIntro, Panel, SectionTitle, SourceNote, StatCard,
} from '../../components/common/PageComponents';
import { MOCK_STATIONS, MUMBAI_LOCATION_SUGGESTIONS, getAQICategoryInfo } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { cn, findNearestStation } from '../../utils/helpers';

export default function MyLocations() {
  const {
    savedLocations, addSavedLocation, removeSavedLocation, updateSavedLocation,
    activeLocationIndex, setActiveLocation,
  } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [suggestionIndex, setSuggestionIndex] = useState(0);
  const [customName, setCustomName] = useState('');
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const enriched = useMemo(() => savedLocations.map((location) => {
    const nearest = findNearestStation(location.lat, location.lng, MOCK_STATIONS);
    return { ...location, station: nearest.station, distance: nearest.distance, aqi: nearest.station.readings.aqi };
  }), [savedLocations]);

  const withAqi = enriched.filter((location) => location.aqi !== null && location.aqi !== undefined);
  const cleanest = withAqi.slice().sort((a, b) => a.aqi - b.aqi)[0];
  const worst = withAqi.slice().sort((a, b) => b.aqi - a.aqi)[0];
  const defaultLocation = savedLocations.find((location) => location.isDefault) || savedLocations[0];

  const availableSuggestions = MUMBAI_LOCATION_SUGGESTIONS.filter(
    (suggestion) => !savedLocations.some((location) => location.address === suggestion.address)
  );
  const selectedSuggestion = availableSuggestions[suggestionIndex] || availableSuggestions[0];

  function openModal() {
    setSuggestionIndex(0);
    setCustomName('');
    setError('');
    setIsOpen(true);
  }

  function addLocation() {
    if (!selectedSuggestion) {
      setError('All demo suggestions are already saved. Add a different place later.');
      return;
    }
    if (savedLocations.length >= 8) {
      setError('The prototype keeps up to 8 saved places. Remove one before adding another.');
      return;
    }
    addSavedLocation({
      name: customName.trim() || selectedSuggestion.name,
      address: selectedSuggestion.address,
      lat: selectedSuggestion.lat,
      lng: selectedSuggestion.lng,
    });
    setToast(`${customName.trim() || selectedSuggestion.name} added to your saved places.`);
    setIsOpen(false);
  }

  function makeDefault(id) {
    savedLocations.forEach((location) => updateSavedLocation(location.id, { isDefault: location.id === id }));
    setToast('Default saved place updated.');
  }

  function removeLocation(location) {
    removeSavedLocation(location.id);
    if (activeLocationIndex >= savedLocations.length - 1) setActiveLocation(Math.max(0, savedLocations.length - 2));
    setToast(`${location.name} removed from saved places.`);
  }

  return (
    <div className="space-y-4">
      <PageDemoBanner />

      <PageIntro
        eyebrow="Saved places · compare your routine"
        title="My locations"
        description="Keep the places that matter — home, work, college — and compare the nearest demonstration reading for each. Saved places are kept in this browser for the prototype."
        actions={<Button size="sm" onClick={openModal}><Plus className="mr-1.5 h-4 w-4" /> Add location</Button>}
      />

      {toast && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-2.5 text-xs text-green-800">
          <span className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5" /> {toast}</span>
          <button type="button" onClick={() => setToast('')} className="font-medium hover:underline">Dismiss</button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Saved places" value={savedLocations.length} icon={Bookmark} tone="primary" hint="Stored locally in this browser" />
        <StatCard label="Default place" value={defaultLocation?.name || '—'} icon={Star} tone="warning" hint={defaultLocation?.address || 'Add a place'} />
        <StatCard label="Cleanest nearby" value={cleanest ? cleanest.aqi : '—'} icon={TrendingDown} tone="success" hint={cleanest ? `${cleanest.name} · ${cleanest.station.name}` : 'No reading'} />
        <StatCard label="Highest nearby" value={worst ? worst.aqi : '—'} icon={TrendingUp} tone="danger" hint={worst ? `${worst.name} · ${worst.station.name}` : 'No reading'} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="space-y-3 xl:col-span-8">
          {enriched.map((location, index) => {
            const info = getAQICategoryInfo(location.aqi);
            const isActive = index === activeLocationIndex;
            return (
              <Panel key={location.id} className={cn('p-4', isActive && 'border-primary-300 ring-1 ring-primary-200')}>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: `${info.color}16`, color: info.color }}>
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-semibold text-navy-900">{location.name}</h3>
                        {location.isDefault && <Badge variant="warning">Default</Badge>}
                        {isActive && <Badge variant="primary">Showing now</Badge>}
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-500">{location.address}</p>
                      <p className="mt-1 text-[10px] text-slate-400">Nearest demo station {location.station.name} · {location.distance.toFixed(1)} km</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                    <div className="text-right">
                      <p className="text-[10px] uppercase tracking-wider text-slate-400">Nearby AQI</p>
                      <p className="text-2xl font-bold leading-none" style={{ color: info.color }}>{location.aqi ?? '—'}</p>
                      <p className="text-[10px]" style={{ color: info.color }}>{info.label}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-2.5">
                  <Button variant={isActive ? 'success' : 'secondary'} size="sm" onClick={() => { setActiveLocation(index); setToast(`Showing air near ${location.name}.`); }}>
                    {isActive ? <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" /> : <MapPin className="mr-1.5 h-3.5 w-3.5" />}
                    {isActive ? 'Currently showing' : 'Use this place'}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => makeDefault(location.id)} disabled={location.isDefault}>
                    <Star className="mr-1.5 h-3.5 w-3.5" /> {location.isDefault ? 'Default place' : 'Make default'}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => removeLocation(location)} disabled={savedLocations.length <= 1} className="ml-auto text-red-600 hover:bg-red-50">
                    <Trash2 className="mr-1.5 h-3.5 w-3.5" /> Remove
                  </Button>
                </div>
              </Panel>
            );
          })}

          {savedLocations.length === 0 && (
            <EmptyPanel icon={Bookmark} title="No saved places yet" description="Add home, work or another place to compare nearby readings." action={<Button size="sm" onClick={openModal}><Plus className="h-3.5 w-3.5" /> Add your first place</Button>} />
          )}
        </div>

        <div className="space-y-4 xl:col-span-4">
          <Panel>
            <SectionTitle title="Compare nearby AQI" description="Nearest demonstration station for each saved place." />
            <div className="mt-2">
              {enriched.length > 0 ? (
                <HorizontalRankChart
                  data={enriched.map((location) => ({ name: location.name, aqi: location.aqi ?? 0 }))}
                  dataKey="aqi"
                  nameKey="name"
                  height={Math.max(150, enriched.length * 42)}
                  tooltipName="Nearby AQI"
                  colorByValue={(entry) => getAQICategoryInfo(entry.aqi).color}
                />
              ) : (
                <p className="rounded-lg border border-dashed border-slate-200 px-3 py-8 text-center text-xs text-slate-500">Add a place to see a comparison.</p>
              )}
            </div>
          </Panel>

          <Panel>
            <SectionTitle title="How comparison works" description="Keep the interpretation simple." />
            <div className="mt-2 grid grid-cols-1 gap-2">
              <InlineMetric label="Reading source" value="Nearest demo station" />
              <InlineMetric label="Distance" value="Straight-line estimate" />
              <InlineMetric label="Stored where" value="This browser only" />
            </div>
            <p className="mt-2 text-[10px] leading-4 text-slate-500">A nearby station is not a measurement at your address. Distances and readings are synthetic.</p>
            <Link to="/citizen/air-map" className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-primary-700 hover:text-primary-800">Explore on the map <ArrowRight className="h-3 w-3" /></Link>
          </Panel>

          <SourceNote>Saved places and profile choices are stored in localStorage for this prototype. No account or server storage is used.</SourceNote>
        </div>
      </div>

      <FeatureBackgroundCard featureKey="citizen-locations" />

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Add a saved place" size="md">
        <div className="space-y-3">
          {availableSuggestions.length > 0 ? (
            <>
              <div>
                <label htmlFor="add-location" className="mb-1 block text-xs font-medium text-slate-700">Choose a demo location</label>
                <select
                  id="add-location"
                  value={suggestionIndex}
                  onChange={(event) => setSuggestionIndex(Number(event.target.value))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  {availableSuggestions.map((suggestion, index) => (
                    <option key={suggestion.address} value={index}>{suggestion.name} — {suggestion.address}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="add-name" className="mb-1 block text-xs font-medium text-slate-700">Label (optional)</label>
                <Input id="add-name" value={customName} onChange={(event) => setCustomName(event.target.value)} placeholder={selectedSuggestion?.name || 'e.g. Home, Work, Gym'} maxLength={24} />
              </div>
              {selectedSuggestion && (
                <div className="rounded-lg bg-slate-50 p-2.5 text-[11px] text-slate-600">
                  <p className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {selectedSuggestion.address}</p>
                  <p className="mt-0.5 text-[10px] text-slate-400">Coordinates are demonstration positions, not a geocoded address.</p>
                </div>
              )}
            </>
          ) : (
            <p className="rounded-lg border border-dashed border-slate-200 p-3 text-xs text-slate-500">All demo suggestions are already saved. Remove a place to add it again.</p>
          )}
          {error && <p className="text-[11px] font-medium text-red-600">{error}</p>}
          <div className="flex justify-end gap-2 pt-1">
            <Button variant="secondary" size="sm" onClick={() => setIsOpen(false)}>Cancel</Button>
            <Button size="sm" onClick={addLocation} disabled={!availableSuggestions.length}><Plus className="mr-1.5 h-3.5 w-3.5" /> Add place</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
