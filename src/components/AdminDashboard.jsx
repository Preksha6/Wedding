import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getStoredRSVPs } from '../lib/rsvpService';
import { WEDDING_DATA } from '../data/weddingData';
import { ShieldCheck, Download, Search, Filter, X, Lock, Users, CheckCircle, XCircle, Calendar, RefreshCw, ExternalLink } from 'lucide-react';

export const AdminDashboard = ({ isOpen, onClose }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [responses, setResponses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCeremony, setSelectedCeremony] = useState('all');
  const [downloadNotice, setDownloadNotice] = useState('');
  const [csvFallback, setCsvFallback] = useState(null);

  const DEFAULT_GOOGLE_SHEET_VIEW_URL = 'https://docs.google.com/spreadsheets/d/1itZvjeMtjEu4DInAeg3mGBTwqSR8REMTYJF6mzTgKF4/edit?usp=sharing';
  const googleSheetViewUrl = import.meta.env.VITE_GOOGLE_SHEETS_VIEW_URL || DEFAULT_GOOGLE_SHEET_VIEW_URL;

  const handleOpenSheet = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const targetUrl = googleSheetViewUrl || DEFAULT_GOOGLE_SHEET_VIEW_URL;
    try {
      const win = window.open(targetUrl, '_blank', 'noopener,noreferrer');
      if (!win || win.closed || typeof win.closed === 'undefined') {
        window.location.assign(targetUrl);
      }
    } catch (err) {
      window.location.assign(targetUrl);
    }
  };

  const CORRECT_PASSCODE = (import.meta.env.VITE_ADMIN_PASSCODE || 'SAKSHI2027').trim().toUpperCase();

  const loadData = async () => {
    setIsLoading(true);
    try {
      const data = await getStoredRSVPs();
      setResponses(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && isAuthenticated) {
      loadData();
    }
  }, [isOpen, isAuthenticated]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (passcode.trim().toUpperCase() === CORRECT_PASSCODE) {
      setIsAuthenticated(true);
      setErrorMsg('');
      loadData();
    } else {
      setErrorMsg('Incorrect passcode. Please check with the wedding hosts.');
    }
  };

  // KPI Calculations
  const totalCount = responses.length;
  const acceptedList = responses.filter((r) => r.attending === 'accepted');
  const declinedList = responses.filter((r) => r.attending === 'declined');
  const totalHeadcount = acceptedList.reduce((acc, curr) => acc + (Number(curr.guestCount) || Number(curr.guest_count) || 1), 0);

  // Filtered List
  const filteredResponses = responses.filter((item) => {
    const name = String(item.fullName ?? item.full_name ?? '');
    const phone = String(item.mobile ?? '');
    const matchesSearch = name.toLowerCase().includes(searchQuery.toLowerCase()) || phone.includes(searchQuery);

    if (!matchesSearch) return false;

    if (selectedCeremony === 'all') return true;

    const ceremonies = Array.isArray(item.ceremonies) ? item.ceremonies : [];
    return ceremonies.includes(selectedCeremony);
  });

  // Safe CSV cell escaping for strings, numbers, null/undefined
  const csvCell = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;

  const formatExportDate = (value) => {
    if (!value) return new Date().toLocaleDateString();
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) return parsed.toLocaleDateString();
    return String(value);
  };

  // Export to CSV Function with resilient download support for desktop & mobile
  const handleExportCSV = async (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    try {
      const fileName = `Sakshi_Amol_Wedding_RSVP_Roster_${new Date().toISOString().slice(0, 10)}.csv`;
      const ceremoniesList = WEDDING_DATA.ceremonies || [];

      // Dedicated column headers for each ceremony
      const ceremonyHeaders = ceremoniesList.map((c) => csvCell(c.title));

      const headers = [
        'Full Name',
        'Mobile',
        'Overall Status',
        'Guest Count',
        ...ceremonyHeaders,
        'Blessings',
        'Date Submitted'
      ];

      const rows = responses.length > 0
        ? responses.map((r) => {
            const isAccepted = r.attending === 'accepted';
            const guestCeremonies = Array.isArray(r.ceremonies) ? r.ceremonies : [];

            // Check attendance for each individual ceremony
            const ceremonyStatusCols = ceremoniesList.map((c) => {
              const isAttendingThis = isAccepted && guestCeremonies.includes(c.id);
              return csvCell(isAttendingThis ? 'Attending' : 'Not Attending');
            });

            return [
              csvCell(r.fullName ?? r.full_name ?? ''),
              csvCell(r.mobile ?? ''),
              csvCell(isAccepted ? 'Accepted' : 'Declined'),
              isAccepted ? (Number(r.guestCount ?? r.guest_count) || 1) : 0,
              ...ceremonyStatusCols,
              csvCell(r.blessings ?? ''),
              csvCell(formatExportDate(r.created_at)),
            ];
          })
        : [
            [
              csvCell('(No guest responses recorded yet)'),
              csvCell(''),
              csvCell(''),
              0,
              ...ceremoniesList.map(() => csvCell('')),
              csvCell(''),
              csvCell(new Date().toLocaleDateString())
            ]
          ];

      // \uFEFF Byte Order Mark ensures Microsoft Excel & Google Sheets correctly decode UTF-8 characters
      const csvContent = '\uFEFF' + [headers.join(','), ...rows.map((row) => row.join(','))].join('\r\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });

      let downloaded = false;

      // Method 1: Legacy Edge/IE support
      if (typeof window.navigator?.msSaveOrOpenBlob === 'function') {
        window.navigator.msSaveOrOpenBlob(blob, fileName);
        downloaded = true;
      }

      // Method 2: Standard Blob download (without target="_blank" so browsers don't block or open blank tabs)
      if (!downloaded && typeof URL?.createObjectURL === 'function') {
        try {
          const blobUrl = URL.createObjectURL(blob);
          setCsvFallback({ url: blobUrl, name: fileName });
          const link = document.createElement('a');
          link.href = blobUrl;
          link.download = fileName;
          link.style.display = 'none';
          document.body.appendChild(link);
          link.click();
          downloaded = true;

          setTimeout(() => {
            try { document.body.removeChild(link); } catch (_) {}
            try { URL.revokeObjectURL(blobUrl); } catch (_) {}
            setCsvFallback((prev) => (prev?.url === blobUrl ? null : prev));
          }, 60000);
        } catch (blobErr) {
          console.warn('Blob export failed, trying fallback:', blobErr);
        }
      }

      // Method 3: Data URI fallback if Blob URL failed
      if (!downloaded) {
        try {
          const encodedUri = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csvContent);
          const link = document.createElement('a');
          link.href = encodedUri;
          link.download = fileName;
          link.style.display = 'none';
          document.body.appendChild(link);
          link.click();
          downloaded = true;
          setTimeout(() => {
            try { document.body.removeChild(link); } catch (_) {}
          }, 1000);
        } catch (uriErr) {
          console.warn('Data URI export failed:', uriErr);
        }
      }

      // Method 4: Mobile Web Share API fallback if direct downloads are unsupported (e.g. in-app webviews)
      if (!downloaded && navigator.share && typeof File === 'function') {
        try {
          const file = new File([csvContent], fileName, { type: 'text/csv' });
          if (!navigator.canShare || navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file], title: fileName });
            downloaded = true;
          }
        } catch (shareErr) {
          console.warn('Share fallback failed:', shareErr);
        }
      }

      setDownloadNotice(
        downloaded
          ? (responses.length > 0 ? 'CSV downloaded successfully!' : 'Downloaded template CSV roster.')
          : 'Unable to auto-download CSV in this browser.'
      );
      setTimeout(() => setDownloadNotice(''), 3500);
    } catch (err) {
      console.error('CSV export error:', err);
      setDownloadNotice('Failed to export CSV. Please try again.');
      setTimeout(() => setDownloadNotice(''), 4000);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-[#2A0A10] border-2 border-[#C6A15B] rounded-2xl sm:rounded-3xl shadow-2xl p-4 sm:p-8 text-[#FFF4E5] max-h-[94dvh] sm:max-h-[90vh] flex flex-col my-auto">
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3.5 sm:top-5 right-3.5 sm:right-5 p-1.5 sm:p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#FFF4E5] transition-colors z-30"
          title="Close Admin Portal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* AUTHENTICATION GATE */}
        {!isAuthenticated ? (
          <div className="py-8 sm:py-12 px-2 sm:px-4 max-w-md mx-auto text-center my-auto">
            <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto rounded-full bg-[#C6A15B]/20 border border-[#C6A15B] flex items-center justify-center mb-3 sm:mb-4 text-[#F5D77F]">
              <Lock className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#FFFDF9]">
              Family Admin Access
            </h3>
            <p className="text-xs font-serif text-[#E9B8AD] mt-1 mb-5 sm:mb-6">
              Enter the family secret passcode to view and manage guest RSVP responses.
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <input
                  type="password"
                  placeholder="Enter secret passcode"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-[#C6A15B]/60 text-center text-sm font-mono tracking-widest text-white focus:outline-none focus:border-[#F5D77F]"
                />
              </div>

              {errorMsg && (
                <p className="text-xs text-rose-300 font-serif">{errorMsg}</p>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-gradient-to-r from-[#C6A15B] to-[#9E7A36] text-[#2A0A10] font-serif font-bold text-xs uppercase tracking-widest shadow-md hover:brightness-110"
              >
                Access Guest Management Portal
              </button>

              <p className="text-[11px] text-[#C6A15B]/70 font-serif mt-2">
                Authorized family hosts only
              </p>
            </form>
          </div>
        ) : (
          /* AUTHENTICATED DASHBOARD */
          <div className="flex-1 flex flex-col overflow-y-auto sm:overflow-hidden pr-0.5">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 sm:pb-6 pr-10 sm:pr-12 border-b border-[#C6A15B]/30">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] sm:text-xs font-serif uppercase tracking-widest text-[#F5D77F] font-bold">
                    पारिवारिक प्रबंधन • FAMILY PORTAL
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-mono bg-emerald-950/80 border border-emerald-500/60 text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Google Sheets Live</span>
                  </span>
                </div>
                <h3 className="text-lg sm:text-2xl font-serif font-bold text-white">
                  Sakshi & Amol • Wedding RSVP Roster
                </h3>
              </div>

              <div className="flex items-center gap-2 flex-wrap w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleOpenSheet}
                  className="flex-1 sm:flex-initial px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-emerald-950/70 hover:bg-emerald-900 border border-emerald-500/70 text-[11px] sm:text-xs font-serif text-emerald-300 flex items-center justify-center gap-1.5 transition-all shadow-md hover:brightness-110 cursor-pointer"
                  title="Open live Google Spreadsheet in new tab"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Open Sheet</span>
                </button>

                <button
                  onClick={loadData}
                  className="flex-1 sm:flex-initial px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-[#C6A15B]/40 text-[11px] sm:text-xs font-serif flex items-center justify-center gap-1.5 text-[#F5D77F] transition-colors"
                  title="Refresh live data from Google Sheets"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>

                <button
                  type="button"
                  onClick={(e) => handleExportCSV(e)}
                  className="w-full sm:w-auto px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-gradient-to-r from-[#C6A15B] to-[#9E7A36] text-[#2A0A10] text-[11px] sm:text-xs font-serif font-bold flex items-center justify-center gap-1.5 sm:gap-2 shadow-md hover:brightness-110 transition-all cursor-pointer"
                  title="Download CSV spreadsheet of guest responses"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {downloadNotice && (
              <div className="pt-2 text-right">
                <span className="inline-flex items-center gap-2 text-[11px] font-serif text-emerald-300 bg-emerald-950/90 border border-emerald-500/60 px-3 py-1 rounded-full shadow-md">
                  <span>✓ {downloadNotice}</span>
                  {csvFallback && (
                    <a
                      href={csvFallback.url}
                      download={csvFallback.name}
                      className="underline text-[#F5D77F] hover:text-white"
                    >
                      Save file
                    </a>
                  )}
                </span>
              </div>
            )}

            {/* KPI STATS CARDS (Compact & Responsive on Mobile) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 my-3 sm:my-5">
              <div className="p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-black/40 border border-[#C6A15B]/40">
                <span className="text-[9px] sm:text-[10px] font-serif uppercase tracking-widest text-[#C6A15B]">Total RSVPs</span>
                <p className="text-lg sm:text-2xl font-serif font-bold text-white mt-0.5 sm:mt-1">{totalCount}</p>
              </div>

              <div className="p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-black/40 border border-[#C6A15B]/40">
                <span className="text-[9px] sm:text-[10px] font-serif uppercase tracking-widest text-[#C6A15B]">Confirmed Headcount</span>
                <p className="text-lg sm:text-2xl font-serif font-bold text-[#F5D77F] mt-0.5 sm:mt-1">{totalHeadcount} Guests</p>
              </div>

              <div className="p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-black/40 border border-[#C6A15B]/40">
                <span className="text-[9px] sm:text-[10px] font-serif uppercase tracking-widest text-[#C6A15B]">Joyfully Accepted</span>
                <p className="text-lg sm:text-2xl font-serif font-bold text-emerald-400 mt-0.5 sm:mt-1">{acceptedList.length}</p>
              </div>

              <div className="p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-black/40 border border-[#C6A15B]/40">
                <span className="text-[9px] sm:text-[10px] font-serif uppercase tracking-widest text-[#C6A15B]">Declined With Love</span>
                <p className="text-lg sm:text-2xl font-serif font-bold text-rose-400 mt-0.5 sm:mt-1">{declinedList.length}</p>
              </div>
            </div>

            {/* SEARCH & CEREMONY FILTER BAR */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mb-3 sm:mb-4">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#C6A15B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search by guest name or phone number..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 sm:py-2.5 rounded-xl bg-black/40 border border-[#C6A15B]/40 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-[#F5D77F]"
                />
              </div>

              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#C6A15B]" />
                <select
                  value={selectedCeremony}
                  onChange={(e) => setSelectedCeremony(e.target.value)}
                  className="w-full sm:w-auto px-3 py-2 sm:py-2.5 rounded-xl bg-black/50 border border-[#C6A15B]/40 text-xs text-white focus:outline-none focus:border-[#F5D77F]"
                >
                  <option value="all">All Ceremonies</option>
                  {WEDDING_DATA.ceremonies.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* GUEST RESPONSES VIEW (DESKTOP TABLE + MOBILE CARDS) */}
            <div className="flex-1 overflow-y-auto rounded-xl sm:rounded-2xl border border-[#C6A15B]/40 bg-black/30 p-2 sm:p-0 min-h-[160px]">
              {totalCount === 0 ? (
                <div className="py-8 sm:py-12 px-4 text-center">
                  <div className="w-12 h-12 mx-auto rounded-full bg-emerald-950/60 border border-emerald-500/50 flex items-center justify-center text-emerald-300 mb-2">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <p className="font-serif text-sm font-bold text-white">Google Sheet Connected & Ready</p>
                  <p className="text-xs font-serif text-[#E9B8AD] mt-1 max-w-sm mx-auto">
                    Your spreadsheet is connected. No responses have been submitted to your Google Sheet yet. Once guests fill out the RSVP form, their submissions will sync here automatically!
                  </p>
                  <button
                    type="button"
                    onClick={handleOpenSheet}
                    className="mt-4 px-4 py-2 rounded-xl bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/70 text-xs font-serif text-emerald-300 inline-flex items-center gap-1.5 transition-all shadow-md hover:brightness-110 cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Live Google Sheet</span>
                  </button>
                </div>
              ) : filteredResponses.length === 0 ? (
                <div className="py-8 text-center text-gray-400 italic text-xs font-serif">
                  No guest responses match the selected filters.
                </div>
              ) : (
                <>
                  {/* MOBILE VIEW (< 768px): BEAUTIFUL SCROLLABLE GUEST CARDS */}
                  <div className="block md:hidden space-y-2.5">
                    {filteredResponses.map((item, idx) => {
                      const isAccepted = item.attending === 'accepted';
                      const ceremoniesList = Array.isArray(item.ceremonies) ? item.ceremonies : [];
                      const guestName = String(item.fullName ?? item.full_name ?? 'Guest');
                      const guestCount = isAccepted ? (Number(item.guestCount ?? item.guest_count) || 1) : 0;

                      return (
                        <div 
                          key={item.id || item.mobile || idx} 
                          className="p-3.5 rounded-xl bg-black/60 border border-[#C6A15B]/40 text-left space-y-2 shadow-sm"
                        >
                          {/* Name & Attendance Status */}
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-serif font-bold text-sm text-white leading-tight">
                                {guestName}
                              </h4>
                              {item.mobile && (
                                <a 
                                  href={`tel:${String(item.mobile).replace(/\s+/g, '')}`} 
                                  className="text-[11px] font-mono text-[#F5D77F]/90 hover:underline inline-block mt-0.5"
                                >
                                  📞 {item.mobile}
                                </a>
                              )}
                            </div>
                            
                            <div className="shrink-0">
                              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                isAccepted ? 'bg-emerald-950 text-emerald-300 border border-emerald-600' : 'bg-red-950 text-rose-300 border border-rose-600'
                              }`}>
                                {isAccepted ? <CheckCircle className="w-2.5 h-2.5" /> : <XCircle className="w-2.5 h-2.5" />}
                                <span>{isAccepted ? `${guestCount} ${guestCount === 1 ? 'Guest' : 'Guests'}` : 'Declined'}</span>
                              </span>
                            </div>
                          </div>

                          {/* Ceremonies Attending */}
                          {isAccepted && ceremoniesList.length > 0 && (
                            <div className="pt-1.5 border-t border-white/10">
                              <span className="text-[10px] uppercase font-serif text-[#C6A15B] block mb-1">
                                Ceremonies Attending:
                              </span>
                              <div className="flex flex-wrap gap-1">
                                {ceremoniesList.map((cId) => (
                                  <span key={cId} className="px-2 py-0.5 rounded bg-[#C6A15B]/20 text-[10px] font-serif text-[#F5D77F] border border-[#C6A15B]/30 capitalize">
                                    {cId}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Blessings Note */}
                          {item.blessings && (
                            <div className="pt-1.5 border-t border-white/10 text-[11px] font-serif italic text-[#FFF4E5]/80">
                              <span className="text-[10px] uppercase text-[#C6A15B] not-italic block mb-0.5">
                                Blessings:
                              </span>
                              “{item.blessings}”
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* DESKTOP VIEW (>= 768px): FULL SPREADSHEET TABLE */}
                  <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-left text-xs font-serif">
                      <thead className="bg-[#1E050A] text-[#F5D77F] uppercase tracking-wider sticky top-0 border-b border-[#C6A15B]/30">
                        <tr>
                          <th className="py-3 px-4">Guest Name</th>
                          <th className="py-3 px-3">Contact</th>
                          <th className="py-3 px-3">Status</th>
                          <th className="py-3 px-3">Attendees</th>
                          <th className="py-3 px-4">Ceremonies</th>
                          <th className="py-3 px-4">Blessings Note</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 text-white/90">
                        {filteredResponses.map((item, idx) => {
                          const isAccepted = item.attending === 'accepted';
                          const ceremoniesList = Array.isArray(item.ceremonies) ? item.ceremonies : [];

                          return (
                            <tr key={item.id || item.mobile || idx} className="hover:bg-white/5 transition-colors">
                              <td className="py-3 px-4 font-bold text-white">
                                {item.fullName || item.full_name}
                              </td>
                              <td className="py-3 px-3 font-mono text-[11px] text-[#E9B8AD]">
                                {item.mobile}
                              </td>
                              <td className="py-3 px-3">
                                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                  isAccepted ? 'bg-emerald-950 text-emerald-300 border border-emerald-600' : 'bg-red-950 text-rose-300 border border-rose-600'
                                }`}>
                                  {isAccepted ? <CheckCircle className="w-2.5 h-2.5" /> : <XCircle className="w-2.5 h-2.5" />}
                                  <span>{isAccepted ? 'Accepted' : 'Declined'}</span>
                                </span>
                              </td>
                              <td className="py-3 px-3 font-bold text-center">
                                {isAccepted ? (item.guestCount ?? item.guest_count ?? 1) : 0}
                              </td>
                              <td className="py-3 px-4">
                                <div className="flex flex-wrap gap-1 max-w-xs">
                                  {ceremoniesList.map((cId) => (
                                    <span key={cId} className="px-1.5 py-0.5 rounded bg-white/10 text-[9px] text-[#F5D77F]">
                                      {cId}
                                    </span>
                                  ))}
                                </div>
                              </td>
                              <td className="py-3 px-4 text-[11px] italic text-[#FFF4E5]/80 max-w-xs truncate">
                                {item.blessings || '—'}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>

            {/* Footer Summary */}
            <div className="pt-3 mt-2 flex flex-col sm:flex-row justify-between items-center gap-2 text-[11px] text-[#C6A15B]/80 font-serif">
              <span>Showing {filteredResponses.length} of {totalCount} total entries</span>
              <span className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Live Data Source: Google Sheets</span>
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
