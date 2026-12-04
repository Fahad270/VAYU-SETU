// VAYUSETU - Utility Functions

import { clsx } from 'clsx';

export function cn(...inputs) {
  return clsx(inputs);
}

export function getAQIColor(aqi) {
  if (aqi === null || aqi === undefined) return '#94a3b8';
  if (aqi <= 50) return '#22c55e';
  if (aqi <= 100) return '#eab308';
  if (aqi <= 150) return '#f97316';
  if (aqi <= 200) return '#ef4444';
  if (aqi <= 300) return '#a855f7';
  return '#7f1d1d';
}

export function getAQIColorFromCategory(category) {
  const colors = {
    good: '#22c55e',
    moderate: '#eab308',
    'unhealthy-sensitive': '#f97316',
    unhealthy: '#ef4444',
    'very-unhealthy': '#a855f7',
    hazardous: '#7f1d1d',
  };
  return colors[category] || '#94a3b8';
}

export function getAQICategoryInfo(aqi) {
  if (aqi === null || aqi === undefined) return { label: 'Unknown', color: '#94a3b8', range: 'N/A' };
  if (aqi <= 50) return { label: 'Good', color: '#22c55e', range: '0-50' };
  if (aqi <= 100) return { label: 'Moderate', color: '#eab308', range: '51-100' };
  if (aqi <= 150) return { label: 'Unhealthy for Sensitive Groups', color: '#f97316', range: '101-150' };
  if (aqi <= 200) return { label: 'Unhealthy', color: '#ef4444', range: '151-200' };
  if (aqi <= 300) return { label: 'Very Unhealthy', color: '#a855f7', range: '201-300' };
  return { label: 'Hazardous', color: '#7f1d1d', range: '301+' };
}

export function getPollutantStatus(value, standard) {
  if (value === null || value === undefined) return { status: 'unknown', label: 'No Data' };
  const ratio = value / standard;
  if (ratio <= 0.5) return { status: 'good', label: 'Good' };
  if (ratio <= 1.0) return { status: 'moderate', label: 'Moderate' };
  if (ratio <= 1.5) return { status: 'unhealthy', label: 'Unhealthy' };
  if (ratio <= 2.0) return { status: 'very-unhealthy', label: 'Very Unhealthy' };
  return { status: 'hazardous', label: 'Hazardous' };
}

export function formatNumber(num, decimals = 0) {
  if (num === null || num === undefined) return '--';
  return Number(num).toFixed(decimals);
}

export function formatTimestamp(dateString) {
  if (!dateString) return '--';
  const date = new Date(dateString);
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatDate(dateString) {
  if (!dateString) return '--';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatTime(dateString) {
  if (!dateString) return '--';
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatDateTime(dateString) {
  if (!dateString) return '--';
  const date = new Date(dateString);
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getTimeAgo(dateString) {
  if (!dateString) return 'Unknown';
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(dateString);
}

export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

export function generateId(prefix = 'id') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function interpolateColor(color1, color2, factor) {
  const c1 = hexToRgb(color1);
  const c2 = hexToRgb(color2);
  if (!c1 || !c2) return color1;
  const r = Math.round(c1.r + (c2.r - c1.r) * factor);
  const g = Math.round(c1.g + (c2.g - c1.g) * factor);
  const b = Math.round(c1.b + (c2.b - c1.b) * factor);
  return `rgb(${r}, ${g}, ${b})`;
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16),
  } : null;
}

export function getWindDirectionIcon(dir) {
  const directions = {
    N: '↑', NNE: '↗', NE: '↗', ENE: '↗',
    E: '→', ESE: '↘', SE: '↘', SSE: '↘',
    S: '↓', SSW: '↙', SW: '↙', WSW: '↙',
    W: '←', WNW: '↖', NW: '↖', NNW: '↖',
  };
  return directions[dir] || '↑';
}

export function calculateDistance(lat1, lng1, lat2, lng2) {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng/2) * Math.sin(dLng/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

export function findNearestStation(lat, lng, stations) {
  if (!stations.length) return null;
  let nearest = stations[0];
  let minDist = calculateDistance(lat, lng, stations[0].lat, stations[0].lng);
  
  for (const station of stations) {
    const dist = calculateDistance(lat, lng, station.lat, station.lng);
    if (dist < minDist) {
      minDist = dist;
      nearest = station;
    }
  }
  return { station: nearest, distance: minDist };
}

export const STORAGE_KEYS = {
  SAVED_LOCATIONS: 'vayusetu_saved_locations',
  USER_PROFILE: 'vayusetu_user_profile',
  PORTAL_PREFERENCE: 'vayusetu_portal_preference',
  MAP_VIEW: 'vayusetu_map_view',
};

export function loadFromStorage(key, defaultValue) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('Failed to save to localStorage:', e);
  }
}