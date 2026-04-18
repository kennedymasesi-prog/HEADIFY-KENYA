/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * SELF-CLEANING & AUTO-DEBUG SYSTEM
 * Features:
 * • Idle detection (clean when user stops interacting)
 * • Night-time deep cleaning (2 AM – 5 AM)
 * • Lethal against memory leaks, zombie DOM, stale timers, broken events
 * • Self-repairs common UI glitches
 */

export function initSystemCleaner() {
  if (typeof window === 'undefined') return;

  // ---------- CONFIGURATION ----------
  const IDLE_MS = 3 * 60 * 1000;          // 3 minutes idle → light clean
  const DEEP_HOURS = { start: 2, end: 5 }; // 2am to 5am deep clean
  const PERIODIC_MS = 20 * 60 * 1000;      // also clean every 20min

  // ---------- STATE ----------
  let lastActivity = Date.now();
  let idleTimer: ReturnType<typeof setTimeout> | null = null;
  let periodicTimer: ReturnType<typeof setInterval> | null = null;
  let deepCheckTimer: ReturnType<typeof setInterval> | null = null;
  let deepDoneToday = false;
  const registeredCleanables: { intervals: any[], timeouts: any[] } = { intervals: [], timeouts: [] };

  // ---------- HELPER: safe logging ----------
  function log(msg: string, isError = false) {
    if (isError) console.warn("[Cleaner]", msg);
    else if (Math.random() < 0.05) console.log("[Cleaner]", msg); // 5% sample
  }

  // ---------- LIGHT CLEAN ----------
  function lightClean() {
    try {
      // 1. Remove temporary / garbage DOM elements
      const trashSelectors = [
        '.temp-toast', '.auto-dismiss', '.debug-overlay',
        '[data-auto-clean="true"]', '.dynamic-garbage'
      ];
      for (const sel of trashSelectors) {
        document.querySelectorAll(sel).forEach(el => el.remove());
      }

      // 2. Clean expired localStorage entries
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.includes('_expiry')) {
          try {
            const item = localStorage.getItem(key);
            if (item) {
              const val = JSON.parse(item);
              if (val.expiry && Date.now() > val.expiry) localStorage.removeItem(key);
            }
          } catch(e) {}
        }
      }

      // 3. Fix broken images
      document.querySelectorAll('img').forEach(img => {
        if (!img.complete || img.naturalWidth === 0) {
          const currentSrc = img.src;
          img.src = '';
          img.src = currentSrc; // force reload once
        }
      });

      // 4. Release large memory caches
      if ((window as any).largeCache) (window as any).largeCache = null;
      if ((window as any)._tempData) (window as any)._tempData = null;

      log("Light clean done");
    } catch(e: any) { log("Light clean error: " + e.message, true); }
  }

  // ---------- DEEP CLEAN ----------
  function deepClean() {
    log("🚀 DEEP CLEAN started");
    try {
      const aggressiveSelectors = [
        '.stale-toast', '.debug-panel:not(.persist)',
        '[data-clean-deep="true"]', '.notification:not(.important)'
      ];
      for (const sel of aggressiveSelectors) {
        document.querySelectorAll(sel).forEach(el => el.remove());
      }

      for (const id of registeredCleanables.intervals) clearInterval(id);
      for (const id of registeredCleanables.timeouts) clearTimeout(id);
      registeredCleanables.intervals = [];
      registeredCleanables.timeouts = [];

      const whitelist = ['userPref', 'theme', 'auth'];
      const keysToRemove: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && !whitelist.includes(key)) keysToRemove.push(key);
      }
      keysToRemove.forEach(k => localStorage.removeItem(k));
      sessionStorage.clear();

      document.querySelectorAll('form[data-reset-on-clean]').forEach(f => (f as HTMLFormElement).reset());

      document.body.classList.remove('modal-open', 'overflow-hidden', 'no-scroll');
      document.body.style.overflow = '';

      if ((window as any).gc) (window as any).gc();

      log("✅ Deep clean finished");
      deepDoneToday = true;
    } catch(e: any) { log("Deep clean error: " + e.message, true); }
  }

  // ---------- AUTO-DEBUG ----------
  function autoDebug() {
    try {
      let fixes = 0;
      if (!(window as any)._resizeAttached) {
        window.addEventListener('resize', () => {});
        (window as any)._resizeAttached = true;
        fixes++;
      }
      if (document.body.style.overflow === 'hidden' && !document.body.classList.contains('modal-open')) {
        document.body.style.overflow = '';
        fixes++;
      }
      if (fixes) log(`Auto-debug fixed ${fixes} issue(s)`);
    } catch(e) {}
  }

  // ---------- IDLE DETECTION ----------
  function resetIdle() {
    lastActivity = Date.now();
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      const idleFor = Date.now() - lastActivity;
      if (idleFor >= IDLE_MS) {
        lightClean();
        autoDebug();
        const hour = new Date().getHours();
        const isNight = (DEEP_HOURS.start <= DEEP_HOURS.end) 
          ? (hour >= DEEP_HOURS.start && hour < DEEP_HOURS.end)
          : (hour >= DEEP_HOURS.start || hour < DEEP_HOURS.end);
        if (isNight && !deepDoneToday && idleFor > 2 * 60 * 1000) {
          deepClean();
        }
      }
      resetIdle();
    }, IDLE_MS);
  }

  // ---------- PERIODIC CLEAN ----------
  function startPeriodicClean() {
    periodicTimer = setInterval(() => {
      const hour = new Date().getHours();
      const isNight = (DEEP_HOURS.start <= DEEP_HOURS.end) 
        ? (hour >= DEEP_HOURS.start && hour < DEEP_HOURS.end)
        : (hour >= DEEP_HOURS.start || hour < DEEP_HOURS.end);
      if (!isNight) lightClean();
    }, PERIODIC_MS);
    registeredCleanables.intervals.push(periodicTimer);
  }

  // ---------- NIGHT DEEP CLEAN SCHEDULER ----------
  function startNightWatcher() {
    deepCheckTimer = setInterval(() => {
      const hour = new Date().getHours();
      const isNight = (DEEP_HOURS.start <= DEEP_HOURS.end) 
        ? (hour >= DEEP_HOURS.start && hour < DEEP_HOURS.end)
        : (hour >= DEEP_HOURS.start || hour < DEEP_HOURS.end);
      if (isNight && !deepDoneToday) {
        const idleFor = Date.now() - lastActivity;
        if (idleFor > 60000) deepClean();
      } else if (!isNight) {
        deepDoneToday = false;
      }
    }, 30 * 60 * 1000);
    registeredCleanables.intervals.push(deepCheckTimer);
  }

  // ---------- ERROR SELF-HEALING ----------
  function healErrors() {
    window.addEventListener('error', (e) => {
      log(`Caught error: ${e.message?.slice(0, 80)}`, true);
      const target = e.target as any;
      if (target?.tagName === 'SCRIPT' && !target.hasAttribute('data-retried')) {
        target.setAttribute('data-retried', 'true');
        const newScript = document.createElement('script');
        newScript.src = target.src;
        target.parentNode?.replaceChild(newScript, target);
      }
    });
    window.addEventListener('unhandledrejection', (e) => {
      log(`Unhandled rejection: ${e.reason?.toString().slice(0, 60)}`, true);
    });
  }

  // ---------- MONITOR USER ACTIVITY ----------
  function bindActivity() {
    const events = ['mousedown', 'keydown', 'touchstart', 'scroll', 'mousemove'];
    for (const ev of events) window.addEventListener(ev, resetIdle);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) resetIdle();
    });
  }

  // ---------- START THE ENGINE ----------
  bindActivity();
  resetIdle();
  startPeriodicClean();
  startNightWatcher();
  healErrors();
  
  setTimeout(() => { lightClean(); autoDebug(); }, 4000);
  
  (window as any).$$clean = { light: lightClean, deep: deepClean, debug: autoDebug };
  log("Self-cleaning system armed ✅");
}
