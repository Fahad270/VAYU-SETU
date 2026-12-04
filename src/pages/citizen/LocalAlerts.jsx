// VAYUSETU - Citizen Local Alerts

import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle, ArrowRight, Bell, CheckCircle2, Clock, Info, MapPin, ShieldAlert,
} from 'lucide-react';
import { Badge, Button, Toggle } from '../../components/ui/UIComponents';
import { FeatureBackgroundCard } from '../../components/common/FeatureBackgroundCard';
import { PageDemoBanner } from '../../components/common/DemoLabel';
import {
  CategoryPill, EmptyPanel, FilterPills, InlineMetric, PageIntro, Panel, SectionTitle,
  SourceNote, StatCard, StatusBadge,
} from '../../components/common/PageComponents';
import { MOCK_ALERT_HISTORY, MOCK_ALERTS } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { cn, formatDateTime, getTimeAgo } from '../../utils/helpers';

const SEVERITY_VARIANT = { critical: 'danger', high: 'warning', moderate: 'info', info: 'default' };

export default function LocalAlerts() {
  const { activeLocation } = useApp();
  const [alerts, setAlerts] = useState(() => MOCK_ALERTS.map((alert) => ({ ...alert, read: false })));
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(MOCK_ALERTS[0].id);
  const [notifyEnabled, setNotifyEnabled] = useState(true);
  const [toast, setToast] = useState('');

  const selected = alerts.find((alert) => alert.id === selectedId) || alerts[0];
  const unread = alerts.filter((alert) => !alert.read).length;

  const filtered = useMemo(() => alerts.filter((alert) => filter === 'all' || alert.severity === filter), [alerts, filter]);

  function markRead(id, read) {
    setAlerts((prev) => prev.map((alert) => (alert.id === id ? { ...alert, read } : alert)));
  }

  function markAllRead() {
    setAlerts((prev) => prev.map((alert) => ({ ...alert, read: true })));
    setToast('All demo alerts marked as read.');
  }

  return (
    <div className="space-y-4">
      <PageDemoBanner />

      <PageIntro
        eyebrow="Stay informed · area updates"
        title="Local alerts"
        description="See demonstration alerts for your area, what they mean and what to consider doing. Alert text is written for the prototype and is not an official government message."
        actions={<Badge variant={unread > 0 ? 'warning' : 'success'}><Bell className="mr-1 h-3 w-3" /> {unread} unread</Badge>}
      >
        <p className="flex items-center gap-1.5 text-xs text-slate-500"><MapPin className="h-3.5 w-3.5" /> Showing context for {activeLocation?.address || 'Mumbai'}</p>
      </PageIntro>

      {toast && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-2.5 text-xs text-green-800">
          <span className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5" /> {toast}</span>
          <button type="button" onClick={() => setToast('')} className="font-medium hover:underline">Dismiss</button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Active alerts" value={alerts.length} icon={Bell} tone="primary" hint={`${unread} unread`} />
        <StatCard label="Critical" value={alerts.filter((alert) => alert.severity === 'critical').length} icon={AlertTriangle} tone="danger" hint="Chembur and nearby areas" />
        <StatCard label="High" value={alerts.filter((alert) => alert.severity === 'high').length} icon={ShieldAlert} tone="warning" hint="Sewri–Wadala corridor" />
        <StatCard label="Resolved history" value={MOCK_ALERT_HISTORY.length} icon={CheckCircle2} tone="success" hint="Recent demo items" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="space-y-3 xl:col-span-7">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <FilterPills
              ariaLabel="Filter alerts by severity"
              value={filter}
              onChange={setFilter}
              options={[
                { value: 'all', label: 'All', count: alerts.length },
                { value: 'critical', label: 'Critical', count: alerts.filter((alert) => alert.severity === 'critical').length },
                { value: 'high', label: 'High', count: alerts.filter((alert) => alert.severity === 'high').length },
                { value: 'moderate', label: 'Moderate', count: alerts.filter((alert) => alert.severity === 'moderate').length },
                { value: 'info', label: 'Info', count: alerts.filter((alert) => alert.severity === 'info').length },
              ]}
            />
            <Button variant="ghost" size="sm" onClick={markAllRead} disabled={unread === 0}>Mark all read</Button>
          </div>

          <div className="space-y-2.5">
            {filtered.map((alert) => {
              const active = alert.id === selected.id;
              return (
                <button
                  key={alert.id}
                  type="button"
                  onClick={() => { setSelectedId(alert.id); markRead(alert.id, true); }}
                  className={cn(
                    'w-full rounded-xl border bg-white p-3.5 text-left shadow-card transition-all',
                    active ? 'border-primary-300 ring-1 ring-primary-200' : 'border-slate-200 hover:border-slate-300',
                    !alert.read && 'border-l-4 border-l-sky-500'
                  )}
                  aria-pressed={active}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2">
                      <span className={cn('mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg', alert.severity === 'critical' ? 'bg-red-100 text-red-700' : alert.severity === 'high' ? 'bg-amber-100 text-amber-700' : alert.severity === 'moderate' ? 'bg-sky-100 text-sky-700' : 'bg-slate-100 text-slate-600')}>
                        <AlertTriangle className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-navy-900">{alert.title}</p>
                        <p className="mt-0.5 line-clamp-2 text-[11px] leading-4 text-slate-500">{alert.message}</p>
                        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-slate-400">
                          <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {alert.location}</span>
                          <span>· {getTimeAgo(alert.issuedAt)}</span>
                          {!alert.read && <span className="font-semibold text-sky-700">Unread</span>}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-shrink-0 flex-col items-end gap-1">
                      <CategoryPill category={alert.severity} />
                      <ArrowRight className={cn('h-3.5 w-3.5', active ? 'text-primary-600' : 'text-slate-300')} />
                    </div>
                  </div>
                </button>
              );
            })}
            {filtered.length === 0 && <EmptyPanel icon={Bell} title="No alerts in this filter" description="Clear the severity filter to see all demonstration alerts." action={<Button variant="secondary" size="sm" onClick={() => setFilter('all')}>Show all alerts</Button>} />}
          </div>
        </div>

        <div className="space-y-4 xl:col-span-5">
          <Panel>
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Alert detail</p>
                <h3 className="mt-0.5 text-base font-semibold text-navy-900">{selected.title}</h3>
              </div>
              <Badge variant={SEVERITY_VARIANT[selected.severity]}>{selected.severity}</Badge>
            </div>

            <p className="mt-2 text-xs leading-5 text-slate-600">{selected.message}</p>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <InlineMetric label="Location" value={selected.location} />
              <InlineMetric label="Issued" value={formatDateTime(selected.issuedAt)} />
              <InlineMetric label="Expected duration" value={selected.expectedDuration} />
              <InlineMetric label="Issued by" value={selected.issuedBy} />
            </div>

            <div className="mt-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Affected areas</p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {selected.affectedAreas.map((area) => <span key={area} className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">{area}</span>)}
              </div>
            </div>

            <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold text-navy-800"><Info className="h-3.5 w-3.5" /> What you can consider</p>
              <ul className="mt-1.5 space-y-1">
                {selected.recommendedActions.map((action) => (
                  <li key={action} className="flex items-start gap-1.5 text-[11px] leading-5 text-slate-600"><span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-primary-500" /> {action}</li>
                ))}
              </ul>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" onClick={() => markRead(selected.id, !selected.read)}>
                {selected.read ? 'Mark as unread' : 'Mark as read'}
              </Button>
              <Link to="/citizen/air-map" className="inline-flex items-center gap-1 rounded-lg bg-primary-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-primary-700">
                <MapPin className="h-3.5 w-3.5" /> View nearby stations
              </Link>
            </div>
            <SourceNote className="mt-2">Alerts are synthetic prototype content. They are not official orders, emergency warnings or live notifications.</SourceNote>
          </Panel>

          <Panel>
            <SectionTitle title="Notification preference" description="A local prototype setting only." />
            <div className="mt-3">
              <Toggle
                checked={notifyEnabled}
                onChange={(value) => { setNotifyEnabled(value); setToast(value ? 'Demo alert notifications enabled.' : 'Demo alert notifications paused.'); }}
                label="Show alert notifications in the header"
                description="When enabled, the header bell is used to demonstrate how alerts could be surfaced."
              />
            </div>
            <SourceNote className="mt-2">No browser push, SMS or email is sent by this prototype.</SourceNote>
          </Panel>
        </div>
      </div>

      <Panel>
        <SectionTitle title="Recent alert history" description="Expired or resolved demonstration alerts." />
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-left text-[11px] uppercase tracking-wider text-slate-500">
                <th className="px-3 py-2 font-medium">Alert</th>
                <th className="px-3 py-2 font-medium">Location</th>
                <th className="px-3 py-2 font-medium">Issued</th>
                <th className="px-3 py-2 font-medium">Closed</th>
                <th className="px-3 py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_ALERT_HISTORY.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <CategoryPill category={item.severity} />
                      <span className="font-medium text-navy-900">{item.title}</span>
                    </div>
                  </td>
                  <td className="px-3 py-2.5 text-slate-600">{item.location}</td>
                  <td className="px-3 py-2.5 text-[11px] text-slate-500">{formatDateTime(item.issuedAt)}</td>
                  <td className="px-3 py-2.5 text-[11px] text-slate-500">{formatDateTime(item.resolvedAt)}</td>
                  <td className="px-3 py-2.5"><StatusBadge status={item.status === 'Resolved' ? 'resolved' : 'expired'} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 flex items-center gap-1 text-[10px] text-slate-400"><Clock className="h-3 w-3" /> History is demonstration data for interaction testing.</p>
      </Panel>

      <FeatureBackgroundCard featureKey="citizen-alerts" />
    </div>
  );
}
