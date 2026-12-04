// VAYUSETU - Citizen Health Guidance

import { useMemo, useState } from 'react';
import { Activity, AlertCircle, CheckCircle2, Clock, Heart, MapPin, ShieldAlert, Users, Wind } from 'lucide-react';
import { Badge } from '../../components/ui/UIComponents';
import { FeatureBackgroundCard } from '../../components/common/FeatureBackgroundCard';
import { PageDemoBanner } from '../../components/common/DemoLabel';
import {
  InlineMetric, PageIntro, Panel, ProgressBar, SectionTitle, SourceNote, StatCard,
} from '../../components/common/PageComponents';
import {
  AQI_CATEGORIES, HEALTH_GUIDANCE, MOCK_CITY_SUMMARY, MOCK_STATIONS, PROFILE_TYPES,
  getAQICategory, getAQICategoryInfo,
} from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { cn, findNearestStation } from '../../utils/helpers';

const PROFILE_GUIDANCE_KEY = {
  general: 'general',
  commuter: 'commuter',
  'outdoor-worker': 'outdoorWorker',
  active: 'activity',
};

const AUDIENCE_TABS = [
  { id: 'you', label: 'For you' },
  { id: 'sensitive', label: 'Sensitive groups' },
  { id: 'outdoor', label: 'Outdoor workers' },
  { id: 'commuter', label: 'Commuters' },
  { id: 'activity', label: 'Activity' },
];

const AUDIENCE_BODY = {
  you: 'profile',
  sensitive: 'sensitive',
  outdoor: 'outdoorWorker',
  commuter: 'commuter',
  activity: 'activity',
};

export default function HealthGuidance() {
  const { activeLocation, userProfile, setUserProfile } = useApp();
  const [audience, setAudience] = useState('you');

  const nearest = useMemo(() => (activeLocation ? findNearestStation(activeLocation.lat, activeLocation.lng, MOCK_STATIONS) : { station: MOCK_STATIONS[0], distance: 0 }), [activeLocation]);
  const aqi = nearest.station.readings.aqi ?? MOCK_CITY_SUMMARY.overallAQI;
  const category = getAQICategory(aqi);
  const info = getAQICategoryInfo(aqi);
  const guidance = HEALTH_GUIDANCE[category.key] || HEALTH_GUIDANCE.moderate;
  const profile = PROFILE_TYPES.find((item) => item.id === userProfile) || PROFILE_TYPES[0];
  const profileKey = PROFILE_GUIDANCE_KEY[profile.id] || 'general';
  const bodyKey = audience === 'you' ? profileKey : AUDIENCE_BODY[audience];
  const bodyText = guidance[bodyKey] || guidance.general;

  return (
    <div className="space-y-4">
      <PageDemoBanner />

      <PageIntro
        eyebrow="Health · practical precautions"
        title="Health guidance"
        description="Translate the AQI band into practical precautions for your routine. Choose the profile that best matches your day; guidance is general information, not a diagnosis."
        actions={<Badge variant="outline-primary"><Heart className="mr-1 h-3 w-3" /> Demo AQI {aqi}</Badge>}
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Current AQI" value={aqi} icon={Activity} tone={aqi > 150 ? 'danger' : aqi > 100 ? 'warning' : 'success'} hint={info.label} />
        <StatCard label="Nearest station" value={nearest.station.name} icon={MapPin} tone="teal" hint={`${nearest.distance.toFixed(1)} km from ${activeLocation?.name || 'your area'}`} />
        <StatCard label="Your profile" value={profile.label} icon={Users} tone="sky" hint={profile.description} />
        <StatCard label="Band range" value={info.range} icon={Wind} tone="neutral" hint="CPCB-style demonstration band" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="space-y-4 xl:col-span-8">
          <Panel className="overflow-hidden p-0">
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl" style={{ backgroundColor: `${info.color}18`, color: info.color }}>
                  <Heart className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Today's headline</p>
                  <h2 className="mt-0.5 text-xl font-semibold text-navy-900">{guidance.headline}</h2>
                  <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">{guidance.general}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono text-4xl font-extrabold leading-none" style={{ color: info.color }}>{aqi}</p>
                <p className="mt-1 text-[11px] font-medium" style={{ color: info.color }}>{info.label}</p>
              </div>
            </div>

            <div className="scrollbar-thin flex gap-1 overflow-x-auto border-y border-slate-100 bg-slate-50 px-4 py-2" role="tablist" aria-label="Guidance audience">
              {AUDIENCE_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={audience === tab.id}
                  onClick={() => setAudience(tab.id)}
                  className={cn('whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors', audience === tab.id ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-500 hover:text-navy-700')}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-5">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-700" />
                <div>
                  <p className="text-xs font-semibold text-navy-900">{audience === 'you' ? `For ${profile.label.toLowerCase()}` : AUDIENCE_TABS.find((tab) => tab.id === audience)?.label}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{bodyText}</p>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                <InlineMetric label="Best time to be outdoors" value={guidance.window} />
                <InlineMetric label="Activity advice" value={guidance.activity} />
              </div>
            </div>
          </Panel>

          <Panel>
            <SectionTitle title="Guidance across AQI bands" description="The same demo snapshot, explained for each band." />
            <div className="mt-3 space-y-2">
              {AQI_CATEGORIES.map((band) => {
                const bandGuidance = HEALTH_GUIDANCE[band.key];
                const active = band.key === category.key;
                return (
                  <div key={band.key} className={cn('rounded-lg border p-3', active ? 'border-primary-300 bg-primary-50/50' : 'border-slate-200')}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: band.color }} />
                        <p className="text-xs font-semibold text-navy-900">{band.label}</p>
                        <span className="font-mono text-[10px] text-slate-400">{band.range}</span>
                        {active && <Badge variant="primary">Now</Badge>}
                      </div>
                      <span className="text-[10px] text-slate-500">{bandGuidance.headline}</span>
                    </div>
                    <p className="mt-1 text-[11px] leading-5 text-slate-600">{bandGuidance.general}</p>
                    <p className="mt-1 text-[11px] leading-5 text-slate-500"><span className="font-medium text-slate-600">Sensitive groups:</span> {bandGuidance.sensitive}</p>
                  </div>
                );
              })}
            </div>
          </Panel>
        </div>

        <div className="space-y-4 xl:col-span-4">
          <Panel>
            <SectionTitle title="Choose your profile" description="This personalises the guidance text on this page." />
            <div className="mt-2 space-y-1.5">
              {PROFILE_TYPES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setUserProfile(item.id)}
                  className={cn(
                    'flex w-full items-start justify-between gap-2 rounded-lg border px-3 py-2 text-left transition-colors',
                    userProfile === item.id ? 'border-primary-300 bg-primary-50/60' : 'border-slate-200 hover:bg-slate-50'
                  )}
                  aria-pressed={userProfile === item.id}
                >
                  <span>
                    <span className="block text-xs font-semibold text-navy-900">{item.label}</span>
                    <span className="mt-0.5 block text-[10px] leading-4 text-slate-500">{item.description}</span>
                  </span>
                  {userProfile === item.id && <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-700" />}
                </button>
              ))}
            </div>
            <p className="mt-2 text-[10px] text-slate-400">Profile choice is saved locally in this prototype.</p>
          </Panel>

          <Panel>
            <SectionTitle title="Who may be more sensitive" description="General public-health information." />
            <div className="mt-2 space-y-2">
              {[
                { icon: Heart, title: 'Heart or lung conditions', text: 'Asthma, COPD and heart conditions can make symptoms more likely during higher pollution.' },
                { icon: Users, title: 'Children and older adults', text: 'These groups may be more vulnerable to the same level of exposure.' },
                { icon: ShieldAlert, title: 'Pregnant people', text: 'Take extra care and follow advice from your healthcare provider.' },
                { icon: Activity, title: 'Outdoor workers and exercisers', text: 'Long or intense exertion increases the amount of air breathed in.' },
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

          <Panel className="border-amber-200 bg-amber-50/60">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-900"><AlertCircle className="h-3.5 w-3.5" /> When to seek help</p>
            <p className="mt-1 text-[11px] leading-5 text-amber-900">If you experience chest pain, severe breathlessness, wheezing that does not settle, or other concerning symptoms, seek medical advice promptly. Do not rely on this prototype for a health decision.</p>
            <p className="mt-2 flex items-center gap-1 text-[10px] text-amber-700"><Clock className="h-3 w-3" /> Emergency symptoms need urgent medical care, not an app.</p>
          </Panel>

          <Panel>
            <SectionTitle title="Exposure basics" />
            <div className="mt-2 space-y-1.5 text-[11px] text-slate-600">
              {[
                'Prefer a lower-traffic route when walking or cycling.',
                'Keep windows closed near busy roads during peak hours.',
                'Use public transport or a closed vehicle in heavy traffic.',
                'Move strenuous exercise indoors when the band is higher.',
              ].map((item) => (
                <p key={item} className="flex items-start gap-1.5"><CheckCircle2 className="mt-0.5 h-3 w-3 flex-shrink-0 text-green-600" /> {item}</p>
              ))}
            </div>
            <ProgressBar value={aqi} tone={aqi > 150 ? 'danger' : 'warning'} showLabel={false} className="mt-2" />
            <p className="mt-1 text-[10px] text-slate-400">Bar shows the current demo AQI on a 0–300 visual scale.</p>
          </Panel>

          <SourceNote>Health text is general demo content, not medical advice or a personal risk assessment. Seek advice from a qualified healthcare provider for your own situation.</SourceNote>
        </div>
      </div>

      <FeatureBackgroundCard featureKey="citizen-health" />
    </div>
  );
}
