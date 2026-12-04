// VAYUSETU - Citizen Personalised Air Experience

import { useMemo, useState } from 'react';
import {
  Activity, ArrowRight, Bell, Briefcase, Bus, Calendar, Car, CheckCircle2, Heart, Home,
  MapPin, RotateCcw, SlidersHorizontal, Sparkles, User, Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Button, Toggle } from '../../components/ui/UIComponents';
import { FeatureBackgroundCard } from '../../components/common/FeatureBackgroundCard';
import { PageDemoBanner } from '../../components/common/DemoLabel';
import {
  InlineMetric, PageIntro, Panel, SectionTitle, SourceNote, StatCard,
} from '../../components/common/PageComponents';
import {
  HEALTH_GUIDANCE, MOCK_STATIONS, PERSONALISATION_PREFERENCES, PROFILE_TYPES,
  getAQICategory, getAQICategoryInfo,
} from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { cn, findNearestStation, loadFromStorage, saveToStorage } from '../../utils/helpers';

const STORAGE_KEY = 'vayusetu_personalisation_v1';

const DEFAULTS = {
  commute: 'bus-train',
  activity: 'leisure',
  priority: 'health',
  alertPref: true,
  healthTips: true,
  forecastReminders: true,
  communityUpdates: true,
};

const COMMUTE_ICON = { 'walk-cycle': Activity, 'bus-train': Bus, car: Car, home: Home };
const ACTIVITY_ICON = { exercise: Activity, 'work-outdoors': Briefcase, leisure: Sparkles, indoors: Home };
const PRIORITY_ICON = { health: Heart, forecast: Calendar, alerts: Bell, community: Users };

const CARD_CONTENT = {
  health: { title: 'Health guidance first', text: 'Your band-specific precautions appear at the top of the home screen.' },
  forecast: { title: 'Plan my day', text: 'The forecast and best-time window appear before other modules.' },
  alerts: { title: 'Stay informed', text: 'Area alerts and official advisories are surfaced near the top.' },
  community: { title: 'Community updates', text: 'Nearby reports and local observations appear earlier in the feed.' },
  station: { title: 'Nearest station', text: 'A quick comparison with the closest demonstration monitor.' },
};

export default function PersonalisedExperience() {
  const { activeLocation, userProfile, setUserProfile, addNotification } = useApp();
  const [prefs, setPrefs] = useState(() => ({ ...DEFAULTS, ...loadFromStorage(STORAGE_KEY, {}) }));
  const [toast, setToast] = useState('');

  const nearest = useMemo(() => (activeLocation ? findNearestStation(activeLocation.lat, activeLocation.lng, MOCK_STATIONS) : { station: MOCK_STATIONS[0], distance: 0 }), [activeLocation]);
  const aqi = nearest.station.readings.aqi ?? 136;
  const category = getAQICategory(aqi);
  const info = getAQICategoryInfo(aqi);
  const guidance = HEALTH_GUIDANCE[category.key] || HEALTH_GUIDANCE.moderate;
  const profile = PROFILE_TYPES.find((item) => item.id === userProfile) || PROFILE_TYPES[0];
  const commute = PERSONALISATION_PREFERENCES.commute.find((item) => item.id === prefs.commute) || PERSONALISATION_PREFERENCES.commute[0];
  const activity = PERSONALISATION_PREFERENCES.activity.find((item) => item.id === prefs.activity) || PERSONALISATION_PREFERENCES.activity[0];
  const priority = PERSONALISATION_PREFERENCES.priority.find((item) => item.id === prefs.priority) || PERSONALISATION_PREFERENCES.priority[0];

  const cardOrder = useMemo(() => {
    const base = ['health', 'forecast', 'alerts', 'community', 'station'];
    const first = prefs.priority === 'health' ? 'health' : prefs.priority === 'forecast' ? 'forecast' : prefs.priority === 'alerts' ? 'alerts' : 'community';
    return [first, ...base.filter((key) => key !== first)];
  }, [prefs.priority]);

  function updatePref(key, value) {
    setPrefs((prev) => ({ ...prev, [key]: value }));
  }

  function save() {
    saveToStorage(STORAGE_KEY, prefs);
    addNotification({
      message: `Demo preferences saved for ${profile.label.toLowerCase()} with ${priority.label.toLowerCase()}.`,
      timestamp: new Date().toISOString(),
      tone: 'info',
    });
    setToast('Preferences saved in this browser. The home screen preview below reflects the order.');
  }

  function reset() {
    setPrefs({ ...DEFAULTS });
    saveToStorage(STORAGE_KEY, DEFAULTS);
    setToast('Preferences reset to the demo defaults.');
  }

  return (
    <div className="space-y-4">
      <PageDemoBanner />

      <PageIntro
        eyebrow="Personalisation · optional routine"
        title="Personalised air experience"
        description="Choose what matters for your day. The prototype then reorders the home-screen modules and adjusts the guidance copy. Personalisation is optional and stored only in this browser."
        actions={<Badge variant="outline-primary"><SlidersHorizontal className="mr-1 h-3 w-3" /> {profile.label}</Badge>}
      />

      {toast && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-2.5 text-xs text-green-800">
          <span className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5" /> {toast}</span>
          <button type="button" onClick={() => setToast('')} className="font-medium hover:underline">Dismiss</button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Profile" value={profile.label} icon={User} tone="primary" hint={profile.description} />
        <StatCard label="Commute" value={commute.label} icon={COMMUTE_ICON[prefs.commute] || Bus} tone="sky" hint={commute.note} />
        <StatCard label="Activity" value={activity.label} icon={ACTIVITY_ICON[prefs.activity] || Activity} tone="teal" hint={activity.note} />
        <StatCard label="Priority" value={priority.label} icon={PRIORITY_ICON[prefs.priority] || Heart} tone="warning" hint="Controls the preview order" />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <div className="space-y-4 xl:col-span-7">
          <Panel>
            <SectionTitle title="1 · Your profile" description="This also changes the guidance copy on the Health page." />
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {PROFILE_TYPES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setUserProfile(item.id)}
                  className={cn('rounded-lg border p-3 text-left transition-colors', userProfile === item.id ? 'border-primary-300 bg-primary-50/60 ring-1 ring-primary-200' : 'border-slate-200 hover:bg-slate-50')}
                  aria-pressed={userProfile === item.id}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-navy-900">{item.label}</span>
                    {userProfile === item.id && <CheckCircle2 className="h-4 w-4 text-primary-700" />}
                  </div>
                  <p className="mt-0.5 text-[10px] leading-4 text-slate-500">{item.description}</p>
                </button>
              ))}
            </div>
          </Panel>

          <Panel>
            <SectionTitle title="2 · Your routine" description="Pick one option in each group. These are optional preferences." />
            <div className="mt-3 space-y-4">
              {[
                { key: 'commute', label: 'How you usually travel', options: PERSONALISATION_PREFERENCES.commute, icons: COMMUTE_ICON },
                { key: 'activity', label: 'What you do outdoors', options: PERSONALISATION_PREFERENCES.activity, icons: ACTIVITY_ICON },
                { key: 'priority', label: 'What you want to see first', options: PERSONALISATION_PREFERENCES.priority, icons: PRIORITY_ICON },
              ].map((group) => (
                <div key={group.key}>
                  <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">{group.label}</p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {group.options.map((option) => {
                      const Icon = group.icons[option.id] || Activity;
                      const active = prefs[group.key] === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => updatePref(group.key, option.id)}
                          className={cn('flex items-start gap-2 rounded-lg border p-2.5 text-left transition-colors', active ? 'border-primary-300 bg-primary-50/60' : 'border-slate-200 hover:bg-slate-50')}
                          aria-pressed={active}
                        >
                          <Icon className={cn('mt-0.5 h-4 w-4 flex-shrink-0', active ? 'text-primary-700' : 'text-slate-400')} />
                          <span>
                            <span className="block text-[11px] font-semibold text-navy-900">{option.label}</span>
                            <span className="mt-0.5 block text-[10px] leading-4 text-slate-500">{option.note}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel>
            <SectionTitle title="3 · What to show" description="Prototype notification and content toggles." />
            <div className="mt-2 divide-y divide-slate-100">
              {[
                { key: 'alertPref', label: 'Local alerts', description: 'Surface demonstration area alerts in the header and home screen.' },
                { key: 'healthTips', label: 'Health tips', description: 'Include practical precautions based on the current AQI band.' },
                { key: 'forecastReminders', label: 'Forecast reminders', description: 'Offer a demo reminder for the best window of the day.' },
                { key: 'communityUpdates', label: 'Community updates', description: 'Include nearby citizen reports in the home feed.' },
              ].map((item) => (
                <div key={item.key} className="py-2.5 first:pt-0 last:pb-0">
                  <Toggle checked={prefs[item.key]} onChange={(value) => updatePref(item.key, value)} label={item.label} description={item.description} />
                </div>
              ))}
            </div>
          </Panel>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-3">
            <p className="flex items-center gap-1.5 text-[11px] text-slate-500"><SwatchIcon /> Preferences stay in this browser for the demo.</p>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" onClick={reset}><RotateCcw className="mr-1.5 h-3.5 w-3.5" /> Reset</Button>
              <Button size="sm" onClick={save}><CheckCircle2 className="mr-1.5 h-3.5 w-3.5" /> Save preferences</Button>
            </div>
          </div>
        </div>

        <div className="space-y-4 xl:col-span-5">
          <Panel className="sticky top-20">
            <div className="flex items-start justify-between gap-2">
              <SectionTitle title="Home-screen preview" description="How the citizen home page would be arranged." />
              <Badge variant="outline-primary">{profile.label}</Badge>
            </div>

            <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-400">Demo AQI near {activeLocation?.name || 'you'}</p>
                  <p className="text-3xl font-extrabold leading-none" style={{ color: info.color }}>{aqi}</p>
                  <p className="text-[11px] font-medium" style={{ color: info.color }}>{info.label}</p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: `${info.color}18`, color: info.color }}><MapPin className="h-5 w-5" /></span>
              </div>
              <p className="mt-2 text-[11px] leading-5 text-slate-600">{guidance.headline}. {guidance[profile.id === 'commuter' ? 'commuter' : profile.id === 'outdoor-worker' ? 'outdoorWorker' : profile.id === 'active' ? 'activity' : 'sensitive']}</p>
            </div>

            <div className="mt-3 space-y-2">
              {cardOrder.map((key, index) => {
                const content = CARD_CONTENT[key];
                return (
                  <div key={key} className="flex items-start gap-2 rounded-lg border border-slate-200 bg-white p-2.5">
                    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary-100 text-[9px] font-bold text-primary-700">{index + 1}</span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-navy-900">{content.title}</p>
                      <p className="mt-0.5 text-[10px] leading-4 text-slate-500">
                        {key === 'health' ? `${guidance.headline}. ${profile.id === 'commuter' ? guidance.commuter : profile.id === 'outdoor-worker' ? guidance.outdoorWorker : profile.id === 'active' ? guidance.activity : guidance.sensitive}` : content.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <InlineMetric label="Travel" value={commute.label} />
              <InlineMetric label="Outdoors" value={activity.label} />
            </div>

            <Link to={prefs.priority === 'alerts' ? '/citizen/alerts' : prefs.priority === 'community' ? '/citizen/community' : '/citizen/my-air'} className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary-700 hover:text-primary-800">
              Open the live demo home screen <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Panel>
        </div>
      </div>

      <SourceNote>Personalisation is optional demo behaviour. Preferences are kept in localStorage and are not sent to a server. The preview does not reorder the real navigation, only the illustrated home feed.</SourceNote>

      <FeatureBackgroundCard featureKey="citizen-personalise" />
    </div>
  );
}

function SwatchIcon() {
  return <SlidersHorizontal className="h-3.5 w-3.5" />;
}
