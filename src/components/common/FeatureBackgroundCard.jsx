// VAYUSETU - Reusable research panel for every product screen.

import { useId, useMemo, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Info, Landmark, Sparkles } from 'lucide-react';
import { cn } from '../../utils/helpers';
import { FEATURE_BACKGROUNDS } from '../../data/featureBackgrounds';

const SECTION_META = [
  { key: 'whyThisFeature', label: 'Why this feature exists', short: 'WHY IT EXISTS', icon: Info },
  { key: 'mastekConnection', label: 'Mastek problem-statement connection', short: 'MASTEK ALIGNMENT', icon: Landmark },
  { key: 'sihReference', label: 'SIH 2026 reference', short: 'SIH REFERENCE', icon: BookOpen },
  { key: 'internationalInspiration', label: 'International / Indian inspiration', short: 'GLOBAL INSPIRATION', icon: Sparkles },
  { key: 'implementationDifference', label: 'Our implementation and what makes it different', short: 'OUR DESIGN', icon: Info },
];

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function RichReferenceText({ text, sourceTags = [] }) {
  const pieces = useMemo(() => {
    const tags = [...sourceTags, ...(text.match(/SIH\d{4,5}/g) || [])].filter(Boolean);
    const unique = [...new Set(tags)].sort((a, b) => b.length - a.length);
    if (!unique.length) return [{ type: 'text', value: text }];

    const pattern = new RegExp(`(${unique.map(escapeRegExp).join('|')})`, 'g');
    return text.split(pattern).filter(Boolean).map((value) => {
      if (unique.includes(value)) {
        return { type: value.startsWith('SIH') ? 'sih' : 'source', value };
      }
      return { type: 'text', value };
    });
  }, [text, sourceTags]);

  return (
    <p className="text-sm leading-7 text-slate-600">
      {pieces.map((piece, index) => {
        if (piece.type === 'sih') {
          return (
            <span key={index} className="mx-0.5 inline-flex items-center rounded-md border border-teal-200 bg-teal-50 px-1.5 py-0.5 font-mono text-[11px] font-semibold tracking-wide text-teal-800">
              {piece.value}
            </span>
          );
        }
        if (piece.type === 'source') {
          return <strong key={index} className="font-semibold text-slate-800">{piece.value}</strong>;
        }
        return <span key={index}>{piece.value}</span>;
      })}
    </p>
  );
}

export function FeatureBackgroundCard({ featureKey, className }) {
  const [expanded, setExpanded] = useState(true);
  const titleId = useId();
  const background = FEATURE_BACKGROUNDS[featureKey];

  if (!background) {
    return null;
  }

  return (
    <section className={cn('mt-10', className)} aria-labelledby={titleId}>
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-teal-50/60 shadow-sm">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary-500 via-teal-500 to-sky-500" aria-hidden="true" />
        <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-teal-100/50 blur-3xl" aria-hidden="true" />
        <div className="relative p-5 sm:p-7">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary-600 text-white shadow-sm">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-700">Feature Background &amp; Research</p>
                <h2 id={titleId} className="mt-1 text-xl font-semibold text-slate-900">{background.title}</h2>
                <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-600">{background.intro}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm transition-colors hover:bg-slate-50 hover:text-slate-900"
              aria-expanded={expanded}
              aria-controls={`${titleId}-detail`}
            >
              {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              {expanded ? 'Hide detail' : 'Show detail'}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2" aria-label="Reference summary">
            {background.sihIds.length > 0 ? background.sihIds.map((id) => (
              <span key={id} className="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-teal-800">
                SIH REFERENCE <span className="font-mono">{id}</span>
              </span>
            )) : (
              <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white/80 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                SIH REFERENCE <span>No direct reference</span>
              </span>
            )}
            {background.sourceTags.slice(0, 4).map((tag) => (
              <span key={tag} className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 text-[11px] font-medium text-sky-800">
                {tag}
              </span>
            ))}
          </div>

          {expanded && (
            <div id={`${titleId}-detail`} className="mt-6 grid grid-cols-1 gap-3 lg:grid-cols-2">
              {SECTION_META.map((section, index) => {
                const Icon = section.icon;
                const content = background[section.key];
                const isOurDesign = section.key === 'implementationDifference';
                return (
                  <div
                    key={section.key}
                    className={cn(
                      'rounded-xl border border-slate-200/90 bg-white/85 p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)]',
                      index === 0 && 'lg:col-span-2',
                      isOurDesign && 'border-primary-200 bg-primary-50/60',
                    )}
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <span className={cn('flex h-6 w-6 items-center justify-center rounded-md', isOurDesign ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-600')}>
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">{section.short}</h3>
                    </div>
                    <RichReferenceText text={content} sourceTags={section.key === 'sihReference' || section.key === 'internationalInspiration' ? background.sourceTags : []} />
                    {section.key === 'sihReference' && background.sihIds.length === 0 && (
                      <p className="mt-2 text-xs font-medium text-slate-500">No direct SIH reference — this is our own product-design decision.</p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-5 flex flex-col gap-1 border-t border-slate-200/80 pt-3 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <span>Research panel · explanations supplied by the VAYUSETU team.</span>
            <span>Prototype context only · no live-data or deployment claims.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
