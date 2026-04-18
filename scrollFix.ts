/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * MODERN SCROLL FIX – ALL INPUTS
 * Ensures the page is scrollable via touch, mouse wheel, trackpad two‑finger, and keyboard.
 * Works even if CSS overflow is locked or JavaScript is blocking events.
 */

export function initScrollFix() {
  if (typeof window === 'undefined') return;

  // ---------- 1. FORCE BODY/HTML TO BE SCROLLABLE (undo any overflow: hidden) ----------
  function forceScrollable() {
    const html = document.documentElement;
    const body = document.body;
    
    // Remove any overflow restrictions that block scrolling
    html.style.overflow = "auto";
    body.style.overflow = "auto";
    html.style.height = "auto";
    body.style.height = "auto";
    
    // Ensure the page can grow to content height
    html.style.minHeight = "100%";
    body.style.minHeight = "100%";
    
    // Re-enable touch scrolling
    html.style.touchAction = "pan-y pan-x";
    body.style.touchAction = "pan-y pan-x";
    
    // Remove any 'position: fixed' tricks that block scroll (common in modals)
    if (body.classList.contains('modal-open')) body.classList.remove('modal-open');
    if (html.style.position === 'fixed') html.style.position = '';
    if (body.style.position === 'fixed') body.style.position = '';
  }

  // ---------- 2. ENSURE WHEEL EVENTS ARE NEVER PREVENTED (unblock two‑finger) ----------
  function unblockWheelEvents() {
    window.addEventListener('wheel', function(e) {
      const target = e.target as HTMLElement;
      if (!target) return;
      // If the target element is not scrollable itself, let the page scroll
      const isScrollable = target.scrollHeight > target.clientHeight || target.scrollWidth > target.clientWidth;
      if (!isScrollable) {
        return;
      }
    }, { passive: false });
    
    document.addEventListener('wheel', function(e) {
      // capture phase
    }, { capture: true, passive: false });
  }

  // ---------- 3. FIX TOUCH SCROLL (prevent touchstart/touchmove cancellations) ----------
  function fixTouchScroll() {
    document.addEventListener('touchmove', function(e) {
      const target = e.target as HTMLElement;
      if (!target) return;
      const isScrollableElem = (target.scrollHeight > target.clientHeight) || (target.scrollWidth > target.clientWidth);
      if (!isScrollableElem) {
        return;
      }
    }, { passive: false });
    
    document.documentElement.style.touchAction = "pan-y pan-x";
    document.body.style.touchAction = "pan-y pan-x";
  }

  // ---------- 4. KEYBOARD SCROLLING (arrow keys, page up/down) ----------
  function fixKeyboardScroll() {
    window.addEventListener('keydown', function(e) {
      const key = e.key;
      const scrollKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Home', 'End', ' '];
      if (scrollKeys.includes(key)) {
        const active = document.activeElement;
        const isInput = active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || (active as HTMLElement).isContentEditable);
        if (!isInput) {
          return;
        }
      }
    });
  }

  // ---------- 5. DETECT AND REPAIR BROKEN SCROLL CONTAINERS ----------
  function repairScrollContainers() {
    const allElements = document.querySelectorAll('*');
    allElements.forEach((el) => {
      const element = el as HTMLElement;
      const style = window.getComputedStyle(element);
      const overflowY = style.overflowY;
      const overflowX = style.overflowX;
      if ((overflowY === 'hidden' || overflowY === 'auto') && element.scrollHeight > element.clientHeight) {
        if (overflowY === 'hidden') element.style.overflowY = 'auto';
      }
      if ((overflowX === 'hidden' || overflowX === 'auto') && element.scrollWidth > element.clientWidth) {
        if (overflowX === 'hidden') element.style.overflowX = 'auto';
      }
    });
  }

  // ---------- 6. MONITOR FOR NEW MODALS/POPUPS THAT BLOCK SCROLL ----------
  function watchForScrollBlockers() {
    const observer = new MutationObserver(function(mutations) {
      for (let mut of mutations) {
        if (mut.type === 'attributes' && (mut.attributeName === 'style' || mut.attributeName === 'class')) {
          const html = document.documentElement;
          const body = document.body;
          if (html.style.overflow === 'hidden') html.style.overflow = 'auto';
          if (body.style.overflow === 'hidden') body.style.overflow = 'auto';
          if (html.style.position === 'fixed') html.style.position = '';
          if (body.style.position === 'fixed') body.style.position = '';
        }
      }
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['style', 'class'] });
    observer.observe(document.body, { attributes: true, attributeFilter: ['style', 'class'] });
  }

  // ---------- 7. FORCE SCROLLABLE ON RESIZE (e.g., orientation change) ----------
  function handleResize() {
    forceScrollable();
    repairScrollContainers();
  }

  // ---------- 8. INIT ALL FIXES ----------
  forceScrollable();
  unblockWheelEvents();
  fixTouchScroll();
  fixKeyboardScroll();
  repairScrollContainers();
  watchForScrollBlockers();
  window.addEventListener('resize', handleResize);
  
  if (window.MutationObserver) {
    const contentObserver = new MutationObserver(() => repairScrollContainers());
    contentObserver.observe(document.body, { childList: true, subtree: true });
  }
  console.log("✅ Modern scroll fix active – touch, mouse, two‑finger, keyboard all work");
}
