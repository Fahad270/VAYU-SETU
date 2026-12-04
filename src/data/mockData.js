// VAYUSETU - Shared demo data
// Every value in this file is synthetic and used for the clickable prototype only.
// It does not represent live monitoring, an operational forecast or a government record.

export const DEMO_CITY = 'Mumbai';
export const DEMO_REGION = 'Mumbai Metropolitan Region, Maharashtra';
export const DEMO_CENTER = [19.076, 72.8777];
export const DEMO_LAST_UPDATED = '2026-12-04T09:30:00+05:30';
export const DEMO_LAST_UPDATED_LABEL = '04 Dec 2026, 09:30 IST';

const sensorSet = (state = 'normal') => [
  { type: 'PM2.5', status: state === 'offline' ? 'error' : 'normal', lastCalibration: '2026-11-12' },
  { type: 'PM10', status: state === 'offline' ? 'error' : state === 'warning' ? 'warning' : 'normal', lastCalibration: '2026-11-12' },
  { type: 'NO₂', status: state === 'offline' ? 'error' : 'normal', lastCalibration: '2026-10-28' },
  { type: 'SO₂', status: state === 'offline' ? 'error' : 'normal', lastCalibration: '2026-10-28' },
  { type: 'CO', status: state === 'offline' ? 'error' : 'normal', lastCalibration: '2026-11-05' },
  { type: 'O₃', status: state === 'offline' ? 'error' : 'normal', lastCalibration: '2026-11-05' },
];

export const MOCK_STATIONS = [
  {
    id: 'STN-01', name: 'Colaba', area: 'South Mumbai', lat: 18.9067, lng: 72.8147,
    address: 'Colaba Causeway, South Mumbai', status: 'online', lastUpdated: '2026-12-04T09:26:00+05:30',
    readings: { pm25: 44, pm10: 78, no2: 26, so2: 9, co: 0.6, o3: 52, aqi: 82, aqiCategory: 'moderate' },
    sensors: sensorSet(),
    uptime: 99.4, completeness: 98, missingReadings: 1, staleMinutes: 4, flatline: false,
    calibrationStatus: 'current', lastCalibration: '2026-11-12', nextCalibration: '2027-02-10',
  },
  {
    id: 'STN-02', name: 'Worli Sea Face', area: 'South Mumbai', lat: 19.0176, lng: 72.8152,
    address: 'Worli Sea Face, Mumbai', status: 'online', lastUpdated: '2026-12-04T09:28:00+05:30',
    readings: { pm25: 52, pm10: 89, no2: 31, so2: 11, co: 0.8, o3: 49, aqi: 96, aqiCategory: 'moderate' },
    sensors: sensorSet(),
    uptime: 98.9, completeness: 97, missingReadings: 2, staleMinutes: 2, flatline: false,
    calibrationStatus: 'current', lastCalibration: '2026-11-08', nextCalibration: '2027-02-06',
  },
  {
    id: 'STN-03', name: 'Bandra West', area: 'Western Suburbs', lat: 19.0596, lng: 72.8295,
    address: 'Bandra West, Mumbai', status: 'online', lastUpdated: '2026-12-04T09:25:00+05:30',
    readings: { pm25: 64, pm10: 104, no2: 38, so2: 13, co: 1.0, o3: 47, aqi: 118, aqiCategory: 'unhealthy-sensitive' },
    sensors: sensorSet(),
    uptime: 99.1, completeness: 96, missingReadings: 3, staleMinutes: 5, flatline: false,
    calibrationStatus: 'current', lastCalibration: '2026-11-16', nextCalibration: '2027-02-14',
  },
  {
    id: 'STN-04', name: 'Andheri West', area: 'Western Suburbs', lat: 19.1364, lng: 72.8296,
    address: 'Andheri West, Mumbai', status: 'online', lastUpdated: '2026-12-04T09:27:00+05:30',
    readings: { pm25: 84, pm10: 132, no2: 46, so2: 16, co: 1.3, o3: 43, aqi: 151, aqiCategory: 'unhealthy' },
    sensors: sensorSet(),
    uptime: 97.8, completeness: 95, missingReadings: 4, staleMinutes: 3, flatline: false,
    calibrationStatus: 'current', lastCalibration: '2026-11-05', nextCalibration: '2027-02-03',
  },
  {
    id: 'STN-05', name: 'Powai', area: 'Eastern Suburbs', lat: 19.1197, lng: 72.9051,
    address: 'Powai, Mumbai', status: 'online', lastUpdated: '2026-12-04T09:24:00+05:30',
    readings: { pm25: 71, pm10: 114, no2: 39, so2: 12, co: 1.0, o3: 45, aqi: 132, aqiCategory: 'unhealthy-sensitive' },
    sensors: sensorSet(),
    uptime: 98.6, completeness: 97, missingReadings: 2, staleMinutes: 6, flatline: false,
    calibrationStatus: 'current', lastCalibration: '2026-11-18', nextCalibration: '2027-02-16',
  },
  {
    id: 'STN-06', name: 'BKC', area: 'Central Mumbai', lat: 19.0670, lng: 72.8687,
    address: 'Bandra Kurla Complex, Mumbai', status: 'online', lastUpdated: '2026-12-04T09:29:00+05:30',
    readings: { pm25: 87, pm10: 141, no2: 52, so2: 15, co: 1.5, o3: 40, aqi: 156, aqiCategory: 'unhealthy' },
    sensors: sensorSet(),
    uptime: 99.0, completeness: 99, missingReadings: 0, staleMinutes: 1, flatline: false,
    calibrationStatus: 'current', lastCalibration: '2026-11-20', nextCalibration: '2027-02-18',
  },
  {
    id: 'STN-07', name: 'Sion', area: 'Central Mumbai', lat: 19.0435, lng: 72.8620,
    address: 'Sion Circle, Mumbai', status: 'online', lastUpdated: '2026-12-04T09:23:00+05:30',
    readings: { pm25: 78, pm10: 126, no2: 44, so2: 18, co: 1.2, o3: 42, aqi: 142, aqiCategory: 'unhealthy-sensitive' },
    sensors: sensorSet(),
    uptime: 97.2, completeness: 94, missingReadings: 5, staleMinutes: 7, flatline: false,
    calibrationStatus: 'due-soon', lastCalibration: '2026-08-14', nextCalibration: '2026-12-12',
  },
  {
    id: 'STN-08', name: 'Chembur', area: 'Eastern Suburbs', lat: 19.0522, lng: 72.9005,
    address: 'Chembur East, Mumbai', status: 'online', lastUpdated: '2026-12-04T09:28:00+05:30',
    readings: { pm25: 112, pm10: 214, no2: 58, so2: 24, co: 1.8, o3: 38, aqi: 186, aqiCategory: 'unhealthy' },
    sensors: sensorSet(),
    uptime: 98.4, completeness: 96, missingReadings: 3, staleMinutes: 2, flatline: false,
    calibrationStatus: 'current', lastCalibration: '2026-11-22', nextCalibration: '2027-02-20',
  },
  {
    id: 'STN-09', name: 'Malad West', area: 'Western Suburbs', lat: 19.1860, lng: 72.8484,
    address: 'Malad West, Mumbai', status: 'warning', lastUpdated: '2026-12-04T08:52:00+05:30',
    readings: { pm25: 69, pm10: 118, no2: 36, so2: 14, co: 1.1, o3: 45, aqi: 127, aqiCategory: 'unhealthy-sensitive' },
    sensors: sensorSet('warning'),
    uptime: 86.7, completeness: 81, missingReadings: 18, staleMinutes: 38, flatline: true,
    calibrationStatus: 'overdue', lastCalibration: '2026-07-20', nextCalibration: '2026-11-18',
  },
  {
    id: 'STN-10', name: 'Thane West', area: 'Thane', lat: 19.2183, lng: 72.9781,
    address: 'Thane West, Maharashtra', status: 'online', lastUpdated: '2026-12-04T09:26:00+05:30',
    readings: { pm25: 93, pm10: 156, no2: 49, so2: 20, co: 1.4, o3: 41, aqi: 164, aqiCategory: 'unhealthy' },
    sensors: sensorSet(),
    uptime: 96.8, completeness: 93, missingReadings: 6, staleMinutes: 4, flatline: false,
    calibrationStatus: 'current', lastCalibration: '2026-11-02', nextCalibration: '2027-01-31',
  },
  {
    id: 'STN-11', name: 'Vashi', area: 'Navi Mumbai', lat: 19.0771, lng: 72.9986,
    address: 'Vashi, Navi Mumbai', status: 'online', lastUpdated: '2026-12-04T09:25:00+05:30',
    readings: { pm25: 76, pm10: 124, no2: 42, so2: 17, co: 1.2, o3: 44, aqi: 138, aqiCategory: 'unhealthy-sensitive' },
    sensors: sensorSet(),
    uptime: 98.0, completeness: 95, missingReadings: 4, staleMinutes: 5, flatline: false,
    calibrationStatus: 'current', lastCalibration: '2026-11-11', nextCalibration: '2027-02-09',
  },
  {
    id: 'STN-12', name: 'Kalyan', area: 'Thane', lat: 19.2437, lng: 73.1355,
    address: 'Kalyan West, Maharashtra', status: 'offline', lastUpdated: '2026-12-03T18:40:00+05:30',
    readings: { pm25: null, pm10: null, no2: null, so2: null, co: null, o3: null, aqi: null, aqiCategory: 'unknown' },
    sensors: sensorSet('offline'),
    uptime: 0, completeness: 0, missingReadings: 144, staleMinutes: 890, flatline: true,
    calibrationStatus: 'overdue', lastCalibration: '2026-06-28', nextCalibration: '2026-10-26',
  },
];

export const MOCK_HOTSPOTS = [
  {
    id: 'HS-01', name: 'Chembur Industrial Belt', area: 'Chembur East', lat: 19.0522, lng: 72.9005,
    radius: 2.4, severity: 'critical', aqi: 186, pm25: 112, pm10: 214, duration: '5 days',
    durationHours: 120, affectedArea: '7.8 km²', populationAffected: 118000,
    confidence: 86, persistence: 'Persistent for 5 consecutive days',
    primaryPollutants: ['PM2.5', 'PM10', 'SO₂'],
    possibleSources: [
      'Petrochemical and refinery cluster in the eastern industrial belt',
      'Diesel goods traffic on the Vashi bridge approach roads',
      'Construction dust from ongoing metro corridor works',
    ],
    evidence: {
      persistentReadings: true,
      multipleStations: true,
      weatherStagnation: true,
      industrialProximity: true,
    },
    trend: 'worsening',
    lastUpdated: DEMO_LAST_UPDATED,
    trendSeries: [
      { time: '03 Dec 06:00', aqi: 154, pm25: 88 }, { time: '03 Dec 12:00', aqi: 168, pm25: 97 },
      { time: '03 Dec 18:00', aqi: 181, pm25: 108 }, { time: '04 Dec 00:00', aqi: 172, pm25: 101 },
      { time: '04 Dec 06:00', aqi: 178, pm25: 105 }, { time: '04 Dec 09:00', aqi: 186, pm25: 112 },
    ],
  },
  {
    id: 'HS-02', name: 'Sewri–Wadala Port Corridor', area: 'Wadala', lat: 19.0176, lng: 72.8560,
    radius: 1.9, severity: 'critical', aqi: 174, pm25: 103, pm10: 196, duration: '4 days',
    durationHours: 96, affectedArea: '5.2 km²', populationAffected: 76000,
    confidence: 79, persistence: 'High hourly readings for 4 days',
    primaryPollutants: ['PM2.5', 'PM10', 'NO₂'],
    possibleSources: [
      'Port and freight movement on the eastern corridor',
      'Road dust from heavy goods vehicle movement',
      'Intermittent waste burning in nearby redevelopment sites',
    ],
    evidence: {
      persistentReadings: true,
      multipleStations: true,
      weatherStagnation: true,
      industrialProximity: false,
    },
    trend: 'stable',
    lastUpdated: DEMO_LAST_UPDATED,
    trendSeries: [
      { time: '03 Dec 06:00', aqi: 162, pm25: 94 }, { time: '03 Dec 12:00', aqi: 169, pm25: 99 },
      { time: '03 Dec 18:00', aqi: 176, pm25: 105 }, { time: '04 Dec 00:00', aqi: 170, pm25: 100 },
      { time: '04 Dec 06:00', aqi: 173, pm25: 102 }, { time: '04 Dec 09:00', aqi: 174, pm25: 103 },
    ],
  },
  {
    id: 'HS-03', name: 'Andheri East–Sakinaka', area: 'Andheri East', lat: 19.1080, lng: 72.8870,
    radius: 1.7, severity: 'high', aqi: 162, pm25: 96, pm10: 170, duration: '3 days',
    durationHours: 72, affectedArea: '4.6 km²', populationAffected: 142000,
    confidence: 74, persistence: 'Elevated during traffic peaks for 3 days',
    primaryPollutants: ['PM2.5', 'PM10', 'NO₂'],
    possibleSources: [
      'Airport approach road and commercial traffic',
      'Active construction sites without consistent dust barriers',
      'Diesel generator use during local power fluctuations',
    ],
    evidence: {
      persistentReadings: true,
      multipleStations: false,
      weatherStagnation: true,
      industrialProximity: false,
    },
    trend: 'worsening',
    lastUpdated: DEMO_LAST_UPDATED,
    trendSeries: [
      { time: '03 Dec 06:00', aqi: 142, pm25: 82 }, { time: '03 Dec 12:00', aqi: 151, pm25: 88 },
      { time: '03 Dec 18:00', aqi: 158, pm25: 93 }, { time: '04 Dec 00:00', aqi: 149, pm25: 87 },
      { time: '04 Dec 06:00', aqi: 156, pm25: 92 }, { time: '04 Dec 09:00', aqi: 162, pm25: 96 },
    ],
  },
  {
    id: 'HS-04', name: 'BKC–Mahim Junction', area: 'BKC / Mahim', lat: 19.0550, lng: 72.8540,
    radius: 1.4, severity: 'high', aqi: 148, pm25: 84, pm10: 148, duration: '2 days',
    durationHours: 48, affectedArea: '3.1 km²', populationAffected: 68000,
    confidence: 68, persistence: 'Elevated on working-day traffic peaks',
    primaryPollutants: ['PM2.5', 'PM10'],
    possibleSources: [
      'Peak-hour traffic at the BKC–Mahim junction',
      'Construction and road works around commercial blocks',
      'Road dust along the station approach roads',
    ],
    evidence: {
      persistentReadings: false,
      multipleStations: false,
      weatherStagnation: true,
      industrialProximity: false,
    },
    trend: 'improving',
    lastUpdated: DEMO_LAST_UPDATED,
    trendSeries: [
      { time: '03 Dec 06:00', aqi: 158, pm25: 91 }, { time: '03 Dec 12:00', aqi: 155, pm25: 89 },
      { time: '03 Dec 18:00', aqi: 152, pm25: 87 }, { time: '04 Dec 00:00', aqi: 149, pm25: 85 },
      { time: '04 Dec 06:00', aqi: 150, pm25: 86 }, { time: '04 Dec 09:00', aqi: 148, pm25: 84 },
    ],
  },
  {
    id: 'HS-05', name: 'Thane–Kalwa Industrial Area', area: 'Thane', lat: 19.2050, lng: 72.9970,
    radius: 2.0, severity: 'high', aqi: 164, pm25: 93, pm10: 156, duration: '4 days',
    durationHours: 96, affectedArea: '6.4 km²', populationAffected: 91000,
    confidence: 72, persistence: 'Persistent industrial-area readings for 4 days',
    primaryPollutants: ['PM2.5', 'PM10', 'SO₂'],
    possibleSources: [
      'Industrial units around Kalwa and Thane',
      'Goods vehicle movement on the Ghodbunder corridor',
      'Construction activity along the Thane creek belt',
    ],
    evidence: {
      persistentReadings: true,
      multipleStations: false,
      weatherStagnation: true,
      industrialProximity: true,
    },
    trend: 'stable',
    lastUpdated: DEMO_LAST_UPDATED,
    trendSeries: [
      { time: '03 Dec 06:00', aqi: 151, pm25: 86 }, { time: '03 Dec 12:00', aqi: 159, pm25: 90 },
      { time: '03 Dec 18:00', aqi: 167, pm25: 95 }, { time: '04 Dec 00:00', aqi: 161, pm25: 91 },
      { time: '04 Dec 06:00', aqi: 163, pm25: 93 }, { time: '04 Dec 09:00', aqi: 164, pm25: 93 },
    ],
  },
];

export const MOCK_CITY_SUMMARY = {
  overallAQI: 136,
  aqiCategory: 'unhealthy-sensitive',
  activeHotspots: 5,
  stationsOnline: 10,
  stationsWarning: 1,
  stationsOffline: 1,
  totalStations: 12,
  avgPM25: 75,
  avgPM10: 127,
  trend: 'worsening',
  trendValue: 8,
  alertsToday: 3,
  actionsPending: 6,
  actionsInProgress: 3,
  actionsCompleted: 14,
  actionsOverdue: 1,
  hotspotsResolvedThisMonth: 2,
  mitigationActionsThisMonth: 11,
  lastUpdated: DEMO_LAST_UPDATED,
  bestStation: { name: 'Colaba', aqi: 82 },
  worstStation: { name: 'Chembur', aqi: 186 },
};

export const MOCK_TODAY_TREND = [
  { time: '00:00', aqi: 118, pm25: 64, pm10: 108, temp: 25, humidity: 70 },
  { time: '01:00', aqi: 114, pm25: 62, pm10: 105, temp: 24, humidity: 72 },
  { time: '02:00', aqi: 111, pm25: 60, pm10: 102, temp: 24, humidity: 73 },
  { time: '03:00', aqi: 109, pm25: 59, pm10: 100, temp: 23, humidity: 74 },
  { time: '04:00', aqi: 112, pm25: 61, pm10: 103, temp: 23, humidity: 74 },
  { time: '05:00', aqi: 119, pm25: 65, pm10: 109, temp: 23, humidity: 73 },
  { time: '06:00', aqi: 126, pm25: 69, pm10: 116, temp: 24, humidity: 71 },
  { time: '07:00', aqi: 132, pm25: 73, pm10: 122, temp: 25, humidity: 68 },
  { time: '08:00', aqi: 135, pm25: 75, pm10: 126, temp: 26, humidity: 65 },
  { time: '09:00', aqi: 136, pm25: 75, pm10: 127, temp: 27, humidity: 62 },
];

export const MOCK_24H_TREND = [
  { time: '04 Dec 00:00', aqi: 118, pm25: 64, pm10: 108 },
  { time: '04 Dec 02:00', aqi: 111, pm25: 60, pm10: 102 },
  { time: '04 Dec 04:00', aqi: 112, pm25: 61, pm10: 103 },
  { time: '04 Dec 06:00', aqi: 126, pm25: 69, pm10: 116 },
  { time: '04 Dec 08:00', aqi: 135, pm25: 75, pm10: 126 },
  { time: '04 Dec 09:00', aqi: 136, pm25: 75, pm10: 127 },
];

export const MOCK_FORECAST = [
  { datetime: '2026-12-04T09:00:00+05:30', label: '04 Dec, 09:00', aqi: 136, pm25: 75, pm10: 127, confidence: 88, temp: 27, humidity: 62, windSpeed: 3.1, windDir: 'NE' },
  { datetime: '2026-12-04T12:00:00+05:30', label: '04 Dec, 12:00', aqi: 143, pm25: 79, pm10: 133, confidence: 86, temp: 29, humidity: 57, windSpeed: 3.8, windDir: 'NE' },
  { datetime: '2026-12-04T15:00:00+05:30', label: '04 Dec, 15:00', aqi: 149, pm25: 83, pm10: 139, confidence: 84, temp: 30, humidity: 54, windSpeed: 4.2, windDir: 'NNE' },
  { datetime: '2026-12-04T18:00:00+05:30', label: '04 Dec, 18:00', aqi: 158, pm25: 89, pm10: 148, confidence: 81, temp: 28, humidity: 60, windSpeed: 3.4, windDir: 'NNE' },
  { datetime: '2026-12-04T21:00:00+05:30', label: '04 Dec, 21:00', aqi: 151, pm25: 84, pm10: 141, confidence: 78, temp: 27, humidity: 65, windSpeed: 2.6, windDir: 'N' },
  { datetime: '2026-12-05T00:00:00+05:30', label: '05 Dec, 00:00', aqi: 138, pm25: 76, pm10: 130, confidence: 76, temp: 25, humidity: 70, windSpeed: 2.2, windDir: 'N' },
  { datetime: '2026-12-05T03:00:00+05:30', label: '05 Dec, 03:00', aqi: 129, pm25: 70, pm10: 121, confidence: 74, temp: 24, humidity: 73, windSpeed: 1.9, windDir: 'NNE' },
  { datetime: '2026-12-05T06:00:00+05:30', label: '05 Dec, 06:00', aqi: 135, pm25: 74, pm10: 126, confidence: 72, temp: 24, humidity: 72, windSpeed: 2.0, windDir: 'NE' },
  { datetime: '2026-12-05T09:00:00+05:30', label: '05 Dec, 09:00', aqi: 146, pm25: 81, pm10: 136, confidence: 72, temp: 26, humidity: 66, windSpeed: 2.8, windDir: 'NE' },
  { datetime: '2026-12-05T12:00:00+05:30', label: '05 Dec, 12:00', aqi: 153, pm25: 86, pm10: 144, confidence: 70, temp: 29, humidity: 58, windSpeed: 3.7, windDir: 'ENE' },
  { datetime: '2026-12-05T15:00:00+05:30', label: '05 Dec, 15:00', aqi: 161, pm25: 91, pm10: 152, confidence: 68, temp: 30, humidity: 55, windSpeed: 4.0, windDir: 'ENE' },
  { datetime: '2026-12-05T18:00:00+05:30', label: '05 Dec, 18:00', aqi: 168, pm25: 96, pm10: 161, confidence: 66, temp: 28, humidity: 61, windSpeed: 3.1, windDir: 'E' },
  { datetime: '2026-12-05T21:00:00+05:30', label: '05 Dec, 21:00', aqi: 155, pm25: 87, pm10: 146, confidence: 64, temp: 27, humidity: 66, windSpeed: 2.4, windDir: 'E' },
  { datetime: '2026-12-06T00:00:00+05:30', label: '06 Dec, 00:00', aqi: 142, pm25: 79, pm10: 134, confidence: 62, temp: 26, humidity: 70, windSpeed: 2.0, windDir: 'ESE' },
  { datetime: '2026-12-06T03:00:00+05:30', label: '06 Dec, 03:00', aqi: 133, pm25: 73, pm10: 125, confidence: 60, temp: 25, humidity: 73, windSpeed: 1.8, windDir: 'ESE' },
  { datetime: '2026-12-06T06:00:00+05:30', label: '06 Dec, 06:00', aqi: 138, pm25: 76, pm10: 130, confidence: 60, temp: 25, humidity: 72, windSpeed: 2.1, windDir: 'E' },
  { datetime: '2026-12-06T09:00:00+05:30', label: '06 Dec, 09:00', aqi: 149, pm25: 83, pm10: 139, confidence: 58, temp: 27, humidity: 66, windSpeed: 2.9, windDir: 'E' },
  { datetime: '2026-12-06T12:00:00+05:30', label: '06 Dec, 12:00', aqi: 157, pm25: 88, pm10: 148, confidence: 56, temp: 29, humidity: 59, windSpeed: 3.5, windDir: 'ESE' },
  { datetime: '2026-12-06T15:00:00+05:30', label: '06 Dec, 15:00', aqi: 165, pm25: 94, pm10: 157, confidence: 54, temp: 30, humidity: 56, windSpeed: 4.1, windDir: 'ESE' },
  { datetime: '2026-12-06T18:00:00+05:30', label: '06 Dec, 18:00', aqi: 171, pm25: 98, pm10: 164, confidence: 52, temp: 28, humidity: 63, windSpeed: 3.2, windDir: 'SE' },
  { datetime: '2026-12-06T21:00:00+05:30', label: '06 Dec, 21:00', aqi: 159, pm25: 90, pm10: 151, confidence: 50, temp: 27, humidity: 67, windSpeed: 2.5, windDir: 'SE' },
  { datetime: '2026-12-07T00:00:00+05:30', label: '07 Dec, 00:00', aqi: 146, pm25: 82, pm10: 138, confidence: 48, temp: 26, humidity: 71, windSpeed: 2.1, windDir: 'SE' },
  { datetime: '2026-12-07T03:00:00+05:30', label: '07 Dec, 03:00', aqi: 136, pm25: 75, pm10: 129, confidence: 46, temp: 25, humidity: 74, windSpeed: 1.9, windDir: 'SSE' },
  { datetime: '2026-12-07T06:00:00+05:30', label: '07 Dec, 06:00', aqi: 141, pm25: 78, pm10: 133, confidence: 44, temp: 25, humidity: 73, windSpeed: 2.0, windDir: 'SSE' },
];

export const MOCK_WIND_TODAY = [
  { time: '06:00', windSpeed: 2.0, windDir: 'NE', mixingHeight: 320, temp: 24, humidity: 72 },
  { time: '09:00', windSpeed: 3.1, windDir: 'NE', mixingHeight: 480, temp: 27, humidity: 62 },
  { time: '12:00', windSpeed: 3.8, windDir: 'NE', mixingHeight: 650, temp: 29, humidity: 57 },
  { time: '15:00', windSpeed: 4.2, windDir: 'NNE', mixingHeight: 760, temp: 30, humidity: 54 },
  { time: '18:00', windSpeed: 3.4, windDir: 'NNE', mixingHeight: 520, temp: 28, humidity: 60 },
  { time: '21:00', windSpeed: 2.6, windDir: 'N', mixingHeight: 300, temp: 27, humidity: 65 },
];

export const MOCK_WEATHER_CONTEXT = {
  current: {
    temperature: 27, feelsLike: 29, humidity: 62, windSpeed: 3.1, windDirection: 'NE',
    pressure: 1012, visibility: 6, mixingHeight: 480, ventilationIndex: 1488,
    condition: 'Partly cloudy', sunrise: '06:57', sunset: '18:01',
  },
  forecast: MOCK_FORECAST.map(f => ({
    time: f.label, temp: f.temp, humidity: f.humidity, wind: f.windSpeed, dir: f.windDir,
  })),
};

export const MOCK_RECOMMENDATIONS = [
  {
    id: 'REC-01', priority: 'critical', title: 'Inspect petrochemical units in Chembur East',
    location: 'Chembur Industrial Belt', hotspotId: 'HS-01',
    reason: 'PM2.5 has remained above 100 µg/m³ for five consecutive days. SO₂ is also elevated, and multiple readings suggest a persistent industrial contribution.',
    suggestedDepartment: 'Maharashtra Pollution Control Board (MPCB)',
    suggestedActions: ['Verify stack-monitoring records for the cluster', 'Conduct a joint inspection with BMC ward staff', 'Check whether reported emission-control equipment is operating', 'Record evidence for follow-up review'],
    status: 'pending', assignedTo: null, createdAt: '2026-12-01T10:15:00+05:30', dueDate: '2026-12-08',
    estimatedImpact: 'High potential influence on local PM2.5', evidence: 'Persistent station readings + industrial proximity',
  },
  {
    id: 'REC-02', priority: 'critical', title: 'Reduce freight idling around Sewri–Wadala',
    location: 'Sewri–Wadala Port Corridor', hotspotId: 'HS-02',
    reason: 'Continuous heavy-vehicle movement and idling are coinciding with elevated PM10 and NO₂ during peak hours.',
    suggestedDepartment: 'Mumbai Traffic Police + MMRDA',
    suggestedActions: ['Review freight entry timing on the port approach', 'Deploy enforcement at known idling points', 'Coordinate with port operators on vehicle turnaround', 'Track PM10 change after the trial'],
    status: 'accepted', assignedTo: 'Traffic Police (Wadala Division)', createdAt: '2026-12-01T11:40:00+05:30', dueDate: '2026-12-11',
    estimatedImpact: 'Medium to high local impact', evidence: 'Traffic context + NO₂ pattern',
  },
  {
    id: 'REC-03', priority: 'high', title: 'Waste-burning patrols in Sakinaka',
    location: 'Andheri East–Sakinaka', hotspotId: 'HS-03',
    reason: 'Citizen reports and evening PM2.5 peaks suggest intermittent local waste burning in redevelopment areas.',
    suggestedDepartment: 'BMC Solid Waste Management',
    suggestedActions: ['Schedule evening patrols at reported locations', 'Clear accumulated waste from identified spots', 'Run a community awareness drive', 'Record before/after observations'],
    status: 'in-progress', assignedTo: 'BMC L Ward', createdAt: '2026-12-02T08:10:00+05:30', dueDate: '2026-12-13',
    estimatedImpact: 'Medium local impact', evidence: 'Citizen reports + evening trend',
  },
  {
    id: 'REC-04', priority: 'high', title: 'Enforce dust barriers at BKC construction sites',
    location: 'BKC–Mahim Junction', hotspotId: 'HS-04',
    reason: 'PM10 is elevated during working hours, with visible construction activity and road dust near the junction.',
    suggestedDepartment: 'BMC Buildings Department',
    suggestedActions: ['Inspect active sites against dust-control conditions', 'Require green-net coverage and wet suppression', 'Issue notices where controls are missing', 'Recheck within seven days'],
    status: 'pending', assignedTo: null, createdAt: '2026-12-02T14:20:00+05:30', dueDate: '2026-12-07',
    estimatedImpact: 'Medium local PM10 impact', evidence: 'Construction activity + PM10 pattern',
  },
  {
    id: 'REC-05', priority: 'medium', title: 'Review industrial emission reports for Thane–Kalwa',
    location: 'Thane–Kalwa Industrial Area', hotspotId: 'HS-05',
    reason: 'SO₂ and PM10 remain elevated in the industrial belt. This is a review of available reports, not a confirmed source finding.',
    suggestedDepartment: 'MPCB Regional Office, Thane',
    suggestedActions: ['Review the latest stack-monitoring submissions', 'Check complaint history for the belt', 'Prioritise units with repeated exceedances', 'Share a summary with the municipal team'],
    status: 'in-progress', assignedTo: 'MPCB Thane Region', createdAt: '2026-12-03T09:00:00+05:30', dueDate: '2026-12-16',
    estimatedImpact: 'Medium potential influence', evidence: 'Industrial proximity + SO₂ readings',
  },
  {
    id: 'REC-06', priority: 'medium', title: 'Pilot an idle-free zone around Andheri station',
    location: 'Andheri West', hotspotId: null,
    reason: 'Traffic congestion around the station contributes to local NO₂ and PM2.5. A policy pilot needs cross-department approval.',
    suggestedDepartment: 'BEST + Mumbai Traffic Police',
    suggestedActions: ['Map high-idling pickup points', 'Design a short signalling and enforcement pilot', 'Assess feasibility with local stakeholders'],
    status: 'rejected', assignedTo: null, createdAt: '2026-11-27T16:00:00+05:30', dueDate: '2026-12-20',
    estimatedImpact: 'Policy-dependent', evidence: 'Traffic observation', rejectionReason: 'Requires a city-level policy decision; forwarded for review.',
  },
];

export const MOCK_ACTIONS = [
  {
    id: 'ACT-01', recommendationId: 'REC-01', title: 'Joint inspection of Chembur industrial cluster',
    department: 'MPCB', assignedOfficer: 'Regional Officer, Mumbai East', status: 'assigned', progress: 10,
    startDate: '2026-12-04', targetDate: '2026-12-08', actualEndDate: null,
    updates: [{ date: '2026-12-04', status: 'assigned', note: 'Inspection team nominated; site list being prepared.' }],
    beforeAQI: 186, afterAQI: null, beforePM25: 112, afterPM25: null,
    evidence: ['Station trend for HS-01', 'Complaint log'],
  },
  {
    id: 'ACT-02', recommendationId: 'REC-02', title: 'Freight idling enforcement trial — Wadala',
    department: 'Mumbai Traffic Police', assignedOfficer: 'Wadala Division', status: 'in-progress', progress: 60,
    startDate: '2026-12-02', targetDate: '2026-12-11', actualEndDate: null,
    updates: [
      { date: '2026-12-02', status: 'accepted', note: 'Trial approved with port coordination.' },
      { date: '2026-12-03', status: 'in-progress', note: 'Enforcement deployed at two idling points during evening peak.' },
    ],
    beforeAQI: 174, afterAQI: null, beforePM25: 103, afterPM25: null,
    evidence: ['Enforcement log', 'Evening traffic observations'],
  },
  {
    id: 'ACT-03', recommendationId: 'REC-03', title: 'Evening waste-burning patrols — Sakinaka',
    department: 'BMC Solid Waste Management', assignedOfficer: 'L Ward Assistant Commissioner', status: 'in-progress', progress: 45,
    startDate: '2026-12-02', targetDate: '2026-12-13', actualEndDate: null,
    updates: [
      { date: '2026-12-02', status: 'accepted', note: 'Patrol roster prepared.' },
      { date: '2026-12-03', status: 'in-progress', note: 'Two sites cleared; one repeat location under watch.' },
    ],
    beforeAQI: 162, afterAQI: null, beforePM25: 96, afterPM25: null,
    evidence: ['Patrol roster', 'Site photographs'],
  },
  {
    id: 'ACT-04', recommendationId: 'REC-04', title: 'BKC construction dust compliance checks',
    department: 'BMC Buildings Department', assignedOfficer: 'H Ward Building Inspector', status: 'overdue', progress: 40,
    startDate: '2026-11-26', targetDate: '2026-12-02', actualEndDate: null,
    updates: [
      { date: '2026-11-26', status: 'assigned', note: 'Three active sites identified for inspection.' },
      { date: '2026-12-01', status: 'in-progress', note: 'Two sites inspected; one notice issued. Third pending.' },
    ],
    beforeAQI: 148, afterAQI: null, beforePM25: 84, afterPM25: null,
    evidence: ['Inspection note', 'Notice copy'],
  },
  {
    id: 'ACT-05', recommendationId: null, title: 'Emergency water sprinkling — Chembur junction',
    department: 'BMC Roads Department', assignedOfficer: 'Maintenance Division', status: 'completed', progress: 100,
    startDate: '2026-11-29', targetDate: '2026-11-29', actualEndDate: '2026-11-29',
    updates: [{ date: '2026-11-29', status: 'completed', note: 'Three rounds of sprinkling completed during the afternoon peak.' }],
    beforeAQI: 191, afterAQI: 183, beforePM25: 116, afterPM25: 109,
    evidence: ['Deployment log'],
    observationNote: 'The change is an observation only and cannot be attributed to the action alone.',
  },
  {
    id: 'ACT-06', recommendationId: 'REC-05', title: 'Industrial report review — Thane–Kalwa',
    department: 'MPCB Regional Office, Thane', assignedOfficer: 'Thane Regional Team', status: 'pending', progress: 0,
    startDate: '2026-12-05', targetDate: '2026-12-16', actualEndDate: null,
    updates: [{ date: '2026-12-03', status: 'pending', note: 'Awaiting latest monitoring submissions from listed units.' }],
    beforeAQI: 164, afterAQI: null, beforePM25: 93, afterPM25: null,
    evidence: [],
  },
];

export const MOCK_SENSOR_HEALTH = MOCK_STATIONS.map(station => ({
  ...station,
  dataFreshness: station.status === 'offline' ? 'Stale — 14h 50m' : station.staleMinutes <= 5 ? 'Fresh — < 5 min' : `Delayed — ${station.staleMinutes} min`,
  dataCompleteness: station.completeness,
  abnormalReadings: station.flatline ? (station.status === 'offline' ? 6 : 2) : 0,
  health: station.status === 'online' ? 'good' : station.status === 'warning' ? 'degraded' : 'offline',
}));

export const MOCK_CITIZEN_REPORTS = [
  {
    id: 'CR-01', category: 'garbage-burning', categoryLabel: 'Garbage burning',
    title: 'Waste burning behind Sakinaka market', description: 'A pile of mixed waste has been burning behind the market since early morning. Thick grey smoke is drifting towards nearby homes.',
    location: { lat: 19.1062, lng: 72.8866, address: 'Sakinaka, Andheri East' }, reporterName: 'Anonymous',
    submittedAt: '2026-12-04T08:10:00+05:30', status: 'pending', verifiedAt: null, verifiedBy: null,
    isDuplicate: false, duplicateOf: null, adminNotes: '', imageSeed: 'smoke',
    sensorContext: { station: 'Andheri West', aqi: 151, distance: '2.4 km', trend: 'Rising since 06:00' },
  },
  {
    id: 'CR-02', category: 'industrial-smoke', categoryLabel: 'Industrial smoke',
    title: 'Dark smoke from a Chembur unit', description: 'Dark emissions were visible from a stack for about 20 minutes. The smell was noticeable on the road.',
    location: { lat: 19.0515, lng: 72.8992, address: 'Chembur East, near the industrial estate' }, reporterName: 'R. Menon',
    submittedAt: '2026-12-03T18:25:00+05:30', status: 'verified', verifiedAt: '2026-12-04T08:40:00+05:30', verifiedBy: 'MPCB review team',
    isDuplicate: false, duplicateOf: null, adminNotes: 'Site visit recorded. Unit details passed to the regional office.', imageSeed: 'stack',
    sensorContext: { station: 'Chembur', aqi: 186, distance: '0.8 km', trend: 'Elevated all day' },
  },
  {
    id: 'CR-03', category: 'construction-dust', categoryLabel: 'Construction dust',
    title: 'Uncovered construction material near Bandra station', description: 'Sand and cement bags are stored on the footpath without covers. Dust is blowing across the road.',
    location: { lat: 19.0604, lng: 72.8402, address: 'Bandra West, near the station road' }, reporterName: 'S. Fernandes',
    submittedAt: '2026-12-04T07:35:00+05:30', status: 'pending', verifiedAt: null, verifiedBy: null,
    isDuplicate: false, duplicateOf: null, adminNotes: '', imageSeed: 'dust',
    sensorContext: { station: 'Bandra West', aqi: 118, distance: '0.6 km', trend: 'Stable' },
  },
  {
    id: 'CR-04', category: 'open-burning', categoryLabel: 'Open burning',
    title: 'Plastic waste burning at night in Worli', description: 'Strong plastic smell around 22:00 near the service lane. Smoke was visible from the main road.',
    location: { lat: 19.0171, lng: 72.8179, address: 'Worli, near the sea-face service lane' }, reporterName: 'Anonymous',
    submittedAt: '2026-12-03T22:10:00+05:30', status: 'flagged', verifiedAt: null, verifiedBy: null,
    isDuplicate: true, duplicateOf: 'CR-06', adminNotes: 'Possible duplicate; same area and category reported earlier this week.', imageSeed: 'night',
    sensorContext: { station: 'Worli Sea Face', aqi: 96, distance: '0.4 km', trend: 'No unusual sensor change' },
  },
  {
    id: 'CR-05', category: 'other', categoryLabel: 'Other',
    title: 'Leaf burning reported in a Powai park', description: 'Garden staff appeared to be burning dry leaves in a corner of the park.',
    location: { lat: 19.1192, lng: 72.9067, address: 'Powai, near the lake garden' }, reporterName: 'A. Kulkarni',
    submittedAt: '2026-12-02T16:45:00+05:30', status: 'rejected', verifiedAt: '2026-12-03T10:20:00+05:30', verifiedBy: 'BMC garden department',
    isDuplicate: false, duplicateOf: null, adminNotes: 'Reviewed as controlled green-waste collection, not burning.', imageSeed: 'park',
    sensorContext: { station: 'Powai', aqi: 132, distance: '0.9 km', trend: 'Stable' },
  },
  {
    id: 'CR-06', category: 'vehicular-pollution', categoryLabel: 'Vehicular pollution',
    title: 'Trucks idling outside a Wadala depot', description: 'Several heavy vehicles were idling for more than 15 minutes at the depot entrance during the evening peak.',
    location: { lat: 19.0184, lng: 72.8591, address: 'Wadala, depot approach road' }, reporterName: 'N. Shah',
    submittedAt: '2026-12-03T19:05:00+05:30', status: 'verified', verifiedAt: '2026-12-04T09:00:00+05:30', verifiedBy: 'Traffic Police review',
    isDuplicate: false, duplicateOf: null, adminNotes: 'Passed to the local traffic division for idling enforcement.', imageSeed: 'trucks',
    sensorContext: { station: 'Sion', aqi: 142, distance: '1.8 km', trend: 'No direct sensor spike' },
  },
  {
    id: 'CR-07', category: 'open-burning', categoryLabel: 'Open burning',
    title: 'Smoke from a vacant plot in Vashi', description: 'Small fire in a vacant plot near the sector market. Appears to be dry waste.',
    location: { lat: 19.0748, lng: 72.9980, address: 'Vashi Sector 17, Navi Mumbai' }, reporterName: 'Anonymous',
    submittedAt: '2026-12-04T06:50:00+05:30', status: 'pending', verifiedAt: null, verifiedBy: null,
    isDuplicate: false, duplicateOf: null, adminNotes: '', imageSeed: 'fire',
    sensorContext: { station: 'Vashi', aqi: 138, distance: '1.1 km', trend: 'Rising slightly' },
  },
  {
    id: 'CR-08', category: 'construction-dust', categoryLabel: 'Construction dust',
    title: 'Road-cutting dust near Colaba Causeway', description: 'Utility work has left loose soil and rubble on the road. Vehicles are raising dust.',
    location: { lat: 18.9140, lng: 72.8257, address: 'Colaba Causeway, South Mumbai' }, reporterName: 'M. D’Souza',
    submittedAt: '2026-12-01T11:20:00+05:30', status: 'verified', verifiedAt: '2026-12-02T09:15:00+05:30', verifiedBy: 'BMC A Ward',
    isDuplicate: false, duplicateOf: null, adminNotes: 'Contractor instructed to cover the debris and dampen the surface.', imageSeed: 'road',
    sensorContext: { station: 'Colaba', aqi: 82, distance: '0.7 km', trend: 'No unusual sensor change' },
  },
];

export const MOCK_ALERTS = [
  {
    id: 'AL-01', severity: 'critical', title: 'Chembur AQI crosses 180', message: 'Air quality in Chembur East has reached the "Unhealthy" band. Readings have remained elevated for five days.',
    location: 'Chembur East, Mumbai', issuedAt: '2026-12-04T08:45:00+05:30', expectedDuration: 'Until weather dispersion improves',
    issuedBy: 'VAYUSETU demo control room', affectedAreas: ['Chembur', 'Sion', 'Wadala'],
    recommendedActions: ['Reduce prolonged outdoor activity', 'Keep windows closed during peak hours', 'Sensitive groups should follow official health guidance'],
  },
  {
    id: 'AL-02', severity: 'high', title: 'PM10 spike in the Sewri–Wadala corridor', message: 'PM10 is elevated across the port corridor during heavy-vehicle movement periods.',
    location: 'Sewri, Wadala and nearby areas', issuedAt: '2026-12-04T07:30:00+05:30', expectedDuration: 'Next 24 hours',
    issuedBy: 'VAYUSETU demo control room', affectedAreas: ['Sewri', 'Wadala', 'Sion'],
    recommendedActions: ['Use an alternate route where possible', 'Avoid outdoor exercise near the corridor', 'Report visible dust or idling'],
  },
  {
    id: 'AL-03', severity: 'moderate', title: 'Stagnant weather advisory', message: 'Low wind speed and a shallow mixing layer may slow dispersion through the morning.',
    location: 'Mumbai city and suburbs', issuedAt: '2026-12-04T06:15:00+05:30', expectedDuration: 'Through 12:00 IST',
    issuedBy: 'VAYUSETU demo control room', affectedAreas: ['Mumbai', 'Thane', 'Navi Mumbai'],
    recommendedActions: ['Consider shifting heavy outdoor activity to the afternoon', 'Follow local updates'],
  },
  {
    id: 'AL-04', severity: 'info', title: 'Kalyan station is offline', message: 'The Kalyan demonstration station has not reported data since 18:40 on 03 December.',
    location: 'Kalyan West', issuedAt: '2026-12-03T19:05:00+05:30', expectedDuration: 'Under review',
    issuedBy: 'VAYUSETU demo control room', affectedAreas: ['Kalyan'],
    recommendedActions: ['Nearby Thane readings may be used as context', 'No live-data claim is made in this prototype'],
  },
];

export const MOCK_ALERT_HISTORY = [
  { id: 'AL-H01', severity: 'high', title: 'Andheri East construction dust advisory', location: 'Andheri East', issuedAt: '2026-12-01T09:00:00+05:30', resolvedAt: '2026-12-02T17:00:00+05:30', status: 'Expired' },
  { id: 'AL-H02', severity: 'moderate', title: 'Weekend traffic and air-quality advisory', location: 'BKC and Mahim', issuedAt: '2026-11-29T08:00:00+05:30', resolvedAt: '2026-11-29T20:00:00+05:30', status: 'Expired' },
  { id: 'AL-H03', severity: 'info', title: 'Scheduled sensor maintenance', location: 'Malad West', issuedAt: '2026-11-27T10:00:00+05:30', resolvedAt: '2026-11-27T15:30:00+05:30', status: 'Resolved' },
];

export const MOCK_ADVISORIES = [
  {
    id: 'ADV-01', title: 'Air quality advisory for Chembur and Wadala', authority: 'Maharashtra Pollution Control Board (MPCB)',
    issuedAt: '2026-12-04T09:00:00+05:30', validUntil: '2026-12-05T09:00:00+05:30', severity: 'high',
    affectedLocations: ['Chembur', 'Wadala', 'Sion'], archived: false,
    summary: 'Elevated particulate levels have persisted in the eastern corridor. This demonstration advisory asks residents to reduce prolonged outdoor activity during peak hours.',
    recommendedActions: ['Limit prolonged outdoor exertion, especially near busy roads', 'Keep windows closed during the morning and evening peaks', 'Follow guidance from your usual healthcare provider if you have a respiratory condition', 'Use public transport where feasible to reduce local traffic emissions'],
    authorityNote: 'Demo advisory for the prototype; not an official MPCB communication.',
  },
  {
    id: 'ADV-02', title: 'Precautionary guidance for sensitive groups', authority: 'Brihanmumbai Municipal Corporation (BMC) — Health',
    issuedAt: '2026-12-03T17:30:00+05:30', validUntil: '2026-12-06T17:30:00+05:30', severity: 'moderate',
    affectedLocations: ['Mumbai city and suburbs'], archived: false,
    summary: 'With AQI in the "Unhealthy for Sensitive Groups" band, children, older adults and people with heart or lung conditions may wish to take extra care.',
    recommendedActions: ['Choose indoor activity where possible during peak pollution hours', 'Keep necessary medication available', 'Seek medical advice if symptoms worsen', 'Check local air-quality updates before outdoor activity'],
    authorityNote: 'General public information; not individual medical advice.',
  },
  {
    id: 'ADV-03', title: 'Construction dust-control advisory', authority: 'BMC — Buildings Department',
    issuedAt: '2026-12-02T12:00:00+05:30', validUntil: '2026-12-09T12:00:00+05:30', severity: 'moderate',
    affectedLocations: ['BKC', 'Andheri East', 'Bandra'], archived: false,
    summary: 'Active construction sites are reminded to use dust barriers, covered storage and wet suppression, particularly during dry and windy conditions.',
    recommendedActions: ['Cover loose sand and debris', 'Use green nets around active sites', 'Dampen dusty surfaces before clearing', 'Report persistent dust through the civic channel'],
    authorityNote: 'Demo advisory for the prototype; not an official BMC communication.',
  },
  {
    id: 'ADV-04', title: 'Festival-period smoke advisory', authority: 'MPCB',
    issuedAt: '2026-11-08T16:00:00+05:30', validUntil: '2026-11-12T16:00:00+05:30', severity: 'high',
    affectedLocations: ['Mumbai city and suburbs'], archived: true,
    summary: 'A temporary rise in particulate levels was observed around the festival period. Residents were encouraged to avoid burning waste and to limit exposure to smoke.',
    recommendedActions: ['Avoid burning waste or firecrackers', 'Keep indoor spaces ventilated when outdoor smoke clears', 'Follow local health guidance'],
    authorityNote: 'Archived demo advisory.',
  },
  {
    id: 'ADV-05', title: 'Monsoon air-quality note', authority: 'MPCB',
    issuedAt: '2026-09-18T10:00:00+05:30', validUntil: '2026-09-25T10:00:00+05:30', severity: 'low',
    affectedLocations: ['Mumbai Metropolitan Region'], archived: true,
    summary: 'Rain and stronger winds generally improved dispersion during this period. Local road dust and indoor dampness remained the main practical concerns.',
    recommendedActions: ['Continue to check local updates', 'Keep indoor spaces dry and well ventilated'],
    authorityNote: 'Archived demo advisory.',
  },
];

export const MOCK_REGIONAL_AREAS = [
  { id: 'R-01', name: 'Mumbai', lat: 19.076, lng: 72.8777, aqi: 136, pm25: 75, category: 'unhealthy-sensitive', trend: 'worsening', role: 'downwind' },
  { id: 'R-02', name: 'Thane', lat: 19.2183, lng: 72.9781, aqi: 164, pm25: 93, category: 'unhealthy', trend: 'stable', role: 'upwind' },
  { id: 'R-03', name: 'Navi Mumbai', lat: 19.033, lng: 73.0297, aqi: 138, pm25: 76, category: 'unhealthy-sensitive', trend: 'stable', role: 'downwind' },
  { id: 'R-04', name: 'Kalyan-Dombivli', lat: 19.2437, lng: 73.1355, aqi: 171, pm25: 98, category: 'unhealthy', trend: 'worsening', role: 'upwind' },
  { id: 'R-05', name: 'Bhiwandi', lat: 19.3002, lng: 73.0634, aqi: 158, pm25: 91, category: 'unhealthy', trend: 'worsening', role: 'upwind' },
  { id: 'R-06', name: 'Alibaug', lat: 18.6414, lng: 72.8722, aqi: 72, pm25: 38, category: 'moderate', trend: 'improving', role: 'downwind' },
  { id: 'R-07', name: 'Panvel', lat: 18.9894, lng: 73.1175, aqi: 121, pm25: 67, category: 'unhealthy-sensitive', trend: 'stable', role: 'downwind' },
];

export const MOCK_REGIONAL_FLOW = {
  windDirection: 'NE', windSpeed: 3.1, transportDirection: 'SW',
  summary: 'A north-easterly flow may carry some pollution towards the south-west of the region. The interface presents this as possible regional influence, not confirmed source attribution.',
  upwindAreas: ['Thane', 'Kalyan-Dombivli', 'Bhiwandi'],
  downwindAreas: ['Mumbai', 'Navi Mumbai', 'Alibaug'],
  confidence: 'Low to moderate',
  evidence: ['Regional wind direction', 'Nearby AQI readings', 'No chemical source apportionment in this prototype'],
};

export const MOCK_CITY_PROGRESS = {
  yearlyTrend: [
    { year: 2019, pm25: 88, pm10: 151, aqi: 142, hotspots: 9, actions: 6 },
    { year: 2020, pm25: 71, pm10: 126, aqi: 118, hotspots: 7, actions: 8 },
    { year: 2021, pm25: 79, pm10: 138, aqi: 129, hotspots: 8, actions: 10 },
    { year: 2022, pm25: 84, pm10: 145, aqi: 136, hotspots: 8, actions: 12 },
    { year: 2023, pm25: 81, pm10: 140, aqi: 132, hotspots: 7, actions: 15 },
    { year: 2024, pm25: 77, pm10: 133, aqi: 126, hotspots: 6, actions: 18 },
    { year: 2025, pm25: 74, pm10: 129, aqi: 122, hotspots: 5, actions: 21 },
    { year: 2026, pm25: 75, pm10: 127, aqi: 136, hotspots: 5, actions: 11 },
  ],
  monthlyTrend2026: [
    { month: 'Jan', pm25: 86, pm10: 147, aqi: 138, hotspots: 6, actions: 8 },
    { month: 'Feb', pm25: 78, pm10: 134, aqi: 126, hotspots: 5, actions: 7 },
    { month: 'Mar', pm25: 68, pm10: 118, aqi: 112, hotspots: 4, actions: 6 },
    { month: 'Apr', pm25: 61, pm10: 108, aqi: 101, hotspots: 3, actions: 5 },
    { month: 'May', pm25: 58, pm10: 102, aqi: 96, hotspots: 2, actions: 4 },
    { month: 'Jun', pm25: 52, pm10: 93, aqi: 88, hotspots: 1, actions: 5 },
    { month: 'Jul', pm25: 47, pm10: 84, aqi: 79, hotspots: 0, actions: 6 },
    { month: 'Aug', pm25: 49, pm10: 87, aqi: 82, hotspots: 1, actions: 5 },
    { month: 'Sep', pm25: 56, pm10: 99, aqi: 91, hotspots: 2, actions: 6 },
    { month: 'Oct', pm25: 68, pm10: 116, aqi: 108, hotspots: 3, actions: 8 },
    { month: 'Nov', pm25: 81, pm10: 137, aqi: 128, hotspots: 5, actions: 9 },
    { month: 'Dec', pm25: 75, pm10: 127, aqi: 136, hotspots: 5, actions: 11 },
  ],
  targets: { pm25ReductionTarget: 25, currentReduction: 15, hotspotReductionTarget: 50, currentHotspotReduction: 44 },
  kpis: {
    daysGoodAQI: 61, daysModerateAQI: 118, daysUnhealthySensitiveAQI: 126, daysUnhealthyAQI: 60,
    hotspotsResolvedYTD: 11, actionsCompletedYTD: 78, citizenReportsReviewedYTD: 186, stationUptime: 96.4,
  },
  interventions: [
    { id: 'INT-01', title: 'Construction dust compliance drive', department: 'BMC Buildings', status: 'in-progress', progress: 68, hotspot: 'BKC–Mahim', note: 'Site inspections and green-net enforcement ongoing.' },
    { id: 'INT-02', title: 'Waste-burning patrols', department: 'BMC Solid Waste', status: 'in-progress', progress: 52, hotspot: 'Andheri East–Sakinaka', note: 'Evening patrols and spot clearance continuing.' },
    { id: 'INT-03', title: 'Freight idling trial', department: 'Mumbai Traffic Police', status: 'in-progress', progress: 60, hotspot: 'Sewri–Wadala', note: 'Enforcement trial at two idling points.' },
    { id: 'INT-04', title: 'Industrial inspection — Chembur', department: 'MPCB', status: 'pending', progress: 10, hotspot: 'Chembur', note: 'Team nominated; inspection due this week.' },
    { id: 'INT-05', title: 'Road sweeping and sprinkling', department: 'BMC Roads', status: 'completed', progress: 100, hotspot: 'Sion', note: 'Scheduled sweeping completed for the pilot stretch.' },
    { id: 'INT-06', title: 'Clean-air awareness at schools', department: 'BMC Education', status: 'completed', progress: 100, hotspot: 'City-wide', note: 'Awareness sessions completed in 24 schools.' },
  ],
  sourcesNote: 'Trend values are synthetic demonstration data. They are not official Mumbai or MPCB records.',
};

export const AQI_CATEGORIES = [
  { key: 'good', label: 'Good', range: '0–50', color: '#22c55e', bgColor: '#dcfce7', description: 'Air quality is satisfactory for most people.' },
  { key: 'moderate', label: 'Moderate', range: '51–100', color: '#eab308', bgColor: '#fef9c3', description: 'Acceptable for most people; unusually sensitive individuals may notice mild effects.' },
  { key: 'unhealthy-sensitive', label: 'Unhealthy for Sensitive Groups', range: '101–150', color: '#f97316', bgColor: '#ffedd5', description: 'Sensitive groups may experience health effects; the general public is less likely to be affected.' },
  { key: 'unhealthy', label: 'Unhealthy', range: '151–200', color: '#ef4444', bgColor: '#fef2f2', description: 'Some people may experience health effects; sensitive groups may experience more serious effects.' },
  { key: 'very-unhealthy', label: 'Very Unhealthy', range: '201–300', color: '#a855f7', bgColor: '#faf5ff', description: 'Health alert: everyone may experience more serious health effects.' },
  { key: 'hazardous', label: 'Hazardous', range: '301+', color: '#7f1d1d', bgColor: '#fff1f2', description: 'Health emergency: the entire population is likely to be affected.' },
];

export const POLLUTANT_INFO = {
  pm25: { name: 'PM2.5', unit: 'µg/m³', standard: 60, description: 'Fine particulate matter that can reach deep into the lungs.' },
  pm10: { name: 'PM10', unit: 'µg/m³', standard: 100, description: 'Coarse particulate matter that can irritate the respiratory system.' },
  no2: { name: 'NO₂', unit: 'µg/m³', standard: 80, description: 'Nitrogen dioxide, commonly associated with traffic and combustion.' },
  so2: { name: 'SO₂', unit: 'µg/m³', standard: 80, description: 'Sulfur dioxide, often associated with industrial fuel use.' },
  co: { name: 'CO', unit: 'mg/m³', standard: 4, description: 'Carbon monoxide, produced by incomplete combustion.' },
  o3: { name: 'O₃', unit: 'µg/m³', standard: 180, description: 'Ground-level ozone, formed through reactions involving NOx and sunlight.' },
};

export const REPORT_CATEGORIES = [
  { id: 'open-burning', label: 'Open burning', description: 'Waste, leaves or plastic being burned' },
  { id: 'construction-dust', label: 'Construction dust', description: 'Uncovered material, demolition or road work' },
  { id: 'garbage-burning', label: 'Garbage burning', description: 'Burning of municipal or household waste' },
  { id: 'industrial-smoke', label: 'Industrial smoke', description: 'Visible emissions from a factory or unit' },
  { id: 'vehicular-pollution', label: 'Vehicular pollution', description: 'Visible exhaust, idling or heavy traffic fumes' },
  { id: 'other', label: 'Other', description: 'Odour, smoke or another local concern' },
];

export const HEALTH_GUIDANCE = {
  good: {
    headline: 'A good day to be outside',
    general: 'Air quality is satisfactory for most people. Normal outdoor activity is reasonable.',
    sensitive: 'No special precautions are usually needed. Follow your usual routine.',
    outdoorWorker: 'Normal work conditions. Keep drinking water and take regular breaks.',
    commuter: 'Normal commute. No special measures are needed.',
    activity: 'Outdoor exercise and errands are reasonable. Morning or evening is comfortable.',
    window: 'Any time of day is suitable for outdoor activity.',
  },
  moderate: {
    headline: 'Generally acceptable air',
    general: 'Air quality is acceptable for most people. Unusually sensitive individuals may wish to reduce long or intense outdoor exertion.',
    sensitive: 'Consider shorter or lighter outdoor activity and watch for irritation or coughing.',
    outdoorWorker: 'Take regular breaks and consider reducing heavy exertion during the busiest traffic hours.',
    commuter: 'Public transport or carpooling can reduce exposure in heavy traffic.',
    activity: 'Light outdoor activity is reasonable; consider a shorter session if you notice irritation.',
    window: 'Late morning or afternoon may be more comfortable than the traffic peak.',
  },
  'unhealthy-sensitive': {
    headline: 'Sensitive groups should take care',
    general: 'Sensitive groups should reduce prolonged or heavy outdoor exertion. Others can continue normal activity with some care.',
    sensitive: 'Choose indoor or low-exertion activity. Keep windows closed near busy roads and follow your usual care plan.',
    outdoorWorker: 'Limit heavy outdoor work where possible and take frequent breaks in a cleaner indoor space.',
    commuter: 'Use public transport or a closed vehicle, and avoid walking or cycling beside heavy traffic.',
    activity: 'Consider moving exercise indoors or reducing intensity. A short walk is preferable to a long run.',
    window: 'If you go out, choose a lower-traffic window and keep activity light.',
  },
  unhealthy: {
    headline: 'Reduce outdoor exposure',
    general: 'Everyone should reduce prolonged outdoor exertion. Sensitive groups should avoid outdoor activity where possible.',
    sensitive: 'Stay indoors where possible, keep windows closed and follow your care plan. Seek medical advice if symptoms worsen.',
    outdoorWorker: 'Reschedule outdoor work if possible. If work is essential, limit duration and use appropriate protection.',
    commuter: 'Avoid walking or cycling in heavy traffic. Use a closed vehicle with recirculation or work from home if possible.',
    activity: 'Move exercise indoors. If you must go out, keep it brief and avoid strenuous activity.',
    window: 'Delay non-essential outdoor activity until air quality improves.',
  },
  'very-unhealthy': {
    headline: 'Avoid outdoor activity',
    general: 'Everyone should avoid outdoor activity where possible. Keep windows closed and follow official updates.',
    sensitive: 'Remain indoors where possible, use cleaner indoor air if available and follow your care plan. Seek medical help for concerning symptoms.',
    outdoorWorker: 'Stop outdoor work where possible. Essential work should be brief and properly protected.',
    commuter: 'Avoid travel if possible. If essential, use a closed vehicle and limit time outdoors.',
    activity: 'Do not exercise outdoors. Choose indoor activity in a cleaner space.',
    window: 'Remain indoors and follow official public-health guidance.',
  },
  hazardous: {
    headline: 'Follow emergency public-health advice',
    general: 'This is a health emergency. Avoid all outdoor activity and follow instructions from public authorities.',
    sensitive: 'Remain indoors with windows closed, use cleaner indoor air if available and seek urgent medical advice for breathing difficulty.',
    outdoorWorker: 'Cease outdoor operations and follow instructions from the authorities.',
    commuter: 'Do not travel unless essential. Shelter indoors and follow official updates.',
    activity: 'No outdoor activity. Follow public-health instructions.',
    window: 'Remain indoors until authorities advise otherwise.',
  },
};

export const PROFILE_TYPES = [
  { id: 'general', label: 'General resident', description: 'Balanced information for everyday planning' },
  { id: 'commuter', label: 'Daily commuter', description: 'Prioritises route and travel-time context' },
  { id: 'outdoor-worker', label: 'Outdoor worker', description: 'Prioritises heat, exertion and exposure breaks' },
  { id: 'active', label: 'Active outdoors', description: 'Prioritises exercise and activity windows' },
];

export const PERSONALISATION_PREFERENCES = {
  commute: [
    { id: 'walk-cycle', label: 'Walk / cycle', note: 'Shows exposure-reduction tips for active travel.' },
    { id: 'bus-train', label: 'Bus / train', note: 'Highlights station-area and last-mile context.' },
    { id: 'car', label: 'Car / cab', note: 'Highlights traffic and in-vehicle ventilation tips.' },
    { id: 'home', label: 'Work from home', note: 'Prioritises indoor comfort and neighbourhood trends.' },
  ],
  activity: [
    { id: 'exercise', label: 'Exercise outdoors', note: 'Surfaces activity windows and exertion guidance.' },
    { id: 'work-outdoors', label: 'Work outdoors', note: 'Surfaces break planning and exposure reduction.' },
    { id: 'leisure', label: 'Walks and leisure', note: 'Surfaces pleasant outdoor windows.' },
    { id: 'indoors', label: 'Mostly indoors', note: 'Prioritises indoor air and neighbourhood context.' },
  ],
  priority: [
    { id: 'health', label: 'Health guidance first', note: 'Health guidance appears near the top of the dashboard.' },
    { id: 'forecast', label: 'Plan my day', note: 'Forecast and best-time cards appear first.' },
    { id: 'alerts', label: 'Stay informed', note: 'Alerts and official advisories appear first.' },
    { id: 'community', label: 'Community updates', note: 'Nearby reports and local updates appear first.' },
  ],
};

export const SAVED_LOCATIONS_DEFAULT = [
  { id: 'loc-1', name: 'Home', lat: 19.1364, lng: 72.8296, address: 'Andheri West, Mumbai', isDefault: true },
  { id: 'loc-2', name: 'Workplace', lat: 19.0670, lng: 72.8687, address: 'BKC, Mumbai', isDefault: true },
  { id: 'loc-3', name: 'College', lat: 19.1197, lng: 72.9051, address: 'Powai, Mumbai', isDefault: false },
];

export const MUMBAI_LOCATION_SUGGESTIONS = [
  { name: 'Andheri West', address: 'Andheri West, Mumbai', lat: 19.1364, lng: 72.8296 },
  { name: 'BKC', address: 'Bandra Kurla Complex, Mumbai', lat: 19.0670, lng: 72.8687 },
  { name: 'Powai', address: 'Powai, Mumbai', lat: 19.1197, lng: 72.9051 },
  { name: 'Bandra West', address: 'Bandra West, Mumbai', lat: 19.0596, lng: 72.8295 },
  { name: 'Worli', address: 'Worli Sea Face, Mumbai', lat: 19.0176, lng: 72.8152 },
  { name: 'Chembur', address: 'Chembur East, Mumbai', lat: 19.0522, lng: 72.9005 },
  { name: 'Thane West', address: 'Thane West, Maharashtra', lat: 19.2183, lng: 72.9781 },
  { name: 'Vashi', address: 'Vashi, Navi Mumbai', lat: 19.0771, lng: 72.9986 },
];

export function getAQICategory(aqi) {
  if (aqi === null || aqi === undefined) return AQI_CATEGORIES[0];
  if (aqi <= 50) return AQI_CATEGORIES[0];
  if (aqi <= 100) return AQI_CATEGORIES[1];
  if (aqi <= 150) return AQI_CATEGORIES[2];
  if (aqi <= 200) return AQI_CATEGORIES[3];
  if (aqi <= 300) return AQI_CATEGORIES[4];
  return AQI_CATEGORIES[5];
}

export function getAQICategoryInfo(aqi) {
  if (aqi === null || aqi === undefined) return { label: 'Unknown', color: '#94a3b8', range: 'N/A' };
  const category = getAQICategory(aqi);
  return { label: category.label, color: category.color, range: category.range };
}

export function getAQIBadgeClass(category) {
  const map = {
    good: 'badge-good',
    moderate: 'badge-moderate',
    'unhealthy-sensitive': 'badge-unhealthy-sensitive',
    unhealthy: 'badge-unhealthy',
    'very-unhealthy': 'badge-very-unhealthy',
    hazardous: 'badge-hazardous',
  };
  return map[category] || 'badge-good';
}

export function formatTime(dateString) {
  if (!dateString) return '--';
  return new Date(dateString).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

export function formatDate(dateString) {
  if (!dateString) return '--';
  return new Date(dateString).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function formatDateTime(dateString) {
  if (!dateString) return '--';
  return new Date(dateString).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
}
