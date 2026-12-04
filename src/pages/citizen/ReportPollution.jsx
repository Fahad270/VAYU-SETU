// VAYUSETU - Citizen Report Pollution

import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle, ArrowRight, Camera, CheckCircle2, MapPin, Send, ShieldCheck, X,
} from 'lucide-react';
import { Badge, Button, Input, Textarea } from '../../components/ui/UIComponents';
import { FeatureBackgroundCard } from '../../components/common/FeatureBackgroundCard';
import { PageDemoBanner } from '../../components/common/DemoLabel';
import {
  InlineMetric, PageIntro, Panel, ReportThumb, SectionTitle, SourceNote,
} from '../../components/common/PageComponents';
import {
  MUMBAI_LOCATION_SUGGESTIONS, REPORT_CATEGORIES,
} from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { cn, generateId } from '../../utils/helpers';

const CATEGORY_SEED = {
  'open-burning': 'fire',
  'construction-dust': 'dust',
  'garbage-burning': 'smoke',
  'industrial-smoke': 'stack',
  'vehicular-pollution': 'trucks',
  other: 'smoke',
};

const SEVERITIES = [
  { id: 'low', label: 'Noticeable', note: 'Visible but not heavily affecting the area.' },
  { id: 'medium', label: 'Affecting the area', note: 'Smoke or dust is clearly spreading.' },
  { id: 'high', label: 'Strong / ongoing', note: 'Heavy smoke, strong odour or a persistent source.' },
];

export default function ReportPollution() {
  const { savedLocations, activeLocation, addNotification } = useApp();
  const locationOptions = useMemo(() => {
    const combined = [
      ...savedLocations.map((location) => ({ label: `${location.name} — ${location.address}`, address: location.address, lat: location.lat, lng: location.lng })),
      ...MUMBAI_LOCATION_SUGGESTIONS.map((location) => ({ label: location.address, address: location.address, lat: location.lat, lng: location.lng })),
    ];
    return combined.filter((option, index) => combined.findIndex((item) => item.address === option.address) === index);
  }, [savedLocations]);

  const [category, setCategory] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [locationValue, setLocationValue] = useState(locationOptions.find((option) => option.address === activeLocation?.address)?.address || locationOptions[0]?.address || '');
  const [customAddress, setCustomAddress] = useState('');
  const [severity, setSeverity] = useState('medium');
  const [fileName, setFileName] = useState('');
  const [shareName, setShareName] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const selectedLocation = locationOptions.find((option) => option.address === locationValue);
  const isCustom = locationValue === '__custom';
  const previewSeed = CATEGORY_SEED[category] || 'smoke';
  const selectedCategory = REPORT_CATEGORIES.find((item) => item.id === category);

  function validate() {
    const next = {};
    if (!category) next.category = 'Choose the closest category.';
    if (title.trim().length < 6) next.title = 'Add a short title of at least 6 characters.';
    if (description.trim().length < 20) next.description = 'Describe what you saw in at least 20 characters.';
    if (!locationValue) next.location = 'Select or enter a location.';
    if (isCustom && customAddress.trim().length < 5) next.location = 'Enter a more specific location.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function submit(event) {
    event.preventDefault();
    if (!validate()) return;
    const reference = `VS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const report = {
      id: generateId('report'),
      reference,
      category,
      categoryLabel: selectedCategory?.label || 'Other',
      title: title.trim(),
      description: description.trim(),
      address: isCustom ? customAddress.trim() : selectedLocation?.address || 'Mumbai',
      severity,
      reporter: shareName ? 'Demo reporter' : 'Anonymous',
      photo: fileName || 'No photo attached',
    };
    setSubmitted(report);
    addNotification({
      message: `Demo report ${reference} submitted: ${report.title}.`,
      timestamp: new Date().toISOString(),
      tone: 'info',
    });
  }

  function reset() {
    setSubmitted(null);
    setCategory('');
    setTitle('');
    setDescription('');
    setSeverity('medium');
    setFileName('');
    setShareName(false);
    setErrors({});
  }

  if (submitted) {
    return (
      <div className="space-y-4">
        <PageDemoBanner />

        <Panel className="mx-auto max-w-2xl text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-700"><CheckCircle2 className="h-7 w-7" /></span>
          <h1 className="mt-3 text-xl font-semibold text-navy-900">Report submitted in the demo</h1>
          <p className="mt-1 text-sm text-slate-500">Nothing was sent to a real authority. The entry below is stored only in this prototype session.</p>

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-left">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Reference</p>
                <p className="font-mono text-lg font-bold text-navy-900">{submitted.reference}</p>
              </div>
              <Badge variant="success">Submitted</Badge>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <InlineMetric label="Category" value={submitted.categoryLabel} />
              <InlineMetric label="Severity" value={submitted.severity} />
              <InlineMetric label="Location" value={submitted.address} className="col-span-2" />
              <InlineMetric label="Photo" value={submitted.photo} className="col-span-2" />
              <InlineMetric label="Reporter" value={submitted.reporter} className="col-span-2" />
            </div>
            <div className="mt-3">
              <p className="text-[11px] font-semibold text-navy-800">{submitted.title}</p>
              <p className="mt-0.5 text-[11px] leading-5 text-slate-600">{submitted.description}</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Button variant="secondary" size="sm" onClick={reset}>Submit another demo report</Button>
            <Link to="/citizen/community" className="inline-flex items-center gap-1 rounded-lg bg-primary-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-primary-700">
              View community reports <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <p className="mt-3 text-[10px] text-slate-400">For a real emergency or health concern, contact the appropriate local authority or emergency service.</p>
        </Panel>

        <FeatureBackgroundCard featureKey="citizen-report" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <PageDemoBanner />

      <PageIntro
        eyebrow="Community input · local observation"
        title="Report pollution"
        description="Share something you can see or smell in your area. Clear location details and a photo description help a reviewer understand the observation. Submissions stay in this prototype."
        actions={<Badge variant="outline-primary"><Camera className="mr-1 h-3 w-3" /> Demo form</Badge>}
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <form onSubmit={submit} className="space-y-4 xl:col-span-8" noValidate>
          <Panel>
            <div className="flex items-center justify-between gap-2">
              <SectionTitle title="1 · What are you reporting?" description="Choose the closest category. You can add detail below." />
              <span className="text-[10px] font-medium text-slate-400">Required</span>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {REPORT_CATEGORIES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCategory(item.id)}
                  className={cn(
                    'rounded-lg border p-3 text-left transition-colors',
                    category === item.id ? 'border-primary-300 bg-primary-50/60 ring-1 ring-primary-200' : 'border-slate-200 hover:bg-slate-50'
                  )}
                  aria-pressed={category === item.id}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-navy-900">{item.label}</span>
                    {category === item.id && <CheckCircle2 className="h-4 w-4 text-primary-700" />}
                  </div>
                  <p className="mt-0.5 text-[10px] leading-4 text-slate-500">{item.description}</p>
                </button>
              ))}
            </div>
            {errors.category && <p className="mt-1.5 text-[11px] font-medium text-red-600">{errors.category}</p>}
          </Panel>

          <Panel>
            <SectionTitle title="2 · Describe the observation" description="Facts are more useful than assumptions about who caused it." />
            <div className="mt-3 space-y-3">
              <div>
                <label htmlFor="report-title" className="mb-1 block text-xs font-medium text-slate-700">Short title</label>
                <Input id="report-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Waste burning behind the market" maxLength={90} />
                <div className="mt-1 flex items-center justify-between text-[10px] text-slate-400">
                  <span>{errors.title ? <span className="font-medium text-red-600">{errors.title}</span> : 'Keep it specific.'}</span>
                  <span>{title.length}/90</span>
                </div>
              </div>

              <div>
                <label htmlFor="report-description" className="mb-1 block text-xs font-medium text-slate-700">What did you see or smell?</label>
                <Textarea id="report-description" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Time, duration, colour of smoke, direction it was drifting, whether it was still happening…" maxLength={500} className="min-h-[110px]" />
                <div className="mt-1 flex items-center justify-between text-[10px] text-slate-400">
                  <span>{errors.description ? <span className="font-medium text-red-600">{errors.description}</span> : 'Avoid naming individuals or making a definite attribution.'}</span>
                  <span>{description.length}/500</span>
                </div>
              </div>

              <div>
                <p className="mb-1 text-xs font-medium text-slate-700">How strongly is it affecting the area?</p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {SEVERITIES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSeverity(item.id)}
                      className={cn('rounded-lg border px-2.5 py-2 text-left text-[11px] transition-colors', severity === item.id ? 'border-primary-300 bg-primary-50/60' : 'border-slate-200 hover:bg-slate-50')}
                      aria-pressed={severity === item.id}
                    >
                      <span className="block font-semibold capitalize text-navy-900">{item.id} · {item.label}</span>
                      <span className="mt-0.5 block text-[10px] leading-4 text-slate-500">{item.note}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Panel>

          <Panel>
            <SectionTitle title="3 · Where and when?" description="A useful location helps a reviewer compare the report with nearby stations." />
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="report-location" className="mb-1 block text-xs font-medium text-slate-700">Location</label>
                <select
                  id="report-location"
                  value={locationValue}
                  onChange={(event) => { setLocationValue(event.target.value); setErrors((prev) => ({ ...prev, location: undefined })); }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  {locationOptions.map((option) => <option key={option.address} value={option.address}>{option.label}</option>)}
                  <option value="__custom">Enter a custom location…</option>
                </select>
                {isCustom && (
                  <Input value={customAddress} onChange={(event) => setCustomAddress(event.target.value)} placeholder="Area, landmark or street" className="mt-2" />
                )}
                {errors.location && <p className="mt-1 text-[11px] font-medium text-red-600">{errors.location}</p>}
              </div>

              <div>
                <label htmlFor="report-photo" className="mb-1 block text-xs font-medium text-slate-700">Photo (optional)</label>
                <label htmlFor="report-photo" className="flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-600 hover:bg-slate-100">
                  <span className="flex min-w-0 items-center gap-2"><Camera className="h-4 w-4 flex-shrink-0 text-slate-400" /><span className="truncate">{fileName || 'Choose a demo image'}</span></span>
                  {fileName ? <X className="h-3.5 w-3.5 flex-shrink-0" onClick={(event) => { event.preventDefault(); setFileName(''); }} /> : <span className="text-[10px] font-medium text-primary-700">Browse</span>}
                </label>
                <input id="report-photo" type="file" accept="image/*" className="sr-only" onChange={(event) => setFileName(event.target.files?.[0]?.name || '')} />
                <p className="mt-1 text-[10px] text-slate-400">No file is uploaded. The filename is shown for the demo only.</p>
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2">
              <ReportThumb seed={previewSeed} className="h-24 w-32 flex-shrink-0" label="Report image preview" />
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-medium text-navy-800">Preview style</p>
                <p className="mt-0.5 text-[10px] leading-4 text-slate-500">The final prototype can show an uploaded photo here. This placeholder changes with the selected category.</p>
                <label className="mt-2 flex items-center gap-2 text-[11px] text-slate-600">
                  <input type="checkbox" checked={shareName} onChange={(event) => setShareName(event.target.checked)} className="h-3.5 w-3.5 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
                  Show me as a demo reporter rather than anonymous
                </label>
              </div>
            </div>
          </Panel>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3">
            <p className="flex items-center gap-1.5 text-[11px] text-slate-500"><ShieldCheck className="h-3.5 w-3.5" /> Demo submission · no real authority is notified.</p>
            <Button type="submit"><Send className="mr-1.5 h-4 w-4" /> Submit demo report</Button>
          </div>
        </form>

        <div className="space-y-4 xl:col-span-4">
          <Panel>
            <SectionTitle title="What makes a useful report" />
            <div className="mt-2 space-y-2">
              {[
                { icon: MapPin, title: 'Be specific about place', text: 'A landmark, street or colony helps more than “near my home”.' },
                { icon: Camera, title: 'Describe what is visible', text: 'Smoke colour, duration and direction are useful. Avoid guessing the source.' },
                { icon: CheckCircle2, title: 'Say whether it is ongoing', text: 'A current observation is easier to act on than an old one.' },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-2 rounded-lg bg-slate-50 p-2.5">
                  <item.icon className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary-700" />
                  <div>
                    <p className="text-[11px] font-semibold text-navy-900">{item.title}</p>
                    <p className="mt-0.5 text-[10px] leading-4 text-slate-500">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel>
            <SectionTitle title="What happens next" description="In the proposed workflow." />
            <ol className="mt-2 space-y-2">
              {[
                'The report enters the demonstration review queue.',
                'A reviewer checks the location, description and any nearby sensor context.',
                'The report may be verified, flagged as a possible duplicate, or rejected with a note.',
                'Verified reports can add context to a hotspot review, but do not prove a source.',
              ].map((step, index) => (
                <li key={step} className="flex items-start gap-2 text-[11px] leading-5 text-slate-600">
                  <span className="flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-primary-100 text-[9px] font-bold text-primary-700">{index + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </Panel>

          <Panel className="border-amber-200 bg-amber-50/60">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-900"><AlertTriangle className="h-3.5 w-3.5" /> Safety first</p>
            <p className="mt-1 text-[11px] leading-5 text-amber-900">Do not approach a fire, chemical spill or unsafe industrial site to take a photo. Keep a safe distance and contact the appropriate emergency service if there is immediate danger.</p>
          </Panel>

          <SourceNote>This form is a prototype. It does not send a report, store personal data on a server or trigger any official action.</SourceNote>
        </div>
      </div>

      <FeatureBackgroundCard featureKey="citizen-report" />
    </div>
  );
}
