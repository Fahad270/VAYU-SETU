// VAYUSETU - Citizen Community Reports

import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, CheckCircle2, Clock, Info, MapPin, Plus, Search, ShieldCheck, ThumbsUp,
  Users,
} from 'lucide-react';
import { Badge, Button, Modal } from '../../components/ui/UIComponents';
import { FeatureBackgroundCard } from '../../components/common/FeatureBackgroundCard';
import { PageDemoBanner } from '../../components/common/DemoLabel';
import {
  EmptyPanel, FilterPills, InlineMetric, PageIntro, Panel, ReportThumb, SectionTitle,
  SourceNote, StatCard, StatusBadge,
} from '../../components/common/PageComponents';
import { MOCK_CITIZEN_REPORTS } from '../../data/mockData';
import { cn, formatDateTime, getTimeAgo } from '../../utils/helpers';

const INITIAL_SUPPORT = { 'CR-01': 31, 'CR-02': 22, 'CR-03': 17, 'CR-04': 9, 'CR-05': 14, 'CR-06': 26, 'CR-07': 11, 'CR-08': 6 };

export default function CommunityReports() {
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('recent');
  const [query, setQuery] = useState('');
  const [support, setSupport] = useState(INITIAL_SUPPORT);
  const [supported, setSupported] = useState({});
  const [selected, setSelected] = useState(null);

  const counts = useMemo(() => ({
    total: MOCK_CITIZEN_REPORTS.length,
    verified: MOCK_CITIZEN_REPORTS.filter((report) => report.status === 'verified').length,
    pending: MOCK_CITIZEN_REPORTS.filter((report) => report.status === 'pending').length,
    flagged: MOCK_CITIZEN_REPORTS.filter((report) => report.status === 'flagged').length,
  }), []);

  const visible = useMemo(() => {
    let list = MOCK_CITIZEN_REPORTS.filter((report) => {
      const matchesStatus = filter === 'all' || report.status === filter;
      const haystack = `${report.title} ${report.location.address} ${report.categoryLabel}`.toLowerCase();
      return matchesStatus && haystack.includes(query.toLowerCase());
    });
    list = list.slice().sort((a, b) => {
      if (sort === 'support') return (support[b.id] || 0) - (support[a.id] || 0);
      if (sort === 'oldest') return new Date(a.submittedAt) - new Date(b.submittedAt);
      return new Date(b.submittedAt) - new Date(a.submittedAt);
    });
    return list;
  }, [filter, query, sort, support]);

  function toggleSupport(id) {
    const isSupported = supported[id];
    setSupported((prev) => ({ ...prev, [id]: !isSupported }));
    setSupport((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] || 0) + (isSupported ? -1 : 1)) }));
  }

  return (
    <div className="space-y-4">
      <PageDemoBanner />

      <PageIntro
        eyebrow="Community · nearby observations"
        title="Community reports"
        description="See what other residents have reported and which observations have been reviewed. Support is a signal of local agreement, not proof that a report is correct."
        actions={
          <Link to="/citizen/report" className="inline-flex items-center gap-1.5 rounded-lg bg-primary-600 px-3 py-2 text-sm font-medium text-white hover:bg-primary-700">
            <Plus className="h-4 w-4" /> Report pollution
          </Link>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Community reports" value={counts.total} icon={Users} tone="primary" hint="In the demo neighbourhood" />
        <StatCard label="Verified" value={counts.verified} icon={ShieldCheck} tone="success" hint="Accepted after review" />
        <StatCard label="Awaiting review" value={counts.pending} icon={Clock} tone="warning" hint="Not yet checked" />
        <StatCard label="Possible duplicates" value={counts.flagged} icon={Info} tone="sky" hint="Flagged by a reviewer" />
      </div>

      <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
        <FilterPills
          ariaLabel="Filter community reports by status"
          value={filter}
          onChange={setFilter}
          options={[
            { value: 'all', label: 'All', count: counts.total },
            { value: 'pending', label: 'Pending', count: counts.pending },
            { value: 'verified', label: 'Verified', count: counts.verified },
            { value: 'flagged', label: 'Flagged', count: counts.flagged },
          ]}
        />
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search the community"
              aria-label="Search community reports"
              className="w-52 rounded-lg border border-slate-300 py-1.5 pl-8 pr-2 text-xs focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort community reports" className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500">
            <option value="recent">Most recent</option>
            <option value="oldest">Oldest first</option>
            <option value="support">Most supported</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((report) => {
          const isSupported = Boolean(supported[report.id]);
          return (
            <Panel key={report.id} className="flex flex-col p-0">
              <ReportThumb seed={report.imageSeed} className="h-28 w-full rounded-b-none" label={`${report.categoryLabel} demo image`} />
              <div className="flex flex-1 flex-col p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <p className="line-clamp-2 text-sm font-semibold text-navy-900">{report.title}</p>
                  <StatusBadge status={report.status} />
                </div>
                <p className="mt-1 line-clamp-2 text-[11px] leading-4 text-slate-500">{report.description}</p>
                <p className="mt-2 flex items-center gap-1 text-[10px] text-slate-400"><MapPin className="h-3 w-3 flex-shrink-0" /> {report.location.address}</p>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">{report.categoryLabel}</span>
                  <span className="text-[10px] text-slate-400">{getTimeAgo(report.submittedAt)}</span>
                </div>

                <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                  <button
                    type="button"
                    onClick={() => toggleSupport(report.id)}
                    className={cn(
                      'inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition-colors',
                      isSupported ? 'border-primary-300 bg-primary-50 text-primary-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    )}
                    aria-pressed={isSupported}
                  >
                    <ThumbsUp className="h-3 w-3" /> {isSupported ? 'Seen this too' : 'I see this too'} · {support[report.id] || 0}
                  </button>
                  <button type="button" onClick={() => setSelected(report)} className="inline-flex items-center gap-1 text-[11px] font-medium text-primary-700 hover:text-primary-800">
                    Details <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </Panel>
          );
        })}
      </div>

      {visible.length === 0 && (
        <EmptyPanel
          icon={Users}
          title="No community reports in this view"
          description="Try a different status filter or search term, or submit the first demo observation."
          action={<Link to="/citizen/report" className="inline-flex items-center gap-1 rounded-lg bg-primary-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-primary-700"><Plus className="h-3.5 w-3.5" /> Report pollution</Link>}
        />
      )}

      <Panel>
        <SectionTitle title="How community signals work" description="Support is helpful context, not verification." />
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { icon: ThumbsUp, title: 'Agreement, not evidence', text: '“I see this too” shows local agreement. It does not confirm the cause or the accuracy of a report.' },
            { icon: ShieldCheck, title: 'Review still matters', text: 'A government reviewer verifies, flags a duplicate or rejects a report before it is used.' },
            { icon: Info, title: 'Duplicate awareness', text: 'Several reports about the same place can help reviewers spot a repeat pattern, or a duplicate.' },
          ].map((item) => (
            <div key={item.title} className="rounded-lg bg-slate-50 p-3">
              <item.icon className="h-4 w-4 text-primary-700" />
              <p className="mt-2 text-xs font-semibold text-navy-900">{item.title}</p>
              <p className="mt-1 text-[11px] leading-5 text-slate-500">{item.text}</p>
            </div>
          ))}
        </div>
        <SourceNote className="mt-3">All reports, support counts and images are synthetic demo content. No live community data is used.</SourceNote>
      </Panel>

      <FeatureBackgroundCard featureKey="citizen-community" />

      <Modal isOpen={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.title || 'Report detail'} size="lg">
        {selected && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={selected.status} />
              <Badge variant="outline">{selected.categoryLabel}</Badge>
              <span className="text-[11px] text-slate-500">{formatDateTime(selected.submittedAt)}</span>
            </div>
            <ReportThumb seed={selected.imageSeed} className="h-40 w-full" label={`${selected.categoryLabel} demo image`} />
            <p className="text-sm leading-6 text-slate-600">{selected.description}</p>
            <div className="grid grid-cols-2 gap-2">
              <InlineMetric label="Location" value={selected.location.address} className="col-span-2" />
              <InlineMetric label="Reporter" value={selected.reporterName} />
              <InlineMetric label="Support" value={`${support[selected.id] || 0} residents`} />
              <InlineMetric label="Nearby station" value={selected.sensorContext.station} />
              <InlineMetric label="Station AQI" value={selected.sensorContext.aqi} tone="warning" />
            </div>
            <p className="rounded-lg bg-sky-50 p-2.5 text-[11px] leading-5 text-sky-800"><Info className="mr-1 inline h-3 w-3" /> {selected.sensorContext.trend}. Nearby sensor context does not prove the report caused the reading.</p>
            {selected.adminNotes && <p className="rounded-lg bg-slate-50 p-2.5 text-[11px] leading-5 text-slate-600"><span className="font-semibold text-slate-700">Reviewer note:</span> {selected.adminNotes}</p>}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <Button variant={supported[selected.id] ? 'success' : 'secondary'} size="sm" onClick={() => toggleSupport(selected.id)}>
                <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" /> {supported[selected.id] ? 'You marked “seen this too”' : 'I see this too'}
              </Button>
              <Link to="/citizen/report" className="inline-flex items-center gap-1 text-xs font-medium text-primary-700 hover:text-primary-800">Submit a similar report <ArrowRight className="h-3.5 w-3.5" /></Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
