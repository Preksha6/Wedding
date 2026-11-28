// ============================================================================
// SAKSHI & AMOL ROYAL MARWARI WEDDING - RSVP SERVICE (GOOGLE SHEETS BACKEND)
// ============================================================================

const DEFAULT_GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbyg30VpnA2g7ouswBch5V4YaqKYoEmA3-YD4uuyRvSs-XKRN_Bbpg3WnuADHfu4V8p6Qw/exec';
const googleSheetsUrl = import.meta.env.VITE_GOOGLE_SHEETS_URL || DEFAULT_GOOGLE_SHEETS_URL;
export const isGoogleSheetsConfigured = Boolean(googleSheetsUrl);

const LOCAL_STORAGE_KEY = 'sakshi_amol_wedding_rsvps';

// Starter mock RSVP data (only shown if Google Sheets is not configured at all)
const defaultResponses = [
  {
    id: 'demo-1',
    fullName: 'Sunil & Renu Maheshwari',
    mobile: '+91 98351 22345',
    attending: 'accepted',
    guestCount: 3,
    ceremonies: ['tilak', 'mayera', 'sangeet', 'baraat', 'wedding'],
    dietary: 'Pure Vegetarian (Jain)',
    blessings: 'Heartiest congratulations to dearest Sakshi and Amol! May Lord Ganesha shower infinite joy and harmony.',
    created_at: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
  },
  {
    id: 'demo-2',
    fullName: 'Pradeep & Shweta Agarwal',
    mobile: '+91 94311 88990',
    attending: 'accepted',
    guestCount: 4,
    ceremonies: ['mehendi', 'haldi', 'sangeet', 'baraat', 'wedding'],
    dietary: 'Pure Vegetarian (Rajasthani Special)',
    blessings: 'Cannot wait for the grand celebrations! Wishing both families all the love and happiness.',
    created_at: new Date(Date.now() - 3600000 * 12).toISOString(),
  },
  {
    id: 'demo-3',
    fullName: 'Vikramaditya Singhania',
    mobile: '+91 99341 55678',
    attending: 'declined',
    guestCount: 0,
    ceremonies: [],
    dietary: 'None',
    blessings: 'Heartfelt wishes to the beautiful couple! We will be celebrating in spirit from London.',
    created_at: new Date(Date.now() - 3600000 * 4).toISOString(),
  }
];

// Helper to normalize phone numbers for deduplication
const cleanPhone = (p) => String(p || '').replace(/\D/g, '');
const cleanName = (n) => String(n || '').trim().toLowerCase().replace(/\s+/g, ' ');

export const getStoredRSVPs = async () => {
  // 1. Google Sheets Integration (Live Sync)
  if (isGoogleSheetsConfigured) {
    try {
      // Append cache-buster timestamp so browser always fetches fresh live rows
      const sep = googleSheetsUrl.includes('?') ? '&' : '?';
      const url = `${googleSheetsUrl}${sep}t=${Date.now()}`;

      const response = await fetch(url, { cache: 'no-store' });
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data)) {
          // Live Google Sheets data fetched successfully! Cache to localStorage
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
          return data;
        }
      }
    } catch (err) {
      console.warn('Google Sheets fetch error, checking local storage cache:', err);
    }
  }

  // 2. Fallback to localStorage (Offline resilience cache)
  try {
    const local = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (local) {
      const parsed = JSON.parse(local);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.warn('Local cache read error:', e);
  }

  // 3. If Google Sheets is configured, return empty list (never show fake demo responses)
  if (isGoogleSheetsConfigured) {
    return [];
  }

  // 4. Only return starter mock responses if Google Sheets is not configured at all
  return defaultResponses;
};

export const saveRSVP = async (rsvpData) => {
  const newEntry = {
    ...rsvpData,
    id: 'rsvp-' + Date.now(),
    created_at: new Date().toISOString(),
  };

  // Always save to localStorage immediately with duplicate replacement
  try {
    const current = await getStoredRSVPs();
    const inputPhone = cleanPhone(newEntry.mobile);
    const inputName = cleanName(newEntry.fullName);

    // Look for duplicate by mobile number or exact name
    const existingIndex = current.findIndex((item) => {
      const itemPhone = cleanPhone(item.mobile);
      const itemName = cleanName(item.fullName);
      const phoneMatches = inputPhone.length >= 7 && itemPhone.length >= 7 && (inputPhone === itemPhone || inputPhone.endsWith(itemPhone) || itemPhone.endsWith(inputPhone));
      const nameMatches = inputName.length >= 2 && itemName.length >= 2 && inputName === itemName;
      return phoneMatches || nameMatches;
    });

    let updated;
    if (existingIndex >= 0) {
      updated = [...current];
      updated[existingIndex] = { ...current[existingIndex], ...newEntry };
    } else {
      updated = [newEntry, ...current];
    }
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.warn('Local cache error:', e);
  }

  // Send to Google Sheets if configured
  if (isGoogleSheetsConfigured) {
    try {
      // Ensure phone numbers starting with '+' are treated as plain text by Google Sheets
      const sheetPayload = {
        ...newEntry,
        mobile: newEntry.mobile?.startsWith('+') ? "'" + newEntry.mobile : newEntry.mobile,
      };

      // Using text/plain ensures no CORS preflight issues with Google Apps Script
      await fetch(googleSheetsUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(sheetPayload),
      });
      return { success: true, data: newEntry };
    } catch (err) {
      console.warn('Google Sheets submit error, saved locally:', err);
      return { success: true, data: newEntry };
    }
  }

  return { success: true, data: newEntry };
};
