// VAYUSETU - Citizen Official Advisories

import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle, Archive, ArrowUpRight, Building2, CalendarDays, CheckCircle2,
  ChevronDown, FileText, Info, MapPin, Search, ShieldCheck,
} from 'lucide-react';
import { Badge, Button, Input, Modal, Select, Textarea } from '../../components/ui/UIComponents';
import { FeatureBackgroundCard } from '../../components/common/FeatureBackgroundCard';
import { PageDemoBanner } from '../../components/common/DemoLabel';
import {
  CategoryPill, EmptyPanel, FilterPills, InlineMetric, PageIntro, Panel,
  SectionTitle, SourceNote, StatCard,
} from '../../components/common/PageComponents';
import { MOCK_ADVISORIES } from '../../data/mockData';
import { cn, formatDateTime } from '../../utils/helpers';

const SEVERITY_VARIANT = { high: 'danger', moderate: 'warning', low: 'success' };
const SEVERITY_LABEL = { high: 'High priority', moderate: 'Moderate', low: 'General note' };

export default function OfficialAdvisories() {
  const [tab, setTab] = useState('active');
  const [severity, setSeverity] = useState('all');
  const [authority, setAuthority] = useState('all');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState(MOCK_ADVISORIES[0].id);
  const [acknowledged, setAcknowledged] = useState([]);
  const [modal, setModal] = useState(null);
  const [reportText, setReportText] = useState('');
  const [toast, setToast] = useState('');

  const activeCount = MOCK_ADVISORIES.filter((item) => !item.archived).length;
  const archivedCount = MOCK_ADVISORIES.filter((item) => item.archived).length;
  const highCount = MOCK_ADVISORIES.filter((item) => !item.archived && item.severity === 'high').length;
  const authorities = [...new Set(MOCK_ADVISORIES.map((item) => item.authority))];

  const filtered = useMemo(() => {
    const text = query.trim().toLowerCase();
    return MOCK_ADVISORIES.filter((item) => (tab === 'archived' ? item.archived : !item.archived))
      .filter((item) => severity === 'all' || item.severity === severity)
      .filter((item) => authority === 'all' || item.authority === authority)
      .filter((item) => !text
        || item.title.toLowerCase().includes(text)
        || item.summary.toLowerCase().includes(text)
        || item.authority.toLowerCase().includes(text)
        || item.affectedLocations.join(' ').toLowerCase().includes(text));
  }, [tab, severity, authority, query]);

  const selected = filtered.find((item) => item.id === expandedId) || filtered[0] || null;
  const isAcknowledged = selected ? acknowledged.includes(selected.id) : false;

  function toggleAcknowledged(id) {
    setAcknowledged((prev) => {
      const next = prev.includes(id) ? prev.filter((entry) => entry !== id) : [...prev, id];
      setToast(prev.includes(id) ? 'Removed from your read list.' : 'Added to your read list for this prototype.');
      return next;
    });
  }

  function submitFeedback(event) {
    event.preventDefault();
    if (!reportText.trim()) return;
    setReportText('');
    setModal(null);
    setToast('Thanks — your feedback was recorded locally for this prototype. Nothing was sent.');
  }

  return (
    <div className="space-y-4">
      <PageDemoBanner />

      <PageIntro
        eyebrow="Verified public information · area notices"
        title="Official advisories"
        description="Separate official-style advisories from unverified claims and general suggestions. Every entry shows who issued it, where it applies, when it is valid and what it recommends."
        actions={(
          <>
            <Badge variant="success"><CheckCircle2 className="mr-1 h-3 w-3" /> {activeCount} active</Badge>
            <Button variant="secondary" size="sm" onClick={() => setModal('about')}>
              <Info className="mr-1 h-3.5 w-3.5" /> How to read these
            </Button>
          </>
        )}
      >
        <p className="flex items-center gap-1.5 text-xs text-slate-500">
          <ShieldCheck className="h-3.5 w-3.5" /> Advisories are labelled by issuing authority, location and validity window — not by social-media virality.
        </p>
      </PageIntro>

      {toast && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-2.5 text-xs text-green-800">
          <span className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5" /> {toast}</span>
          <button type="button" onClick={() => setToast('')} className="font-medium hover:underline">Dismiss</button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Active advisories" value={activeCount} icon={FileText} tone="primary" hint="Currently within their validity window" />
        <StatCard label="High priority" value={highCount} icon={AlertTriangle} tone="danger" hint="Marked high severity in this demo" />
        <StatCard label="Issuing authorities" value={authorities.length} icon={Building2} tone="teal" hint="Demonstration authority labels" />
        <StatCard label="Archived" value={archivedCount} icon={Archive} tone="neutral" hint="Past advisories kept for reference" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="space-y-3 xl:col-span-7">
          <Panel className="space-y-3">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search advisories, areas or authorities…"
                  className="pl-9"
                  aria-label="Search advisories"
                />
              </div>
              <Select
                value={authority}
                onChange={(event) => setAuthority(event.target.value)}
                aria-label="Filter by issuing authority"
                className="sm:w-64"
                options={[{ value: 'all', label: 'All authorities' }, ...authorities.map((item) => ({ value: item, label: item }))]}
              />
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <FilterPills
                ariaLabel="Filter advisories by severity"
                value={severity}
                onChange={setSeverity}
                options={[
                  { value: 'all', label: 'All', count: MOCK_ADVISORIES.filter((item) => (tab === 'archived' ? item.archived : !item.archived)).length },
                  { value: 'high', label: 'High', count: MOCK_ADVISORIES.filter((item) => (tab === 'archived' ? item.archived : !item.archived) && item.severity === 'high').length },
                  { value: 'moderate', label: 'Moderate', count: MOCK_ADVISORIES.filter((item) => (tab === 'archived' ? item.archived : !item.archived) && item.severity === 'moderate').length },
                  { value: 'low', label: 'General', count: MOCK_ADVISORIES.filter((item) => (tab === 'archived' ? item.archived : !item.archived) && item.severity === 'low').length },
                ]}
              />
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5" role="tablist" aria-label="Advisory status">
                {['active', 'archived'].map((value) => (
                  <button
                    key={value}
                    type="button"
                    role="tab"
                    aria-selected={tab === value}
                    onClick={() => { setTab(value); setSeverity('all'); }}
                    className={cn(
                      'rounded-md px-3 py-1 text-xs font-medium capitalize transition-colors',
                      tab === value ? 'bg-white text-primary-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                    )}
                  >
                    {value} <span className="ml-0.5 text-[10px] text-slate-400">{value === 'active' ? activeCount : archivedCount}</span>
                  </button>
                ))}
              </div>
            </div>
          </Panel>

          <div className="space-y-2.5">
            {filtered.map((item) => {
              const expanded = selected?.id === item.id;
              return (
                <div
                  key={item.id}
                  className={cn(
                    'overflow-hidden rounded-xl border bg-white shadow-card transition-all',
                    expanded ? 'border-primary-300 ring-1 ring-primary-200' : 'border-slate-200 hover:border-slate-300'
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(expanded ? null : item.id)}
                    className="flex w-full items-start justify-between gap-3 p-3.5 text-left"
                    aria-expanded={expanded}
                  >
                    <div className="flex min-w-0 items-start gap-2.5">
                      <span className={cn(
                        'mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg',
                        item.severity === 'high' ? 'bg-red-100 text-red-700' : item.severity === 'moderate' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                      )}>
                        <FileText className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-navy-900">{item.title}</p>
                        <p className="mt-0.5 line-clamp-2 text-[11px] leading-4 text-slate-500">{item.summary}</p>
                        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-slate-400">
                          <span className="flex items-center gap-1"><Building2 className="h-3 w-3" /> {item.authority}</span>
                          <span>· {formatDateTime(item.issuedAt)}</span>
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-shrink-0 flex-col items-end gap-1.5">
                      <CategoryPill category={item.severity} />
                      {acknowledged.includes(item.id) && <span className="text-[10px] font-medium text-green-700">In read list</span>}
                      <ChevronDown className={cn('h-4 w-4 text-slate-400 transition-transform', expanded && 'rotate-180')} />
                    </div>
                  </button>

                  {expanded && (
                    <div className="border-t border-slate-100 bg-slate-50/60 px-3.5 py-3">
                      <p className="text-xs leading-5 text-slate-600">{item.summary}</p>
                      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <InlineMetric label="Issued" value={formatDateTime(item.issuedAt)} />
                        <InlineMetric label="Valid until" value={formatDateTime(item.validUntil)} />
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Applies to</span>
                        {item.affectedLocations.map((area) => (
                          <span key={area} className="rounded-full bg-white px-2 py-0.5 text-[10px] font-medium text-slate-600 ring-1 ring-slate-200">{area}</span>
                        ))}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <Button variant={acknowledged.includes(item.id) ? 'success' : 'secondary'} size="sm" onClick={() => toggleAcknowledged(item.id)}>
                          {acknowledged.includes(item.id) ? <><CheckCircle2 className="mr-1 h-3.5 w-3.5" /> Added to read list</> : 'Add to my read list'}
                        </Button>
                        <Link to="/citizen/air-map" className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50">
                          <MapPin className="h-3.5 w-3.5" /> Check nearby air quality <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {filtered.length === 0 && (
              <EmptyPanel
                icon={FileText}
                title="No advisories match these filters"
                description="Try a different tab, authority or search term. This prototype only contains a small set of demonstration advisories."
                action={<Button variant="secondary" size="sm" onClick={() => { setSeverity('all'); setAuthority('all'); setQuery(''); setTab('active'); }}>Reset filters</Button>}
              />
            )}
          </div>
        </div>

        <div className="space-y-4 xl:col-span-5">
          <Panel>
            {selected ? (
              <>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Advisory detail</p>
                    <h3 className="mt-0.5 text-base font-semibold text-navy-900">{selected.title}</h3>
                  </div>
                  <Badge variant={SEVERITY_VARIANT[selected.severity]}>{SEVERITY_LABEL[selected.severity]}</Badge>
                </div>

                <div className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-500">
                  <Building2 className="h-3.5 w-3.5" /> {selected.authority}
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-slate-400">
                  <span className="flex items-center gap-1"><CalendarDays className="h-3 w-3" /> Issued {formatDateTime(selected.issuedAt)}</span>
                  <span>Valid until {formatDateTime(selected.validUntil)}</span>
                </div>

                <p className="mt-2 text-xs leading-5 text-slate-600">{selected.summary}</p>

                <div className="mt-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Affected locations</p>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {selected.affectedLocations.map((area) => (
                      <span key={area} className="flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                        <MapPin className="h-2.5 w-2.5" /> {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold text-navy-800"><ShieldCheck className="h-3.5 w-3.5" /> Recommended actions</p>
                  <ul className="mt-1.5 space-y-1">
                    {selected.recommendedActions.map((action) => (
                      <li key={action} className="flex items-start gap-1.5 text-[11px] leading-5 text-slate-600">
                        <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-primary-500" /> {action}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-700">Authority note</p>
                  <p className="mt-0.5 text-[11px] leading-5 text-amber-900">{selected.authorityNote}</p>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  <Button variant={isAcknowledged ? 'success' : 'secondary'} size="sm" onClick={() => toggleAcknowledged(selected.id)}>
                    {isAcknowledged ? <><CheckCircle2 className="mr-1 h-3.5 w-3.5" /> In my read list</> : 'Acknowledge advisory'}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setModal('feedback')}>Report an issue with this advisory</Button>
                </div>
                <SourceNote className="mt-2">Authority names and notes are demonstration content. They are not official government communications.</SourceNote>
              </>
            ) : (
              <EmptyPanel title="Select an advisory" description="Choose an advisory from the list to see its full detail, recommended actions and authority note." />
            )}
          </Panel>

          <Panel>
            <SectionTitle
              title="What makes an advisory trustworthy?"
              description="A short checklist used by this prototype."
            />
            <ul className="mt-3 space-y-2">
              {[
                'A named issuing authority is shown.',
                'A clear location and affected area are stated.',
                'Issue date and validity window are visible.',
                'Severity is labelled, not implied by alarmist language.',
                'Recommended actions stay practical and non-medical.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[11px] leading-5 text-slate-600">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-green-600" /> {item}
                </li>
              ))}
            </ul>
            <SourceNote className="mt-2">This checklist is our own product-design choice. No direct SIH reference is claimed for it.</SourceNote>
          </Panel>

          <Panel>
            <SectionTitle
              title="My read list"
              description="Prototype-only acknowledgements stored in this page's local state."
              action={<Badge variant={acknowledged.length ? 'success' : 'default'}>{acknowledged.length} saved</Badge>}
            />
            {acknowledged.length === 0 ? (
              <p className="mt-2 text-[11px] leading-5 text-slate-500">No advisories acknowledged yet. Use “Add to my read list” on any advisory.</p>
            ) : (
              <ul className="mt-2 divide-y divide-slate-100">
                {MOCK_ADVISORIES.filter((item) => acknowledged.includes(item.id)).map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-2 py-2">
                    <button type="button" onClick={() => { setExpandedId(item.id); setTab(item.archived ? 'archived' : 'active'); }} className="min-w-0 text-left">
                      <p className="truncate text-xs font-medium text-navy-900">{item.title}</p>
                      <p className="text-[10px] text-slate-400">{item.authority}</p>
                    </button>
                    <button type="button" onClick={() => toggleAcknowledged(item.id)} className="text-[10px] font-medium text-red-600 hover:underline">Remove</button>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>
      </div>

      <Modal isOpen={modal === 'about'} onClose={() => setModal(null)} title="How to read these advisories">
        <div className="space-y-3 text-xs leading-5 text-slate-600">
          <p>This page separates three things that often get mixed together:</p>
          <ul className="space-y-2">
            <li><span className="font-semibold text-navy-900">Official-style advisories</span> — entries with a named issuing authority, validity window and recommended actions. In this prototype, these are demonstration records.</li>
            <li><span className="font-semibold text-navy-900">General suggestions</span> — everyday guidance such as reducing outdoor exertion during peaks. These are not orders.</li>
            <li><span className="font-semibold text-navy-900">Unverified claims</span> — social-media posts or forwarded messages without an authority or location. These are not shown as advisories here.</li>
          </ul>
          <p>Always check the original authority's channel before acting on a real advisory. This prototype does not issue, transmit or verify official notices.</p>
        </div>
        <div className="mt-4 flex justify-end">
          <Button size="sm" onClick={() => setModal(null)}>Close</Button>
        </div>
      </Modal>

      <Modal isOpen={modal === 'feedback'} onClose={() => setModal(null)} title="Report an issue with this advisory">
        <form onSubmit={submitFeedback} className="space-y-3">
          <p className="text-xs leading-5 text-slate-600">Tell us what looks wrong — for example an unclear location, an outdated validity window or a missing authority. Feedback stays local to this prototype.</p>
          <Textarea
            value={reportText}
            onChange={(event) => setReportText(event.target.value)}
            placeholder="Describe the issue with this advisory…"
            rows={4}
            required
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="secondary" size="sm" onClick={() => setModal(null)}>Cancel</Button>
            <Button type="submit" size="sm" disabled={!reportText.trim()}>Submit feedback</Button>
          </div>
        </form>
      </Modal>

      <FeatureBackgroundCard featureKey="citizen-advisories" />
    </div>
  );
}
