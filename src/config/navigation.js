import {
  LayoutDashboard,
  Map,
  AlertTriangle,
  TrendingUp,
  Wind,
  Lightbulb,
  ClipboardList,
  Activity,
  FileText,
  Target,
  Home,
  MapPin,
  Calendar,
  Heart,
  Bell,
  AlertCircle,
  Users,
  Bookmark,
  SlidersHorizontal,
  Megaphone,
  Globe2,
} from 'lucide-react';

export const GOVERNMENT_NAV_ITEMS = [
  { key: 'overview', label: 'Overview', path: '/government/overview', icon: LayoutDashboard, description: 'City situation and priority actions' },
  { key: 'live-map', label: 'Live Air Quality Map', path: '/government/live-map', icon: Map, description: 'Station map and readings' },
  { key: 'hotspots', label: 'Find Pollution Hotspots', path: '/government/hotspots', icon: AlertTriangle, description: 'Persistent local pollution' },
  { key: 'predict', label: 'Predict Air Quality', path: '/government/predict', icon: TrendingUp, description: '24 / 48 / 72-hour outlook' },
  { key: 'why-rising', label: 'Why Is Pollution Rising?', path: '/government/why-rising', icon: Wind, description: 'Weather and activity context' },
  { key: 'recommendations', label: 'Recommendations', path: '/government/recommendations', icon: Lightbulb, description: 'Reviewable action options' },
  { key: 'action-tracking', label: 'Action Tracking', path: '/government/action-tracking', icon: ClipboardList, description: 'Department action status' },
  { key: 'sensor-health', label: 'Sensor & Data Quality', path: '/government/sensor-health', icon: Activity, description: 'Station reliability and freshness' },
  { key: 'citizen-reports', label: 'Citizen Reports Review', path: '/government/citizen-reports', icon: FileText, description: 'Verify community observations' },
  { key: 'regional', label: 'Regional Pollution Movement', path: '/government/regional', icon: Globe2, description: 'Upwind and downwind context' },
  { key: 'progress', label: 'City Clean Air Progress', path: '/government/progress', icon: Target, description: 'Trends and intervention progress' },
];

export const CITIZEN_NAV_ITEMS = [
  { key: 'my-air', label: 'My Air Today', path: '/citizen/my-air', icon: Home, description: 'Your local air snapshot' },
  { key: 'air-map', label: 'Air Quality Map', path: '/citizen/air-map', icon: MapPin, description: 'Explore nearby stations' },
  { key: 'forecast', label: 'My Air Forecast', path: '/citizen/forecast', icon: Calendar, description: 'Plan the next 24–72 hours' },
  { key: 'health', label: 'Health Guidance', path: '/citizen/health', icon: Heart, description: 'Practical precautions by AQI' },
  { key: 'alerts', label: 'Local Alerts', path: '/citizen/alerts', icon: Bell, description: 'Area-specific updates' },
  { key: 'report', label: 'Report Pollution', path: '/citizen/report', icon: AlertCircle, description: 'Submit a local observation' },
  { key: 'community', label: 'Community Reports', path: '/citizen/community', icon: Users, description: 'Nearby reports and review status' },
  { key: 'locations', label: 'My Locations', path: '/citizen/locations', icon: Bookmark, description: 'Saved places and comparison' },
  { key: 'personalise', label: 'Personalised Air Experience', path: '/citizen/personalise', icon: SlidersHorizontal, description: 'Optional routine preferences' },
  { key: 'advisories', label: 'Official Advisories', path: '/citizen/advisories', icon: Megaphone, description: 'Issued public guidance' },
];

export const PORTALS = {
  government: { label: 'Government Portal', home: '/government/overview', nav: GOVERNMENT_NAV_ITEMS },
  citizen: { label: 'Citizen Portal', home: '/citizen/my-air', nav: CITIZEN_NAV_ITEMS },
};
