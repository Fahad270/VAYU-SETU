// VAYUSETU - Map components.
// The prototype ships with two views:
//   1. A Leaflet + OpenStreetMap view when tiles are available.
//   2. A self-contained schematic map that works offline and still supports
//      station and hotspot selection. Demo markers are never live positions.

import { useEffect, useMemo, useState } from 'react';
import { Circle, CircleMarker, MapContainer, Popup, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Crosshair, Layers, Map as MapIcon, Wind } from 'lucide-react';
import { cn, getAQIColor } from '../../utils/helpers';
import { getAQICategoryInfo } from '../../data/mockData';

export function getMarkerColor(aqi) {
  return getAQIColor(aqi);
}

export function getMarkerIcon(aqi, size = 14) {
  const color = getMarkerColor(aqi);
  return L.divIcon({
    className: 'vayusetu-marker',
    html: `<div style="width:${size * 2}px;height:${size * 2}px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 2px 10px rgba(15,23,42,.35);display:flex;align-items:center;justify-content:center;color:white;font-size:${Math.max(8, size * 0.72)}px;font-weight:700;">${aqi ?? ''}</div>`,
    iconSize: [size * 2, size * 2],
    iconAnchor: [size, size],
  });
}

const SEVERITY_COLOR = { critical: '#dc2626', high: '#f97316', medium: '#eab308', low: '#22c55e' };

export function MapLegend({ className, showHotspots = false }) {
  const items = [
    { label: 'Good', color: '#22c55e' },
    { label: 'Moderate', color: '#eab308' },
    { label: 'Sensitive', color: '#f97316' },
    { label: 'Unhealthy', color: '#ef4444' },
    { label: 'Very unhealthy', color: '#a855f7' },
  ];
  return (
    <div className={cn('rounded-lg border border-white/60 bg-white/95 px-2.5 py-2 shadow-sm backdrop-blur', className)}>
      <p className="mb-1 text-[9px] font-semibold uppercase tracking-wider text-slate-500">AQI colour scale</p>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item) => (
          <span key={item.label} className="flex items-center gap-1 text-[10px] text-slate-600">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
            {item.label}
          </span>
        ))}
        {showHotspots && (
          <span className="flex items-center gap-1 text-[10px] text-slate-600">
            <span className="h-2 w-2 rounded-full border-2 border-red-500 bg-red-100" />
            Hotspot zone
          </span>
        )}
      </div>
    </div>
  );
}

function project(lat, lng, bounds) {
  const x = ((lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * 100;
  const y = ((bounds.maxLat - lat) / (bounds.maxLat - bounds.minLat)) * 100;
  return { x: Math.min(96, Math.max(4, x)), y: Math.min(94, Math.max(6, y)) };
}

function buildBounds(stations, hotspots) {
  const points = [...stations, ...hotspots].filter((p) => Number.isFinite(p.lat) && Number.isFinite(p.lng));
  if (!points.length) return { minLat: 18.9, maxLat: 19.28, minLng: 72.78, maxLng: 73.18 };
  const lats = points.map((p) => p.lat);
  const lngs = points.map((p) => p.lng);
  const padLat = Math.max(0.015, (Math.max(...lats) - Math.min(...lats)) * 0.08);
  const padLng = Math.max(0.015, (Math.max(...lngs) - Math.min(...lngs)) * 0.08);
  return {
    minLat: Math.min(...lats) - padLat,
    maxLat: Math.max(...lats) + padLat,
    minLng: Math.min(...lngs) - padLng,
    maxLng: Math.max(...lngs) + padLng,
  };
}

export function SchematicMap({
  stations = [],
  hotspots = [],
  selectedStation,
  selectedHotspot,
  onStationClick,
  onHotspotClick,
  showStations = true,
  showHotspots = true,
  filterPollutant = 'aqi',
  filterCategory = 'all',
  showLegend = true,
  height = '520px',
  className,
  windDirection,
}) {
  const bounds = useMemo(() => buildBounds(stations, hotspots), [stations, hotspots]);
  const [hovered, setHovered] = useState(null);
  const visibleStations = stations.filter((station) => {
    const reading = station.readings || {};
    if (!showStations) return false;
    if (filterCategory !== 'all' && reading.aqiCategory !== filterCategory) return false;
    if (filterPollutant !== 'aqi' && (reading[filterPollutant] === null || reading[filterPollutant] === undefined)) return false;
    return true;
  });

  return (
    <div className={cn('relative overflow-hidden rounded-xl border border-slate-200 bg-[#e8f4f8]', className)} style={{ height }}>
      {/* Stylised Mumbai land / creek shapes. This is a schematic, not a geographic basemap. */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="sea" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#cffafe" />
          </linearGradient>
          <linearGradient id="land" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#ecfdf5" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#sea)" />
        <path d="M0 18 L18 14 L26 24 L35 28 L47 20 L55 24 L57 36 L49 44 L40 46 L35 58 L27 70 L22 88 L10 100 L0 100 Z" fill="url(#land)" stroke="#cbd5e1" strokeWidth="0.4" />
        <path d="M57 20 L70 16 L82 22 L88 34 L82 44 L70 46 L62 40 L57 32 Z" fill="url(#land)" stroke="#cbd5e1" strokeWidth="0.4" />
        <path d="M56 52 L70 50 L82 58 L88 72 L79 88 L64 94 L54 82 L50 66 Z" fill="url(#land)" stroke="#cbd5e1" strokeWidth="0.4" />
        <path d="M35 46 L49 44 L55 52 L50 66 L40 70 L34 60 Z" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="0.4" />
        <path d="M46 20 C50 30 52 40 50 50" fill="none" stroke="#bae6fd" strokeWidth="1.1" strokeLinecap="round" />
        <path d="M27 70 C34 66 40 60 40 50" fill="none" stroke="#bae6fd" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M62 40 C68 42 73 44 80 46" fill="none" stroke="#bae6fd" strokeWidth="1" strokeLinecap="round" />
        <g fill="#94a3b8" fontSize="2.2" fontWeight="600" fontFamily="Inter, sans-serif">
          <text x="9" y="34">South Mumbai</text>
          <text x="10" y="55">Western Suburbs</text>
          <text x="39" y="60">Central</text>
          <text x="60" y="30">Eastern Suburbs</text>
          <text x="62" y="66">Thane</text>
          <text x="66" y="86">Navi Mumbai</text>
        </g>
        <g stroke="#dbeafe" strokeWidth="0.35" fill="none">
          <path d="M4 44 L30 40 L50 46 L66 42" />
          <path d="M8 62 L26 58 L44 60 L58 56" />
          <path d="M18 76 L36 74 L52 78" />
        </g>
      </svg>

      <div className="pointer-events-none absolute left-3 top-3 rounded-md bg-white/90 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-600 shadow-sm backdrop-blur">
        Schematic city view
        <span className="ml-1 font-normal normal-case tracking-normal text-slate-400">· demo positions</span>
      </div>

      {windDirection && (
        <div className="pointer-events-none absolute right-3 top-3 flex items-center gap-1.5 rounded-md bg-white/90 px-2 py-1 text-[10px] font-medium text-slate-600 shadow-sm backdrop-blur">
          <Wind className="h-3.5 w-3.5 text-sky-600" /> Wind from {windDirection}
        </div>
      )}

      {showHotspots && hotspots.map((hotspot) => {
        const point = project(hotspot.lat, hotspot.lng, bounds);
        const color = SEVERITY_COLOR[hotspot.severity] || '#f97316';
        const active = selectedHotspot?.id === hotspot.id;
        return (
          <button
            key={hotspot.id}
            type="button"
            onClick={() => onHotspotClick?.(hotspot)}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2"
            style={{
              left: `${point.x}%`,
              top: `${point.y}%`,
              width: active ? 74 : 58,
              height: active ? 74 : 58,
              borderColor: color,
              background: `${color}22`,
              boxShadow: active ? `0 0 0 5px ${color}22` : undefined,
            }}
            aria-label={`Hotspot ${hotspot.name}, AQI ${hotspot.aqi}`}
            title={`${hotspot.name} · AQI ${hotspot.aqi}`}
          >
            <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ backgroundColor: color }} />
          </button>
        );
      })}

      {visibleStations.map((station) => {
        const point = project(station.lat, station.lng, bounds);
        const reading = station.readings || {};
        const value = filterPollutant === 'aqi' ? reading.aqi : reading[filterPollutant];
        const color = getMarkerColor(reading.aqi);
        const active = selectedStation?.id === station.id;
        const label = filterPollutant === 'aqi' ? reading.aqi : value;
        return (
          <button
            key={station.id}
            type="button"
            onClick={() => onStationClick?.(station)}
            onMouseEnter={() => setHovered(station.id)}
            onMouseLeave={() => setHovered(null)}
            className={cn('absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white font-bold text-white shadow-lg transition-transform focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2', active ? 'z-20 scale-125' : 'z-10 hover:scale-110')}
            style={{
              left: `${point.x}%`,
              top: `${point.y}%`,
              width: 34,
              height: 34,
              backgroundColor: color,
              opacity: station.status === 'offline' ? 0.55 : 1,
            }}
            aria-label={`${station.name}, AQI ${reading.aqi ?? 'unavailable'}`}
            aria-pressed={active}
          >
            <span className="text-[10px] leading-none">{label ?? '–'}</span>
            {active && <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-white/50" />}
          </button>
        );
      })}

      {(hovered || selectedStation) && (
        <div className="pointer-events-none absolute bottom-3 right-3 z-30 w-56 rounded-lg border border-slate-200 bg-white/95 p-3 text-xs shadow-lg backdrop-blur">
          {(() => {
            const station = selectedStation || visibleStations.find((s) => s.id === hovered);
            if (!station) return null;
            const reading = station.readings || {};
            const category = getAQICategoryInfo(reading.aqi);
            return (
              <>
                <p className="font-semibold text-navy-900">{station.name}</p>
                <p className="mt-0.5 text-[10px] text-slate-500">{station.area} · {station.status}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500">AQI</span>
                  <span className="font-mono text-lg font-bold" style={{ color: category.color }}>{reading.aqi ?? '–'}</span>
                </div>
                <p className="text-[10px]" style={{ color: category.color }}>{category.label}</p>
              </>
            );
          })()}
        </div>
      )}

      {showLegend && <MapLegend showHotspots={showHotspots} className="absolute bottom-3 left-3 z-20 max-w-[calc(100%-1.5rem)]" />}
    </div>
  );
}

function FlyToSelection({ selectedStation, selectedHotspot }) {
  const map = useMap();
  const lat = selectedStation?.lat ?? selectedHotspot?.lat;
  const lng = selectedStation?.lng ?? selectedHotspot?.lng;
  useEffect(() => {
    if (Number.isFinite(lat) && Number.isFinite(lng)) {
      map.flyTo([lat, lng], Math.max(map.getZoom(), 13), { duration: 0.7 });
    }
  }, [lat, lng, map]);
  return null;
}

export function LeafletMap({
  stations = [],
  hotspots = [],
  selectedStation,
  selectedHotspot,
  onStationClick,
  onHotspotClick,
  showStations = true,
  showHotspots = true,
  filterCategory = 'all',
  showLegend = true,
  center = [19.076, 72.8777],
  zoom = 11,
  height = '520px',
  className,
  onTileError,
}) {
  const visibleStations = stations.filter((station) => {
    const reading = station.readings || {};
    if (!showStations) return false;
    if (filterCategory !== 'all' && reading.aqiCategory !== filterCategory) return false;
    return true;
  });

  return (
    <div className={cn('relative overflow-hidden rounded-xl border border-slate-200', className)} style={{ height }}>
      <MapContainer center={center} zoom={zoom} scrollWheelZoom className="h-full w-full" style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
          eventHandlers={{ tileerror: onTileError }}
        />
        <FlyToSelection selectedStation={selectedStation} selectedHotspot={selectedHotspot} />
        {showHotspots && hotspots.map((hotspot) => (
          <Circle
            key={`zone-${hotspot.id}`}
            center={[hotspot.lat, hotspot.lng]}
            radius={hotspot.radius * 1000}
            eventHandlers={{ click: () => onHotspotClick?.(hotspot) }}
            pathOptions={{
              color: SEVERITY_COLOR[hotspot.severity] || '#f97316',
              fillColor: SEVERITY_COLOR[hotspot.severity] || '#f97316',
              fillOpacity: 0.14,
              weight: selectedHotspot?.id === hotspot.id ? 3 : 2,
              dashArray: selectedHotspot?.id === hotspot.id ? undefined : '6 5',
            }}
          />
        ))}
        {visibleStations.map((station) => {
          const reading = station.readings || {};
          return (
            <CircleMarker
              key={station.id}
              center={[station.lat, station.lng]}
              radius={selectedStation?.id === station.id ? 15 : 10}
              eventHandlers={{ click: () => onStationClick?.(station) }}
              pathOptions={{
                color: 'white',
                weight: 3,
                fillColor: getMarkerColor(reading.aqi),
                fillOpacity: station.status === 'offline' ? 0.4 : 0.95,
              }}
            >
              <Popup>
                <div className="min-w-[200px] p-0.5">
                  <p className="text-sm font-semibold text-slate-900">{station.name}</p>
                  <p className="text-[11px] text-slate-500">{station.area} · {station.status}</p>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="text-slate-500">AQI</span>
                    <span className="font-mono text-base font-bold" style={{ color: getMarkerColor(reading.aqi) }}>{reading.aqi ?? '–'}</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs">
                    <span className="text-slate-500">PM2.5</span>
                    <span className="font-mono">{reading.pm25 ?? '–'} µg/m³</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onStationClick?.(station)}
                    className="mt-2 w-full rounded-md bg-green-600 px-2 py-1.5 text-xs font-medium text-white hover:bg-green-700"
                  >
                    View station details
                  </button>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
      {showLegend && <MapLegend showHotspots={showHotspots} className="absolute bottom-3 left-3 z-[500] max-w-[calc(100%-1.5rem)]" />}
    </div>
  );
}

export function AirQualityMap({
  stations = [],
  hotspots = [],
  selectedStation,
  selectedHotspot,
  onStationClick,
  onHotspotClick,
  showStations = true,
  showHotspots = true,
  filterPollutant = 'aqi',
  filterCategory = 'all',
  showLegend = true,
  height = '520px',
  className,
  center = [19.076, 72.8777],
  zoom = 11,
  initialMode = 'schematic',
  windDirection,
}) {
  const [mode, setMode] = useState(initialMode);
  const [tileFailed, setTileFailed] = useState(false);

  return (
    <div className={cn('relative', className)}>
      <div className="absolute right-3 top-3 z-[600] flex items-center gap-1 rounded-lg border border-slate-200 bg-white/95 p-1 shadow-sm backdrop-blur">
        <button
          type="button"
          onClick={() => setMode('schematic')}
          className={cn('inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-medium transition-colors', mode === 'schematic' ? 'bg-primary-600 text-white' : 'text-slate-600 hover:bg-slate-100')}
          aria-pressed={mode === 'schematic'}
        >
          <Crosshair className="h-3 w-3" /> Schematic
        </button>
        <button
          type="button"
          onClick={() => setMode('street')}
          className={cn('inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-medium transition-colors', mode === 'street' ? 'bg-primary-600 text-white' : 'text-slate-600 hover:bg-slate-100')}
          aria-pressed={mode === 'street'}
        >
          <MapIcon className="h-3 w-3" /> Street map
        </button>
      </div>

      {mode === 'street' && !tileFailed ? (
        <LeafletMap
          stations={stations}
          hotspots={hotspots}
          selectedStation={selectedStation}
          selectedHotspot={selectedHotspot}
          onStationClick={onStationClick}
          onHotspotClick={onHotspotClick}
          showStations={showStations}
          showHotspots={showHotspots}
          filterCategory={filterCategory}
          showLegend={showLegend}
          center={center}
          zoom={zoom}
          height={height}
          onTileError={() => setTileFailed(true)}
        />
      ) : (
        <>
          <SchematicMap
            stations={stations}
            hotspots={hotspots}
            selectedStation={selectedStation}
            selectedHotspot={selectedHotspot}
            onStationClick={onStationClick}
            onHotspotClick={onHotspotClick}
            showStations={showStations}
            showHotspots={showHotspots}
            filterPollutant={filterPollutant}
            filterCategory={filterCategory}
            showLegend={showLegend}
            height={height}
            windDirection={windDirection}
          />
          {(tileFailed || mode === 'schematic') && (
            <div className="pointer-events-none absolute left-3 top-12 z-20 flex max-w-[15rem] items-start gap-1.5 rounded-md bg-white/90 px-2 py-1.5 text-[10px] leading-4 text-slate-500 shadow-sm backdrop-blur">
              <Layers className="mt-0.5 h-3 w-3 flex-shrink-0 text-slate-400" />
              {tileFailed ? 'Street tiles could not load. Showing the offline schematic view.' : 'Station positions are schematic demo positions, not measured coordinates.'}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export function MapControls({
  filterPollutant,
  setFilterPollutant,
  filterCategory,
  setFilterCategory,
  showHeatmap,
  setShowHeatmap,
  showHotspots,
  setShowHotspots,
  extra,
}) {
  const pollutants = [
    { value: 'aqi', label: 'AQI' },
    { value: 'pm25', label: 'PM2.5' },
    { value: 'pm10', label: 'PM10' },
    { value: 'no2', label: 'NO₂' },
    { value: 'so2', label: 'SO₂' },
    { value: 'co', label: 'CO' },
    { value: 'o3', label: 'O₃' },
  ];
  const categories = [
    { value: 'all', label: 'All categories' },
    { value: 'good', label: 'Good' },
    { value: 'moderate', label: 'Moderate' },
    { value: 'unhealthy-sensitive', label: 'Unhealthy for sensitive groups' },
    { value: 'unhealthy', label: 'Unhealthy' },
    { value: 'very-unhealthy', label: 'Very unhealthy' },
    { value: 'hazardous', label: 'Hazardous' },
  ];

  return (
    <div className="flex flex-wrap items-end gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <label className="text-xs font-medium text-slate-600">
        Pollutant
        <select value={filterPollutant} onChange={(event) => setFilterPollutant(event.target.value)} className="mt-1 block w-36 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500">
          {pollutants.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
        </select>
      </label>
      <label className="text-xs font-medium text-slate-600">
        AQI category
        <select value={filterCategory} onChange={(event) => setFilterCategory(event.target.value)} className="mt-1 block w-48 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500">
          {categories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
      </label>
      {setShowHeatmap && (
        <label className="flex items-center gap-1.5 pb-1.5 text-xs text-slate-600">
          <input type="checkbox" checked={showHeatmap} onChange={(event) => setShowHeatmap(event.target.checked)} className="h-3.5 w-3.5 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
          Heat overlay
        </label>
      )}
      {setShowHotspots && (
        <label className="flex items-center gap-1.5 pb-1.5 text-xs text-slate-600">
          <input type="checkbox" checked={showHotspots} onChange={(event) => setShowHotspots(event.target.checked)} className="h-3.5 w-3.5 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
          Hotspot zones
        </label>
      )}
      {extra && <div className="ml-auto">{extra}</div>}
    </div>
  );
}
