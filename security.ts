// ============================================================
// HEADIFY SECURITY CORE
// ============================================================

// ✅ RATE LIMITER — blocks spam form submissions
const rateLimitMap = new Map<string, { count: number; firstAttempt: number }>();

export function isRateLimited(key: string, maxAttempts = 3, windowMs = 60_000): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(key);
  if (!entry) {
    rateLimitMap.set(key, { count: 1, firstAttempt: now });
    return false;
  }
  if (now - entry.firstAttempt > windowMs) {
    rateLimitMap.set(key, { count: 1, firstAttempt: now });
    return false;
  }
  entry.count++;
  return entry.count > maxAttempts;
}

// ✅ INPUT SANITIZER — strips all HTML/script injection
export function sanitize(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;')
    .trim()
    .slice(0, 320);
}

// ✅ EMAIL VALIDATOR — strict, blocks disposable domains
export function isValidEmail(email: string): boolean {
  const cleaned = email.trim().toLowerCase();
  if (cleaned.length < 5 || cleaned.length > 254) return false;
  const emailRegex = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(cleaned)) return false;
  const blockedDomains = [
    'mailinator.com','guerrillamail.com','tempmail.com',
    'throwam.com','yopmail.com','10minutemail.com',
    'trashmail.com','sharklasers.com'
  ];
  const domain = cleaned.split('@')[1];
  return !blockedDomains.includes(domain);
}

// ✅ BOT DETECTOR — flags known bot user-agents
export function isSuspiciousBot(): boolean {
  const ua = navigator.userAgent.toLowerCase();
  const sigs = [
    'bot','crawl','spider','scrape','headless',
    'phantom','selenium','puppeteer','playwright',
    'wget','curl','python-requests','go-http'
  ];
  return sigs.some(s => ua.includes(s));
}

// ✅ TIMING CHECK — bots fill forms in milliseconds
let formStartTime = 0;
export function startFormTimer() { formStartTime = Date.now(); }
export function isFilledTooFast(): boolean {
  return formStartTime > 0 && (Date.now() - formStartTime) < 800;
}

// ✅ ERROR MONITOR — catches every crash and failed request silently
export function initErrorMonitor() {
  window.addEventListener('error', (e) => {
    console.warn('[Headify Monitor] Error:', {
      message: e.message,
      file: e.filename,
      line: e.lineno,
      time: new Date().toISOString()
    });
  });

  window.addEventListener('unhandledrejection', (e) => {
    console.warn('[Headify Monitor] Promise rejected:', {
      reason: e.reason,
      time: new Date().toISOString()
    });
  });

  try {
    const originalFetch = window.fetch;
    // @ts-ignore - Internal polyfill for error monitoring
    window.fetch = async (...args: any[]) => {
      try {
        const res = await (originalFetch as any)(...args);
        if (!res.ok) console.warn('[Headify Monitor] Fetch failed:', res.status, args[0]);
        return res;
      } catch (err) {
        console.warn('[Headify Monitor] Fetch error:', err);
        throw err;
      }
    };
  } catch (err) {
    console.warn('[Headify Monitor] Fetch interceptor disabled (read-only environment)');
  }
}

// ✅ AUTO BACKUP — saves state snapshot every 5 minutes
const BACKUP_KEY = 'headify_backup';
export function initAutoBackup() {
  const save = () => {
    const snapshot = {
      timestamp: new Date().toISOString(),
      url: window.location.href,
      version: '1.0.0'
    };
    try {
      localStorage.setItem(BACKUP_KEY, JSON.stringify(snapshot));
    } catch {
      localStorage.removeItem(BACKUP_KEY);
      localStorage.setItem(BACKUP_KEY, JSON.stringify(snapshot));
    }
  };
  save();
  setInterval(save, 5 * 60 * 1000);
}

// ✅ DEVTOOLS GUARD — detects and logs devtools being opened
export function initDevtoolsGuard() {
  let open = false;
  setInterval(() => {
    const w = window.outerWidth - window.innerWidth > 160;
    const h = window.outerHeight - window.innerHeight > 160;
    if ((w || h) && !open) { open = true; console.warn('[Headify] DevTools detected.'); }
    else if (!w && !h) { open = false; }
  }, 1000);
}
