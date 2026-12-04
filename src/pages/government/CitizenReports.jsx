// VAYUSETU - Government Citizen Reports Review

import { useMemo, useState } from 'react';
import {
  ArrowRight, CheckCircle2, Clock, FileText, Flag, Info, MapPin, Search, ShieldCheck,
  User, XCircle,
} from 'lucide-react';
import { Badge, Button, Textarea } from '../../components/ui/UIComponents';
import { FeatureBackgroundCard } from '../../components/common/FeatureBackgroundCard';
import { PageDemoBanner } from '../../components/common/DemoLabel';
import {
  CategoryPill, EmptyPanel, FilterPills, InlineMetric, PageIntro, Panel, ReportThumb,
  SectionTitle, SourceNote, StatCard, StatusBadge,
} from '../../components/common/PageComponents';
import { MOCK_CITIZEN_REPORTS } from '../../data/mockData';
import { cn, formatDateTime, getTimeAgo } from '../../utils/helpers';

function nextStatusCopy(status) {
  if (status === 'verified') return 'Verified — passed to the relevant demo department queue.';
  if (status === 'flagged') return 'Flagged as a possible duplicate. A reviewer can still change the decision.';
  if (status === 'rejected') return 'Rejected — the observation was reviewed but not accepted.';
  return 'Awaiting review. Confirm the location and visible evidence before deciding.';
}

export default function CitizenReports() {
  const [reports, setReports] = useState(() => MOCK_CITIZEN_REPORTS.map((report) => ({ ...report })));
  const [filter, setFilter] = useState('pending');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(MOCK_CITIZEN_REPORTS[0].id);
  const [notes, setNotes] = useState({});
  const [toast, setToast] = useState('');

  const selected = reports.find((report) => report.id === selectedId) || reports[0];

  const counts = useMemo(() => ({
    pending: reports.filter((report) => report.status === 'pending').length,
    verified: reports.filter((report) => report.status === 'verified').length,
    flagged: reports.filter((report) => report.status === 'flagged').length,
    rejected: reports.filter((report) => report.status === 'rejected').length,
  }), [reports]);

  const filtered = useMemo(() => reports.filter((report) => {
    const matchesStatus = filter === 'all' || report.status === filter;
    const haystack = `${report.title} ${report.description} ${report.location.address} ${report.categoryLabel}`.toLowerCase();
    return matchesStatus && haystack.includes(query.toLowerCase());
  }), [reports, filter, query]);

  function applyDecision(id, status) {
    setReports((prev) => prev.map((report) => {
      if (report.id !== id) return report;
      const note = notes[id]?.trim();
      return {
        ...report,
        status,
        verifiedAt: status === 'pending' ? null : new Date().toISOString(),
        verifiedBy: status === 'pending' ? null : 'Demo review team',
        isDuplicate: status === 'flagged' ? true : report.isDuplicate,
        adminNotes: note || report.adminNotes,
      };
    }));
    const labels = { verified: 'verified', flagged: 'flagged for duplicate review', rejected: 'rejected', pending: 'returned to pending' };
    setToast(`Report ${id} ${labels[status] || status}. This updates the prototype queue only.`);
  }

  return (
    <div className="space-y-4">
      <PageDemoBanner />

      <PageIntro
        eyebrow="Community input · review queue"
        title="Citizen reports review"
        description="Triage local observations before they influence a hotspot or action. Reports are shown with their nearby sensor context, but a report is never treated as confirmed source attribution."
        actions={
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
            <FileText className="h-3.5 w-3.5" /> {reports.length} demo reports
          </div>
        }
      />

      {toast && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-2.5 text-xs text-green-800">
          <span className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5" /> {toast}</span>
          <button type="button" onClick={() => setToast('')} className="font-medium hover:underline">Dismiss</button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Pending review" value={counts.pending} icon={Clock} tone="warning" hint="Oldest waiting since 01 Dec" />
        <StatCard label="Verified" value={counts.verified} icon={ShieldCheck} tone="success" hint="Accepted for demo follow-up" />
        <StatCard label="Flagged" value={counts.flagged} icon={Flag} tone="sky" hint="Possible duplicate" />
        <StatCard label="Rejected" value={counts.rejected} icon={XCircle} tone="neutral" hint="Reviewed and not accepted" />
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <FilterPills
          ariaLabel="Filter citizen reports by status"
          value={filter}
          onChange={setFilter}
          options={[
            { value: 'all', label: 'All', count: reports.length },
            { value: 'pending', label: 'Pending', count: counts.pending },
            { value: 'verified', label: 'Verified', count: counts.verified },
            { value: 'flagged', label: 'Flagged', count: counts.flagged },
            { value: 'rejected', label: 'Rejected', count: counts.rejected },
          ]}
        />
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search reports or locations"
            aria-label="Search citizen reports"
            className="w-full rounded-lg border border-slate-300 py-1.5 pl-8 pr-2 text-xs focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500 sm:w-60"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="space-y-2.5 xl:col-span-5">
          {filtered.map((report) => {
            const active = report.id === selected.id;
            return (
              <button
                key={report.id}
                type="button"
                onClick={() => setSelectedId(report.id)}
                className={cn(
                  'w-full rounded-xl border bg-white p-3 text-left shadow-card transition-all',
                  active ? 'border-primary-300 ring-1 ring-primary-200' : 'border-slate-200 hover:border-slate-300 hover:shadow-card-hover'
                )}
                aria-pressed={active}
              >
                <div className="flex items-start gap-3">
                  <ReportThumb seed={report.imageSeed} className="h-14 w-14 flex-shrink-0" label={`${report.categoryLabel} demo image`} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="line-clamp-2 text-sm font-semibold text-navy-900">{report.title}</p>
                      <StatusBadge status={report.status} />
                    </div>
                    <p className="mt-0.5 flex items-center gap-1 truncate text-[10px] text-slate-500"><MapPin className="h-3 w-3 flex-shrink-0" /> {report.location.address}</p>
                    <div className="mt-1.5 flex items-center justify-between text-[10px] text-slate-400">
                      <span>{report.categoryLabel} · {getTimeAgo(report.submittedAt)}</span>
                      <ArrowRight className={cn('h-3.5 w-3.5', active ? 'text-primary-600' : 'text-slate-300')} />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <EmptyPanel
              icon={FileText}
              title="No reports in this view"
              description="Change the status filter or clear the search to see other demo reports."
              action={<Button variant="secondary" size="sm" onClick={() => { setFilter('all'); setQuery(''); }}>Show all reports</Button>}
            />
          )}
        </div>

        <div className="xl:col-span-7">
          <Panel>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-semibold text-navy-900">{selected.title}</h2>
                  <StatusBadge status={selected.status} />
                </div>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
                  <span className="flex items-center gap-1"><User className="h-3 w-3" /> {selected.reporterName}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {formatDateTime(selected.submittedAt)}</span>
                  <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {selected.location.address}</span>
                </p>
              </div>
              <Badge variant="outline-primary">{selected.id}</Badge>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-5">
              <ReportThumb seed={selected.imageSeed} className="h-40 sm:col-span-2" label={`${selected.categoryLabel} demo image`} />
              <div className="space-y-2 sm:col-span-3">
                <div className="rounded-lg border border-slate-200 p-3">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Observation</p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">{selected.description}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <CategoryPill category={selected.status === 'verified' ? 'low' : selected.status === 'flagged' ? 'medium' : 'info'} />
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">{selected.categoryLabel}</span>
                  {selected.isDuplicate && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-medium text-amber-800">Possible duplicate{selected.duplicateOf ? ` of ${selected.duplicateOf}` : ''}</span>}
                </div>
              </div>
            </div>

            <div className="mt-3 rounded-lg border border-sky-200 bg-sky-50/70 p-3">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold text-sky-900"><Info className="h-3.5 w-3.5" /> Nearby sensor context</p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                <InlineMetric label="Station" value={selected.sensorContext.station} />
                <InlineMetric label="Station AQI" value={selected.sensorContext.aqi} tone="warning" />
                <InlineMetric label="Distance" value={selected.sensorContext.distance} />
              </div>
              <p className="mt-2 text-[10px] leading-4 text-sky-800">Context only: proximity does not prove that the reported activity caused the station reading. {selected.sensorContext.trend}.</p>
            </div>

            <div className="mt-3">
              <label htmlFor="review-note" className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Reviewer note (demo)</label>
              <Textarea
                id="review-note"
                value={notes[selected.id] ?? selected.adminNotes ?? ''}
                onChange={(event) => setNotes((prev) => ({ ...prev, [selected.id]: event.target.value }))}
                placeholder="Record what was checked, what evidence is missing, or why the report was rejected."
                className="mt-1 min-h-[76px]"
              />
            </div>

            <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-[11px] font-medium text-navy-800">{nextStatusCopy(selected.status)}</p>
              {selected.verifiedAt && <p className="mt-0.5 text-[10px] text-slate-500">Last decision {formatDateTime(selected.verifiedAt)} by {selected.verifiedBy}.</p>}
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <Button variant="success" size="sm" onClick={() => applyDecision(selected.id, 'verified')}>
                <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" /> Verify report
              </Button>
              <Button variant="secondary" size="sm" onClick={() => applyDecision(selected.id, 'flagged')}>
                <Flag className="mr-1.5 h-3.5 w-3.5" /> Flag duplicate
              </Button>
              <Button variant="danger" size="sm" onClick={() => applyDecision(selected.id, 'rejected')}>
                <XCircle className="mr-1.5 h-3.5 w-3.5" /> Reject
              </Button>
              <Button variant="ghost" size="sm" onClick={() => applyDecision(selected.id, 'pending')}>
                Return to pending
              </Button>
            </div>
            <SourceNote className="mt-2">Verify, flag and reject are local prototype actions. They do not notify a real department or change any official record.</SourceNote>
          </Panel>
        </div>
      </div>

      <Panel>
        <SectionTitle title="Review principles" description="How this queue is meant to be used in the final product." />
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { icon: MapPin, title: 'Location first', text: 'Confirm the reported place and whether it is close enough to a station to add context.' },
            { icon: ShieldCheck, title: 'Evidence, not assumption', text: 'Photos and repeat reports strengthen a case; a single report does not confirm a source.' },
            { icon: Info, title: 'Explain the decision', text: 'A short reviewer note makes verification, duplicate flagging and rejection understandable.' },
          ].map((item) => (
            <div key={item.title} className="rounded-lg bg-slate-50 p-3">
              <item.icon className="h-4 w-4 text-primary-700" />
              <p className="mt-2 text-xs font-semibold text-navy-900">{item.title}</p>
              <p className="mt-1 text-[11px] leading-5 text-slate-500">{item.text}</p>
            </div>
          ))}
        </div>
      </Panel>

      <FeatureBackgroundCard featureKey="gov-citizen-reports" />
    </div>
  );
}
