// VAYUSETU - Main App Component

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { MainLayout } from './components/layout/Layout';

// Government Pages
import GovernmentOverview from './pages/government/Overview';
import LiveMap from './pages/government/LiveMap';
import Hotspots from './pages/government/Hotspots';
import Predict from './pages/government/Predict';
import WhyRising from './pages/government/WhyRising';
import Recommendations from './pages/government/Recommendations';
import ActionTracking from './pages/government/ActionTracking';
import SensorHealth from './pages/government/SensorHealth';
import CitizenReports from './pages/government/CitizenReports';
import RegionalMovement from './pages/government/RegionalMovement';
import Progress from './pages/government/Progress';

// Citizen Pages
import MyAirToday from './pages/citizen/MyAirToday';
import AirQualityMap from './pages/citizen/AirQualityMap';
import MyAirForecast from './pages/citizen/MyAirForecast';
import HealthGuidance from './pages/citizen/HealthGuidance';
import LocalAlerts from './pages/citizen/LocalAlerts';
import ReportPollution from './pages/citizen/ReportPollution';
import CommunityReports from './pages/citizen/CommunityReports';
import MyLocations from './pages/citizen/MyLocations';
import PersonalisedExperience from './pages/citizen/PersonalisedExperience';
import OfficialAdvisories from './pages/citizen/OfficialAdvisories';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/government/overview" replace />} />

          <Route element={<MainLayout />}>
            {/* Government Portal */}
            <Route path="/government/overview" element={<GovernmentOverview />} />
            <Route path="/government/live-map" element={<LiveMap />} />
            <Route path="/government/hotspots" element={<Hotspots />} />
            <Route path="/government/predict" element={<Predict />} />
            <Route path="/government/why-rising" element={<WhyRising />} />
            <Route path="/government/recommendations" element={<Recommendations />} />
            <Route path="/government/action-tracking" element={<ActionTracking />} />
            <Route path="/government/sensor-health" element={<SensorHealth />} />
            <Route path="/government/citizen-reports" element={<CitizenReports />} />
            <Route path="/government/regional" element={<RegionalMovement />} />
            <Route path="/government/progress" element={<Progress />} />

            {/* Citizen Portal */}
            <Route path="/citizen/my-air" element={<MyAirToday />} />
            <Route path="/citizen/air-map" element={<AirQualityMap />} />
            <Route path="/citizen/forecast" element={<MyAirForecast />} />
            <Route path="/citizen/health" element={<HealthGuidance />} />
            <Route path="/citizen/alerts" element={<LocalAlerts />} />
            <Route path="/citizen/report" element={<ReportPollution />} />
            <Route path="/citizen/community" element={<CommunityReports />} />
            <Route path="/citizen/locations" element={<MyLocations />} />
            <Route path="/citizen/personalise" element={<PersonalisedExperience />} />
            <Route path="/citizen/advisories" element={<OfficialAdvisories />} />
          </Route>

          <Route path="*" element={<Navigate to="/government/overview" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
