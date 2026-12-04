// VAYUSETU - App Context
// Manages global state for portal switching, user preferences and saved locations.

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { SAVED_LOCATIONS_DEFAULT } from '../data/mockData';
import { STORAGE_KEYS } from '../utils/helpers';

const AppContext = createContext(null);

const DEMO_NOTIFICATIONS = [
  {
    id: 'notif-demo-1',
    message: 'Chembur AQI crossed 180 in the demo snapshot. Review the hotspot context.',
    timestamp: '2026-12-04T08:45:00+05:30',
    tone: 'danger',
  },
  {
    id: 'notif-demo-2',
    message: 'Kalyan demonstration station is offline. Nearby Thane readings may be used as context.',
    timestamp: '2026-12-03T19:05:00+05:30',
    tone: 'warning',
  },
  {
    id: 'notif-demo-3',
    message: '3 citizen reports are awaiting review in the demo queue.',
    timestamp: '2026-12-04T08:10:00+05:30',
    tone: 'info',
  },
];

function readStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [portal, setPortal] = useState('government');
  const [savedLocations, setSavedLocations] = useState(() => readStorage(STORAGE_KEYS.SAVED_LOCATIONS, SAVED_LOCATIONS_DEFAULT));
  const [activeLocationIndex, setActiveLocationIndex] = useState(0);
  const [userProfile, setUserProfile] = useState(() => readStorage(STORAGE_KEYS.USER_PROFILE, 'general'));
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState(DEMO_NOTIFICATIONS);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SAVED_LOCATIONS, JSON.stringify(savedLocations));
    } catch {
      /* localStorage may be unavailable in private mode */
    }
  }, [savedLocations]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(userProfile));
    } catch {
      /* ignore */
    }
  }, [userProfile]);

  const togglePortal = useCallback(() => {
    setPortal((prev) => (prev === 'government' ? 'citizen' : 'government'));
  }, []);

  const addSavedLocation = useCallback((location) => {
    setSavedLocations((prev) => {
      if (prev.length >= 8) return prev;
      return [...prev, { ...location, id: `loc-${Date.now()}`, isDefault: false }];
    });
  }, []);

  const removeSavedLocation = useCallback((id) => {
    setSavedLocations((prev) => prev.filter((loc) => loc.id !== id));
  }, []);

  const updateSavedLocation = useCallback((id, updates) => {
    setSavedLocations((prev) => prev.map((loc) => (loc.id === id ? { ...loc, ...updates } : loc)));
  }, []);

  const setActiveLocation = useCallback((index) => {
    setActiveLocationIndex(index);
  }, []);

  const addNotification = useCallback((notification) => {
    const id = `notif-${Date.now()}`;
    setNotifications((prev) => [{ ...notification, id }, ...prev].slice(0, 6));
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const markAllNotificationsRead = useCallback(() => setNotifications([]), []);

  const activeLocation = savedLocations[activeLocationIndex] || savedLocations[0] || null;

  return (
    <AppContext.Provider
      value={{
        portal,
        setPortal,
        togglePortal,
        savedLocations,
        addSavedLocation,
        removeSavedLocation,
        updateSavedLocation,
        activeLocationIndex,
        setActiveLocation,
        activeLocation,
        userProfile,
        setUserProfile,
        sidebarOpen,
        setSidebarOpen,
        notifications,
        addNotification,
        removeNotification,
        markAllNotificationsRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
