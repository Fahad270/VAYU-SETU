// VAYUSETU - Government Recommendations

import { useMemo, useState } from 'react';
import {
  Building2, CalendarDays, CheckCircle2, ChevronRight, ClipboardCheck, Clock,
  Plus, Send, ShieldAlert, UserCheck, XCircle,
} from 'lucide-react';
import { MOCK_RECOMMENDATIONS } from '../../data/mockData';
import { FeatureBackgroundCard } from '../../components/common/FeatureBackgroundCard';
import { PageDemoBanner } from '../../components/common/DemoLabel';
import {
  CategoryPill, FilterPills, InlineMetric, PageIntro, Panel, SectionTitle, SourceNote,
  StatCard, StatusBadge,
} from '../../components/common/PageComponents';
import { Modal, Textarea } from '../../components/ui/UIComponents';
import { cn } from '../../utils/helpers';

const DEPARTMENTS = [
  'Maharashtra Pollution Control Board (MPCB)',
  'BMC Buildings Department',
  'BMC Solid Waste Management',
  'Mumbai Traffic Police',
  'MMRDA',
  'BMC Roads Department',
];

export default function Recommendations() {
  const [items, setItems] = useState(MOCK_RECOMMENDATIONS);
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(MOCK_RECOMMENDATIONS[0].id);
  const [flash, setFlash] = useState('');
  const [assignOpen, setAssignOpen] = useState(false);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [assignForm, setAssignForm] = useState({ team: DEPARTMENTS[0], dueDate: '2026-12-12' });
  const [newItem, setNewItem] = useState({ title: '', location: 'Chembur', priority: 'high', note: '' });

  const filtered = useMemo(() => items.filter((item) => filter === 'all' || item.status === filter), [items, filter]);
  const selected = items.find((item) => item.id === selectedId) || filtered[0] || items[0];

  function updateSelected(updates, message) {
    setItems((prev) => prev.map((item) => (item.id === selected.id ? { ...item, ...updates } : item)));
    if (message) {
      setFlash(message);
      window.setTimeout(() => setFlash(''), 2400);
    }
  }

  function applyAssignment() {
    updateSelected({ assignedTo: assignForm.team, dueDate: assignForm.dueDate, status: selected.status === 'pending' ? 'accepted' : selected.status }, `Assigned to ${assignForm.team}.`);
    setAssignOpen(false);
  }

  function rejectSelected() {
    updateSelected({ status: 'rejected', rejectionReason: rejectReason || 'No reason recorded in this demo.' }, 'Recommendation marked as rejected.');
    setRejectOpen(false);
    setRejectReason('');
  }

  function createRecommendation() {
    if (!newItem.title.trim()) return;
    const id = `REC-${String(items.length + 1).padStart(2, '0')}`;
    const record = {
      id,
      priority: newItem.priority,
      title: newItem.title.trim(),
      location: newItem.location,
      hotspotId: null,
      reason: newItem.note.trim() || 'Created during the prototype review session. No automated analysis is attached.',
      suggestedDepartment: DEPARTMENTS[0],
      suggestedActions: ['Review the local context', 'Decide whether a field check is needed'],
      status: 'pending',
      assignedTo: null,
      createdAt: new Date().toISOString(),
      dueDate: '2026-12-20',
      estimatedImpact: 'To be reviewed',
      evidence: 'Manual demo entry',
    };
    setItems((prev) => [record, ...prev]);
    setSelectedId(id);
    setCreateOpen(false);
    setNewItem({ title: '', location: 'Chembur', priority: 'high', note: '' });
    setFlash('New reviewable recommendation added.');
    window.setTimeout(() => setFlash(''), 2400);
  }

  const counts = {
    all: items.length,
    pending: items.filter((item) => item.status === 'pending').length,
    accepted: items.filter((item) => item.status === 'accepted').length,
    'in-progress': items.filter((item) => item.status === 'in-progress').length,
    rejected: items.filter((item) => item.status === 'rejected').length,
  };

  return (
    <div className="space-y-4">
      <PageDemoBanner />

      <PageIntro
        eyebrow="Decision support · review queue"
        title="Recommendations"
        description="Turn analysis into practical, reviewable action options for responsible teams. Suggestions here are not government orders."
        actions={<button type="button" onClick={() => setCreateOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg bg-primary-600 px-3 py-2 text-sm font-medium text-white hover:bg-primary-700"><Plus className="h-4 w-4" /> Add recommendation</button>}
      >
        {flash && <p className="rounded-md bg-green-50 px-2.5 py-1.5 text-xs font-medium text-green-800">{flash}</p>}
      </PageIntro>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Awaiting review" value={counts.pending} icon={Clock} tone="warning" hint="No department assignment yet" />
        <StatCard label="Accepted" value={counts.accepted} icon={CheckCircle2} tone="teal" hint="Reviewer has accepted the direction" />
        <StatCard label="In progress" value={counts['in-progress']} icon={ClipboardCheck} tone="sky" hint="Linked to the action tracker" />
        <StatCard label="Rejected / closed" value={counts.rejected} icon={XCircle} tone="neutral" hint="Reason should be recorded" />
      </div>

      <FilterPills
        ariaLabel="Filter recommendations"
        value={filter}
        onChange={setFilter}
        options={[
          { value: 'all', label: 'All', count: counts.all },
          { value: 'pending', label: 'Pending', count: counts.pending },
          { value: 'accepted', label: 'Accepted', count: counts.accepted },
          { value: 'in-progress', label: 'In progress', count: counts['in-progress'] },
          { value: 'rejected', label: 'Rejected', count: counts.rejected },
        ]}
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="space-y-2 xl:col-span-5">
          {filtered.length === 0 && <Panel className="text-center text-sm text-slate-500">No recommendations in this state.</Panel>}
          {filtered.map((item) => {
            const active = item.id === selected.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={cn('w-full rounded-xl border bg-white p-3.5 text-left shadow-card transition-all', active ? 'border-primary-300 ring-1 ring-primary-200' : 'border-slate-200 hover:border-slate-300')}
                aria-pressed={active}
              >
                <div className="flex items-center justify-between gap-2">
                  <CategoryPill category={item.priority} />
                  <StatusBadge status={item.status} />
                </div>
                <p className="mt-2 line-clamp-2 text-sm font-semibold text-navy-900">{item.title}</p>
                <p className="mt-1 flex items-center gap-1 text-[10px] text-slate-500"><Building2 className="h-3 w-3" /> {item.location}</p>
                <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
                  <span>{item.suggestedDepartment}</span>
                  <ChevronRight className={cn('h-3.5 w-3.5', active ? 'text-primary-600' : 'text-slate-300')} />
                </div>
              </button>
            );
          })}
        </div>

        <div className="xl:col-span-7">
          <Panel>
            <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-semibold text-navy-900">{selected.title}</h2>
                  <CategoryPill category={selected.priority} />
                  <StatusBadge status={selected.status} />
                </div>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
                  <span className="flex items-center gap-1"><Building2 className="h-3 w-3" /> {selected.suggestedDepartment}</span>
                  <span className="flex items-center gap-1"><CalendarDays className="h-3 w-3" /> Due {selected.dueDate}</span>
                  <span className="flex items-center gap-1"><UserCheck className="h-3 w-3" /> {selected.assignedTo || 'Unassigned'}</span>
                </p>
              </div>
              <span className="rounded-lg bg-amber-50 px-2 py-1 text-[10px] font-medium text-amber-800">Reviewable suggestion</span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              <InlineMetric label="Location" value={selected.location} />
              <InlineMetric label="Evidence" value={selected.evidence} />
              <InlineMetric label="Est. impact" value={selected.estimatedImpact} tone="info" />
              <InlineMetric label="Linked hotspot" value={selected.hotspotId || 'None'} />
            </div>

            <div className="mt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Why this was suggested</h3>
              <p className="mt-1.5 rounded-lg bg-slate-50 p-3 text-xs leading-6 text-slate-600">{selected.reason}</p>
              <SourceNote className="mt-1.5">This explanation is generated from synthetic demo context. It is not a confirmed legal or scientific finding.</SourceNote>
            </div>

            <div className="mt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Suggested next actions</h3>
              <ul className="mt-2 space-y-1.5">
                {selected.suggestedActions.map((action) => (
                  <li key={action} className="flex items-start gap-2 text-xs text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary-500" /> {action}
                  </li>
                ))}
              </ul>
            </div>

            {selected.rejectionReason && (
              <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
                <span className="font-semibold">Recorded reason:</span> {selected.rejectionReason}
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
              {selected.status === 'pending' && (
                <button type="button" onClick={() => updateSelected({ status: 'accepted', assignedTo: selected.suggestedDepartment }, 'Recommendation accepted and routed to the suggested department.')} className="inline-flex items-center gap-1.5 rounded-lg bg-primary-600 px-3 py-2 text-xs font-medium text-white hover:bg-primary-700">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Accept
                </button>
              )}
              {selected.status === 'accepted' && (
                <button type="button" onClick={() => updateSelected({ status: 'in-progress' }, 'Work marked as in progress.')} className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-2 text-xs font-medium text-white hover:bg-sky-700">
                  <Send className="h-3.5 w-3.5" /> Start work
                </button>
              )}
              {selected.status === 'in-progress' && (
                <button type="button" onClick={() => updateSelected({ status: 'completed' }, 'Recommendation marked as completed.')} className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3 py-2 text-xs font-medium text-white hover:bg-teal-700">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Mark completed
                </button>
              )}
              <button type="button" onClick={() => { setAssignForm({ team: selected.assignedTo || DEPARTMENTS[0], dueDate: selected.dueDate }); setAssignOpen(true); }} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-navy-700 hover:bg-slate-50">
                <UserCheck className="h-3.5 w-3.5" /> Assign team
              </button>
              {selected.status !== 'rejected' && (
                <button type="button" onClick={() => setRejectOpen(true)} className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 hover:bg-red-100">
                  <XCircle className="h-3.5 w-3.5" /> Reject
                </button>
              )}
              <span className="ml-auto flex items-center gap-1 text-[10px] text-slate-400"><ShieldAlert className="h-3 w-3" /> Human approval required</span>
            </div>
          </Panel>

          <Panel className="mt-4">
            <SectionTitle title="Review discipline" description="What the prototype deliberately does not do." />
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {[
                ['No automatic order', 'A recommendation is a suggestion until a responsible official acts on it.'],
                ['No hidden scoring', 'Priority is shown as a category, not an unexplained model score.'],
                ['No guaranteed impact', 'Estimated impact describes potential influence, not a measured result.'],
              ].map(([title, text]) => (
                <div key={title} className="rounded-lg bg-slate-50 p-3">
                  <p className="text-xs font-semibold text-navy-800">{title}</p>
                  <p className="mt-1 text-[11px] leading-5 text-slate-500">{text}</p>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>

      <Modal isOpen={assignOpen} onClose={() => setAssignOpen(false)} title="Assign responsible team">
        <div className="space-y-3">
          <label className="block text-sm font-medium text-navy-700">Department / team
            <select value={assignForm.team} onChange={(event) => setAssignForm({ ...assignForm, team: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
              {DEPARTMENTS.map((department) => <option key={department} value={department}>{department}</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium text-navy-700">Target date
            <input type="date" value={assignForm.dueDate} onChange={(event) => setAssignForm({ ...assignForm, dueDate: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </label>
          <p className="rounded-lg bg-amber-50 px-3 py-2 text-[11px] leading-5 text-amber-800">Assignment is stored in local demo state only. No live departmental system is connected.</p>
          <div className="flex justify-end gap-2 pt-1">
            <button type="button" onClick={() => setAssignOpen(false)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-navy-700 hover:bg-slate-50">Cancel</button>
            <button type="button" onClick={applyAssignment} className="rounded-lg bg-primary-600 px-3 py-2 text-sm font-medium text-white hover:bg-primary-700">Save assignment</button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={rejectOpen} onClose={() => setRejectOpen(false)} title="Record a rejection reason">
        <div className="space-y-3">
          <p className="text-xs leading-5 text-slate-500">A recorded reason keeps the review trail understandable. This stays in local demo state.</p>
          <Textarea value={rejectReason} onChange={(event) => setRejectReason(event.target.value)} placeholder="For example: requires a city-level policy decision or further evidence." />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setRejectOpen(false)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-navy-700 hover:bg-slate-50">Cancel</button>
            <button type="button" onClick={rejectSelected} className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700">Reject recommendation</button>
          </div>
        </div>
      </Modal>

      <Modal isOpen={createOpen} onClose={() => setCreateOpen(false)} title="Add a reviewable recommendation">
        <div className="space-y-3">
          <label className="block text-sm font-medium text-navy-700">Title
            <input value={newItem.title} onChange={(event) => setNewItem({ ...newItem, title: event.target.value })} placeholder="Short action-oriented title" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-sm font-medium text-navy-700">Location
              <select value={newItem.location} onChange={(event) => setNewItem({ ...newItem, location: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                {['Chembur', 'Sewri–Wadala', 'Andheri East', 'BKC–Mahim', 'Thane–Kalwa', 'City-wide'].map((location) => <option key={location} value={location}>{location}</option>)}
              </select>
            </label>
            <label className="block text-sm font-medium text-navy-700">Priority
              <select value={newItem.priority} onChange={(event) => setNewItem({ ...newItem, priority: event.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option value="critical">Critical</option><option value="high">High</option><option value="medium">Medium</option>
              </select>
            </label>
          </div>
          <label className="block text-sm font-medium text-navy-700">Review note
            <Textarea value={newItem.note} onChange={(event) => setNewItem({ ...newItem, note: event.target.value })} placeholder="Why is this being proposed?" />
          </label>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setCreateOpen(false)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-navy-700 hover:bg-slate-50">Cancel</button>
            <button type="button" onClick={createRecommendation} disabled={!newItem.title.trim()} className="rounded-lg bg-primary-600 px-3 py-2 text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50">Add to queue</button>
          </div>
        </div>
      </Modal>

      <FeatureBackgroundCard featureKey="gov-recommendations" />
    </div>
  );
}
