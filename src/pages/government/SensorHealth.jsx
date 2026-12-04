// VAYUSETU - Government Sensor & Data Quality

import { useMemo, useState } from 'react';
import {
  Activity, AlertTriangle, CheckCircle2, Clock, Database, Download, Gauge, Radio,
  RefreshCw, Search, SignalLow, SignalZero, Wrench,
} from 'lucide-react';
import { Badge, Button } from '../../components/ui/UIComponents';
import { FeatureBackgroundCard } from '../../components/common/FeatureBackgroundCard';
import { PageDemoBanner } from '../../components/common/DemoLabel';
import {
  EmptyPanel, FilterPills, InfoRow, PageIntro, Panel, ProgressBar, SectionTitle,
  SourceNote, StatCard, StatusBadge,
} from '../../components/common/PageComponents';
import { DEMO_LAST_UPDATED_LABEL, MOCK_SENSOR_HEALTH } from '../../data/mockData';
import { cn, formatDateTime } from '../../utils/helpers';

const STATUS_ICON = { online: Radio, warning: SignalLow, offline: SignalZero };

export default function SensorHealth() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(MOCK_SENSOR_HEALTH.find((station) => station.id === 'STN-08')?.id || MOCK_SENSOR_HEALTH[0].id);
  const [acknowledged, setAcknowledged] = useState([]);
  const [scheduled, setScheduled] = useState([]);
  const [refreshedAt, setRefreshedAt] = useState(null);
  const [exportNotice, setExportNotice] = useState(false);

  const stations = MOCK_SENSOR_HEALTH;

  const filtered = useMemo(() => stations.filter((station) => {
    const matchesStatus = statusFilter === 'all' || station.status === statusFilter;
    const matchesQuery = `${station.name} ${station.area} ${station.id}`.toLowerCase().includes(query.toLowerCase());
    return matchesStatus && matchesQuery;
  }), [stations, statusFilter, query]);

  const selected = stations.find((station) => station.id === selectedId) || filtered[0] || stations[0];

  const stats = useMemo(() => ({
    online: stations.filter((station) => station.status === 'online').length,
    warning: stations.filter((station) => station.status === 'warning').length,
    offline: stations.filter((station) => station.status === 'offline').length,
    avgUptime: (stations.reduce((sum, station) => sum + station.uptime, 0) / stations.length).toFixed(1),
    avgCompleteness: Math.round(stations.reduce((sum, station) => sum + station.completeness, 0) / stations.length),
    stale: stations.filter((station) => station.staleMinutes > 15).length,
  }), [stations]);

  const dataQualityAlerts = stations.filter((station) => station.status !== 'online');
  const SelectedStatusIcon = STATUS_ICON[selected.status] || Radio;
  const isScheduled = scheduled.includes(selected.id);

  return (
    <div className="space-y-4">
      <PageDemoBanner />

      <PageIntro
        eyebrow="Monitoring integrity · network health"
        title="Sensor & data quality"
        description="Check whether the data feeding every other screen can be trusted. Uptime, completeness, freshness and calibration are shown per station, with explicit quality penalties."
        actions={
          <>
            <Button variant="secondary" size="sm" onClick={() => { setRefreshedAt(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })); setExportNotice(false); }}>
              <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> Re-run demo check
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setExportNotice(true)}>
              <Download className="mr-1.5 h-3.5 w-3.5" /> Export summary
            </Button>
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
          <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> Snapshot {DEMO_LAST_UPDATED_LABEL}</span>
          {refreshedAt && <span className="rounded-full bg-green-50 px-2 py-0.5 font-medium text-green-700">Demo check re-run at {refreshedAt}</span>}
        </div>
      </PageIntro>

      {exportNotice && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-xs text-sky-800">
          <span className="flex items-center gap-2"><Download className="h-3.5 w-3.5" /> Demo station-quality summary prepared. This prototype does not download a real file.</span>
          <button type="button" onClick={() => setExportNotice(false)} className="font-medium underline-offset-2 hover:underline">Dismiss</button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <StatCard label="Online" value={`${stats.online}/${stations.length}`} icon={CheckCircle2} tone="success" hint="Reporting within the freshness window" />
        <StatCard label="Warning" value={stats.warning} icon={AlertTriangle} tone="warning" hint="Malad West flatline detected" />
        <StatCard label="Offline" value={stats.offline} icon={SignalZero} tone="danger" hint="Kalyan demonstration station" />
        <StatCard label="Avg uptime" value={`${stats.avgUptime}%`} icon={Activity} tone="sky" hint={`${stats.avgCompleteness}% avg completeness`} />
        <StatCard label="Stale stations" value={stats.stale} icon={Database} tone="neutral" hint="More than 15 minutes without data" />
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <FilterPills
          ariaLabel="Filter stations by health status"
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { value: 'all', label: 'All stations', count: stations.length },
            { value: 'online', label: 'Online', count: stats.online },
            { value: 'warning', label: 'Warning', count: stats.warning },
            { value: 'offline', label: 'Offline', count: stats.offline },
          ]}
        />
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search station, area or ID"
            aria-label="Search stations"
            className="w-full rounded-lg border border-slate-300 py-1.5 pl-8 pr-2 text-xs focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500 sm:w-60"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="p-0 xl:col-span-8">
          <div className="border-b border-slate-100 px-4 py-3">
            <SectionTitle title="Station quality register" description="Select a station to inspect sensor-level status and maintenance." />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-left text-[11px] uppercase tracking-wider text-slate-500">
                  <th className="px-3 py-2.5 font-medium">Station</th>
                  <th className="px-3 py-2.5 font-medium">Health</th>
                  <th className="px-3 py-2.5 font-medium">Uptime</th>
                  <th className="px-3 py-2.5 font-medium">Complete</th>
                  <th className="px-3 py-2.5 font-medium">Freshness</th>
                  <th className="px-3 py-2.5 font-medium">Calibration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((station) => {
                  const Icon = STATUS_ICON[station.status] || Radio;
                  const active = station.id === selected.id;
                  return (
                    <tr
                      key={station.id}
                      onClick={() => setSelectedId(station.id)}
                      className={cn('cursor-pointer transition-colors', active ? 'bg-primary-50/70' : 'hover:bg-slate-50')}
                    >
                      <td className="px-3 py-2.5">
                        <div className="flex items-start gap-2">
                          <Icon className={cn('mt-0.5 h-4 w-4 flex-shrink-0', station.status === 'online' ? 'text-green-600' : station.status === 'warning' ? 'text-amber-500' : 'text-red-500')} />
                          <div>
                            <p className="font-medium text-navy-900">{station.name}</p>
                            <p className="text-[10px] text-slate-500">{station.id} · {station.area}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-2.5"><StatusBadge status={station.health} /></td>
                      <td className="px-3 py-2.5">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-14 overflow-hidden rounded-full bg-slate-200">
                            <div className={cn('h-full rounded-full', station.uptime >= 97 ? 'bg-green-500' : station.uptime >= 90 ? 'bg-amber-500' : 'bg-red-500')} style={{ width: `${station.uptime}%` }} />
                          </div>
                          <span className="font-mono text-[11px] text-slate-600">{station.uptime}%</span>
                        </div>
                      </td>
                      <td className="px-3 py-2.5">
                        <span className={cn('font-mono text-[11px]', station.completeness >= 95 ? 'text-green-700' : station.completeness >= 85 ? 'text-amber-700' : 'text-red-700')}>{station.completeness}%</span>
                      </td>
                      <td className="px-3 py-2.5">
                        <Badge variant={station.staleMinutes > 30 ? 'danger' : station.staleMinutes > 10 ? 'warning' : 'success'}>
                          {station.status === 'offline' ? 'stale' : `${station.staleMinutes} min`}
                        </Badge>
                      </td>
                      <td className="px-3 py-2.5"><StatusBadge status={station.calibrationStatus} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="p-4">
                <EmptyPanel title="No stations match" description="Try a different status filter or search term." />
              </div>
            )}
          </div>
          <div className="border-t border-slate-100 px-4 py-2.5 text-[11px] text-slate-500">
            Health combines reporting status, completeness, freshness and calibration state. Warning and offline stations are not silently dropped.
          </div>
        </Panel>

        <div className="space-y-4 xl:col-span-4">
          <Panel>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className={cn('flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl', selected.status === 'online' ? 'bg-green-50 text-green-700' : selected.status === 'warning' ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700')}>
                  <SelectedStatusIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-navy-900">{selected.name}</h3>
                  <p className="text-[11px] text-slate-500">{selected.id} · {selected.area}</p>
                </div>
              </div>
              <StatusBadge status={selected.health} />
            </div>

            <p className="mt-2 text-[11px] text-slate-500">{selected.address}</p>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-slate-50 p-2.5">
                <p className="text-[10px] uppercase tracking-wider text-slate-500">Uptime</p>
                <p className="mt-0.5 text-lg font-semibold text-navy-900">{selected.uptime}%</p>
              </div>
              <div className="rounded-lg bg-slate-50 p-2.5">
                <p className="text-[10px] uppercase tracking-wider text-slate-500">Completeness</p>
                <p className="mt-0.5 text-lg font-semibold text-navy-900">{selected.completeness}%</p>
              </div>
              <div className="rounded-lg bg-slate-50 p-2.5">
                <p className="text-[10px] uppercase tracking-wider text-slate-500">Missing readings</p>
                <p className="mt-0.5 text-lg font-semibold text-navy-900">{selected.missingReadings}</p>
              </div>
              <div className="rounded-lg bg-slate-50 p-2.5">
                <p className="text-[10px] uppercase tracking-wider text-slate-500">Freshness</p>
                <p className="mt-0.5 text-sm font-semibold text-navy-900">{selected.dataFreshness}</p>
              </div>
            </div>

            <div className="mt-3 border-t border-slate-100 pt-2">
              <InfoRow label="Last demo reading" value={formatDateTime(selected.lastUpdated)} />
              <InfoRow label="Last calibration" value={selected.lastCalibration} />
              <InfoRow label="Next calibration" value={selected.nextCalibration} />
            </div>

            <div className="mt-3">
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">Sensor modules</p>
              <div className="grid grid-cols-2 gap-1.5">
                {selected.sensors.map((sensor) => (
                  <div key={sensor.type} className="flex items-center justify-between rounded-lg border border-slate-200 px-2 py-1.5">
                    <span className="text-xs font-medium text-navy-800">{sensor.type}</span>
                    <Badge variant={sensor.status === 'normal' ? 'success' : sensor.status === 'warning' ? 'warning' : 'danger'}>
                      {sensor.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            <Button
              variant={isScheduled ? 'success' : 'secondary'}
              size="sm"
              className="mt-3 w-full"
              onClick={() => setScheduled((prev) => (prev.includes(selected.id) ? prev.filter((id) => id !== selected.id) : [...prev, selected.id]))}
            >
              {isScheduled ? <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" /> : <Wrench className="mr-1.5 h-3.5 w-3.5" />}
              {isScheduled ? 'Maintenance visit scheduled (demo)' : 'Schedule maintenance visit'}
            </Button>
            <SourceNote className="mt-2">Scheduling updates only local prototype state. No work order or official request is created.</SourceNote>
          </Panel>

          <Panel>
            <SectionTitle
              title="Data quality alerts"
              description="Stations that need a human check before their values are used confidently."
              action={<Badge variant="warning">{dataQualityAlerts.length} open</Badge>}
            />
            <div className="mt-3 space-y-2">
              {dataQualityAlerts.map((station) => {
                const isAck = acknowledged.includes(station.id);
                return (
                  <div key={station.id} className={cn('rounded-lg border p-2.5', isAck ? 'border-slate-200 bg-slate-50' : station.status === 'offline' ? 'border-red-200 bg-red-50/60' : 'border-amber-200 bg-amber-50/60')}>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className={cn('mt-0.5 h-3.5 w-3.5 flex-shrink-0', station.status === 'offline' ? 'text-red-600' : 'text-amber-600')} />
                        <div>
                          <p className="text-xs font-medium text-navy-900">{station.name}</p>
                          <p className="mt-0.5 text-[10px] leading-4 text-slate-600">
                            {station.status === 'offline'
                              ? 'No data received. Values excluded from city aggregates.'
                              : 'Possible flatline / delayed readings. Treat recent values with caution.'}
                          </p>
                        </div>
                      </div>
                      <Badge variant={isAck ? 'outline' : 'danger'}>{isAck ? 'ack' : station.health}</Badge>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAcknowledged((prev) => (prev.includes(station.id) ? prev.filter((id) => id !== station.id) : [...prev, station.id]))}
                      className="mt-2 text-[10px] font-semibold text-primary-700 hover:text-primary-800"
                    >
                      {isAck ? 'Reopen alert' : 'Acknowledge for review →'}
                    </button>
                  </div>
                );
              })}
              {dataQualityAlerts.length === 0 && <EmptyPanel title="No open alerts" description="Every station is inside the demo freshness window." />}
            </div>
          </Panel>
        </div>
      </div>

      <Panel>
        <SectionTitle title="How the quality score is assembled" description="A transparent, rule-based check rather than an unexplained model." />
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Activity, title: 'Uptime', text: 'Share of scheduled samples actually received in the demo window.' },
            { icon: Database, title: 'Completeness', text: 'Proportion of expected pollutant readings that are present.' },
            { icon: Clock, title: 'Freshness', text: 'Delay since the last reading, with stale values flagged separately.' },
            { icon: Gauge, title: 'Calibration', text: 'Whether the next scheduled calibration is current, due or overdue.' },
          ].map((item) => (
            <div key={item.title} className="rounded-lg bg-slate-50 p-3">
              <item.icon className="h-4 w-4 text-primary-700" />
              <p className="mt-2 text-xs font-semibold text-navy-900">{item.title}</p>
              <p className="mt-1 text-[11px] leading-5 text-slate-500">{item.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-lg border border-slate-200 p-3">
          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <span>Network completeness (demo average)</span>
            <span className="font-semibold text-navy-900">{stats.avgCompleteness}%</span>
          </div>
          <ProgressBar value={stats.avgCompleteness} tone={stats.avgCompleteness >= 95 ? 'success' : 'warning'} className="mt-1.5" />
        </div>
        <SourceNote className="mt-3">All station health values are synthetic. Acknowledge and schedule actions are local interface demonstrations only.</SourceNote>
      </Panel>

      <FeatureBackgroundCard featureKey="gov-sensor-quality" />
    </div>
  );
}
