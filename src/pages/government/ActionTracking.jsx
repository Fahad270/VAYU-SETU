// VAYUSETU - Government Action Tracking

import { useMemo, useState } from 'react';
import {
  CheckCircle2, ChevronRight, CircleDot, ClipboardList, Clock, MessageSquarePlus,
  RefreshCw, TimerReset, UserCheck,
} from 'lucide-react';
import { MOCK_ACTIONS } from '../../data/mockData';
import { FeatureBackgroundCard } from '../../components/common/FeatureBackgroundCard';
import { PageDemoBanner } from '../../components/common/DemoLabel';
import {
  InlineMetric, PageIntro, Panel, ProgressBar, SectionTitle, SourceNote,
  StatCard, StatusBadge,
} from '../../components/common/PageComponents';
import { cn } from '../../utils/helpers';

const COLUMNS = [
  { key: 'assigned', label: 'Assigned', tone: 'border-t-sky-400' },
  { key: 'in-progress', label: 'In progress', tone: 'border-t-teal-400' },
  { key: 'overdue', label: 'Overdue', tone: 'border-t-red-400' },
  { key: 'completed', label: 'Completed', tone: 'border-t-green-400' },
];

const STATUS_OPTIONS = [
  { value: 'pending', label: 'Pending' },
  { value: 'assigned', label: 'Assigned' },
  { value: 'in-progress', label: 'In progress' },
  { value: 'overdue', label: 'Overdue' },
  { value: 'completed', label: 'Completed' },
];

export default function ActionTracking() {
  const [actions, setActions] = useState(MOCK_ACTIONS);
  const [selectedId, setSelectedId] = useState(MOCK_ACTIONS[1].id);
  const [note, setNote] = useState('');
  const [flash, setFlash] = useState('');
  const selected = actions.find((action) => action.id === selectedId) || actions[0];

  const grouped = useMemo(() => {
    const groups = { pending: [], assigned: [], 'in-progress': [], overdue: [], completed: [] };
    actions.forEach((action) => {
      if (groups[action.status]) groups[action.status].push(action);
    });
    return groups;
  }, [actions]);

  function updateAction(updates, message) {
    setActions((prev) => prev.map((action) => (action.id === selected.id ? { ...action, ...updates } : action)));
    if (message) {
      setFlash(message);
      window.setTimeout(() => setFlash(''), 2400);
    }
  }

  function setStatus(status) {
    const updates = { status };
    if (status === 'completed') {
      updates.progress = 100;
      updates.actualEndDate = '2026-12-04';
    }
    updateAction(updates, `Status updated to ${status.replace('-', ' ')}.`);
  }

  function addUpdate() {
    if (!note.trim()) return;
    const entry = { date: '2026-12-04', status: selected.status, note: note.trim() };
    updateAction({ updates: [entry, ...selected.updates] }, 'Progress update added to the demo log.');
    setNote('');
  }

  function advance() {
    const order = ['pending', 'assigned', 'in-progress', 'completed'];
    const next = order[Math.min(order.length - 1, order.indexOf(selected.status) + 1)];
    const progress = next === 'completed' ? 100 : Math.max(selected.progress, next === 'in-progress' ? 40 : next === 'assigned' ? 10 : 0);
    updateAction({ status: next, progress, actualEndDate: next === 'completed' ? '2026-12-04' : selected.actualEndDate }, `Moved forward to ${next.replace('-', ' ')}.`);
  }

  return (
    <div className="space-y-4">
      <PageDemoBanner />

      <PageIntro
        eyebrow="Accountability · linked to recommendations"
        title="Action tracking"
        description="Follow whether an assigned action has started, slipped or been completed. Status changes on this page stay in local demo state."
        actions={<span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600"><RefreshCw className="h-3.5 w-3.5" /> Local demo state</span>}
      >
        {flash && <p className="rounded-md bg-green-50 px-2.5 py-1.5 text-xs font-medium text-green-800">{flash}</p>}
      </PageIntro>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Assigned" value={grouped.assigned.length} icon={ClipboardList} tone="sky" hint="Team nominated, work not started" />
        <StatCard label="In progress" value={grouped['in-progress'].length} icon={TimerReset} tone="teal" hint="Updates recorded in the demo log" />
        <StatCard label="Overdue" value={grouped.overdue.length} icon={Clock} tone="danger" hint="Target date has passed" />
        <StatCard label="Completed" value={grouped.completed.length} icon={CheckCircle2} tone="success" hint="Observation only — impact not proven" />
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2">
        {COLUMNS.map((column) => (
          <div key={column.key} className={cn('flex w-72 flex-shrink-0 flex-col rounded-xl border border-t-4 border-slate-200 bg-slate-100/60', column.tone)}>
            <div className="flex items-center justify-between px-3 py-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">{column.label}</p>
              <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-500">{grouped[column.key].length}</span>
            </div>
            <div className="flex-1 space-y-2 px-2 pb-2">
              {grouped[column.key].length === 0 && <p className="rounded-lg border border-dashed border-slate-300 px-3 py-6 text-center text-[11px] text-slate-400">No actions here.</p>}
              {grouped[column.key].map((action) => (
                <button
                  key={action.id}
                  type="button"
                  onClick={() => setSelectedId(action.id)}
                  className={cn('w-full rounded-lg border bg-white p-3 text-left shadow-sm transition-all', selected.id === action.id ? 'border-primary-300 ring-1 ring-primary-200' : 'border-slate-200 hover:border-slate-300')}
                  aria-pressed={selected.id === action.id}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[9px] text-slate-500">{action.id}</span>
                    <StatusBadge status={action.status} />
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs font-semibold text-navy-900">{action.title}</p>
                  <p className="mt-1 truncate text-[10px] text-slate-500">{action.department}</p>
                  <ProgressBar value={action.progress} tone={action.status === 'overdue' ? 'danger' : action.status === 'completed' ? 'success' : 'teal'} className="mt-2" />
                  <div className="mt-1.5 flex items-center justify-between text-[10px] text-slate-400">
                    <span>Due {action.targetDate}</span>
                    <span>{action.progress}%</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <Panel>
            <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-base font-semibold text-navy-900">{selected.title}</h2>
                  <StatusBadge status={selected.status} />
                </div>
                <p className="mt-1 text-[11px] text-slate-500">{selected.department} · {selected.assignedOfficer}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-slate-400">{selected.id}</span>
                <button type="button" onClick={advance} disabled={selected.status === 'completed'} className="rounded-lg bg-primary-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-primary-700 disabled:opacity-40">Advance status</button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              <InlineMetric label="Start date" value={selected.startDate} />
              <InlineMetric label="Target date" value={selected.targetDate} tone={selected.status === 'overdue' ? 'danger' : 'default'} />
              <InlineMetric label="Progress" value={`${selected.progress}%`} tone="info" />
              <InlineMetric label="Before AQI" value={selected.beforeAQI ?? '—'} tone="warning" />
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Status & progress</h3>
                <StatusBadge status={selected.status} />
              </div>
              <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="text-xs font-medium text-slate-600">Status
                  <select value={selected.status} onChange={(event) => setStatus(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-500">
                    {STATUS_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                  </select>
                </label>
                <label className="text-xs font-medium text-slate-600">Progress: {selected.progress}%
                  <input type="range" min="0" max="100" step="5" value={selected.progress} onChange={(event) => updateAction({ progress: Number(event.target.value) })} className="mt-2 w-full" aria-label="Action progress" />
                </label>
              </div>
              <ProgressBar value={selected.progress} tone={selected.status === 'overdue' ? 'danger' : selected.status === 'completed' ? 'success' : 'teal'} className="mt-2" showLabel />
            </div>

            <div className="mt-4 rounded-lg border border-slate-200 p-3">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500"><MessageSquarePlus className="h-3.5 w-3.5" /> Add a progress update</h3>
              <textarea
                value={note}
                onChange={(event) => setNote(event.target.value)}
                rows={2}
                placeholder="What changed, what was observed, what happens next?"
                className="mt-2 w-full resize-y rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="text-[10px] text-slate-400">Updates stay in this browser session.</span>
                <button type="button" onClick={addUpdate} disabled={!note.trim()} className="rounded-lg bg-primary-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-primary-700 disabled:opacity-40">Add update</button>
              </div>
            </div>
          </Panel>
        </div>

        <div className="space-y-4 xl:col-span-5">
          <Panel>
            <SectionTitle title="Update timeline" description={`${selected.updates.length} recorded demo updates`} />
            <ol className="mt-3 space-y-3">
              {selected.updates.map((update, index) => (
                <li key={`${update.date}-${index}`} className="relative flex gap-3 pl-5">
                  <span className="absolute left-0 top-1 flex h-3 w-3 items-center justify-center rounded-full border-2 border-primary-500 bg-white">
                    <span className="h-1 w-1 rounded-full bg-primary-500" />
                  </span>
                  {index !== selected.updates.length - 1 && <span className="absolute left-[5px] top-4 h-full w-px bg-slate-200" aria-hidden="true" />}
                  <div className="min-w-0 pb-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-semibold text-slate-500">{update.date}</span>
                      <StatusBadge status={update.status} />
                    </div>
                    <p className="mt-1 text-[11px] leading-5 text-slate-600">{update.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Panel>

          <Panel>
            <SectionTitle title="Observed change" description="Kept separate from proven intervention impact." />
            <div className="mt-3 grid grid-cols-3 items-center gap-2 rounded-lg bg-slate-50 p-3 text-center">
              <div><p className="text-[10px] uppercase tracking-wider text-slate-400">Before</p><p className="text-xl font-bold text-navy-900">{selected.beforeAQI ?? '—'}</p><p className="text-[10px] text-slate-500">AQI</p></div>
              <ChevronRight className="mx-auto h-4 w-4 text-slate-300" />
              <div><p className="text-[10px] uppercase tracking-wider text-slate-400">After</p><p className="text-xl font-bold text-navy-900">{selected.afterAQI ?? '—'}</p><p className="text-[10px] text-slate-500">AQI</p></div>
            </div>
            <SourceNote className="mt-2">{selected.observationNote || 'No after-value has been recorded. Even when a value exists, a before/after change is an observation and cannot be attributed to this action alone.'}</SourceNote>
          </Panel>

          <Panel>
            <SectionTitle title="Linked evidence" description="Artifacts attached to this demo action." />
            <div className="mt-2 flex flex-wrap gap-2">
              {selected.evidence.length ? selected.evidence.map((item) => (
                <span key={item} className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] text-slate-600"><CircleDot className="h-3 w-3 text-primary-500" /> {item}</span>
              )) : <p className="text-[11px] text-slate-500">No evidence has been attached in the demo record.</p>}
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-lg bg-amber-50 px-2.5 py-2 text-[10px] leading-4 text-amber-800">
              <UserCheck className="h-3.5 w-3.5 flex-shrink-0" /> Department ownership is shown for the prototype only. No live workflow is connected.
            </div>
          </Panel>
        </div>
      </div>

      <Panel>
        <SectionTitle title="Action register" description="The same records in table form for a quick review." />
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-[10px] uppercase tracking-wider text-slate-400">
                <th className="py-2 pr-3 font-medium">ID</th><th className="py-2 pr-3 font-medium">Action</th><th className="py-2 pr-3 font-medium">Department</th><th className="py-2 pr-3 font-medium">Status</th><th className="py-2 pr-3 font-medium">Progress</th><th className="py-2 font-medium">Target</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {actions.map((action) => (
                <tr key={action.id} className={cn('cursor-pointer text-slate-600 hover:bg-slate-50', selected.id === action.id && 'bg-primary-50/40')} onClick={() => setSelectedId(action.id)}>
                  <td className="py-2 pr-3 font-mono text-[10px]">{action.id}</td>
                  <td className="py-2 pr-3 font-medium text-navy-800">{action.title}</td>
                  <td className="py-2 pr-3">{action.department}</td>
                  <td className="py-2 pr-3"><StatusBadge status={action.status} /></td>
                  <td className="py-2 pr-3"><div className="flex items-center gap-2"><ProgressBar value={action.progress} className="w-16" /><span>{action.progress}%</span></div></td>
                  <td className="py-2">{action.targetDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <FeatureBackgroundCard featureKey="gov-action-tracking" />
    </div>
  );
}
