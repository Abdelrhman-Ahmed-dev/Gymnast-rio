/* ==========================================================
   Gymnastírio — Page Transitions (Vanilla JS)
   Handles link interception, exit/entrance orchestration,
   back/forward support, and double-click protection.
   ========================================================== */

(function () {
  'use strict';

  // --- Configuration ---
  var LEAVE_DURATION = 700;   // ms: total exit animation time before navigating
  var ENTER_CLEANUP  = 900;   // ms: time to remove .is-entering after entrance completes
  var SAFETY_TIMEOUT = 2000;  // ms: force-navigate if animation hangs
  var STORAGE_KEY    = 'gymnastirio-transition';

  // --- State ---
  var isTransitioning = false;

  // =============================================
  //  ENTRANCE ANIMATION
  // =============================================
  function playEntrance(useOverlay) {
    var body = document.body;

    // Remove the loading state
    body.classList.remove('page-loading');

    if (useOverlay) {
      // Full entrance: overlay sweeps out + content fades in
      body.classList.add('is-entering');
    } else {
      // First load: no overlay, just content fade in
      body.classList.add('first-load');
    }

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Clean up animation classes after they complete
    setTimeout(function () {
      body.classList.remove('is-entering');
      body.classList.remove('first-load');
      isTransitioning = false;
    }, ENTER_CLEANUP);
  }

  // =============================================
  //  EXIT ANIMATION + NAVIGATION
  // =============================================
  function navigateWithTransition(url) {
    if (isTransitioning) return;
    isTransitioning = true;

    var body = document.body;
    body.classList.add('is-leaving');

    // Tell the next page we arrived via transition
    try {
      sessionStorage.setItem(STORAGE_KEY, 'true');
    } catch (e) {
      // sessionStorage unavailable, entrance will just fade in
    }

    // Navigate after exit animation completes
    setTimeout(function () {
      window.location.href = url;
    }, LEAVE_DURATION);

    // Safety: force navigate if something goes wrong
    setTimeout(function () {
      if (isTransitioning) {
        window.location.href = url;
      }
    }, SAFETY_TIMEOUT);
  }

  // =============================================
  //  LINK INTERCEPTION
  // =============================================

  /**
   * Determine if a link click should trigger a page transition.
   * Returns false for external links, anchors, same-page, etc.
   */
  function shouldIntercept(link) {
    if (!link || !link.href) return false;

    // Skip links with explicit opt-out
    if (link.hasAttribute('data-no-transition')) return false;

    // Skip target="_blank"
    if (link.target && link.target !== '_self') return false;

    // Skip external links
    if (link.hostname !== window.location.hostname) return false;

    // Skip anchor-only links (#something)
    var href = link.getAttribute('href');
    if (!href || href === '#' || href.charAt(0) === '#') return false;

    // Skip if it's the exact same page
    if (link.href === window.location.href) return false;

    // Skip mailto, tel, javascript links
    if (/^(mailto:|tel:|javascript:)/i.test(href)) return false;

    return true;
  }

  function setupLinkInterception() {
    document.addEventListener('click', function (e) {
      // Find the closest <a> ancestor
      var link = e.target.closest ? e.target.closest('a') : null;

      // Fallback for older browsers without .closest()
      if (!link) {
        var el = e.target;
        while (el && el.tagName !== 'A') {
          el = el.parentElement;
        }
        link = el;
      }

      if (!link) return;
      if (!shouldIntercept(link)) return;

      e.preventDefault();
      navigateWithTransition(link.href);
    });
  }

  // =============================================
  //  ACTIVE NAV HIGHLIGHTING
  // =============================================
  function updateActiveNav() {
    var currentHref = window.location.href;
    var navLinks = document.querySelectorAll('nav a.a_style');

    for (var i = 0; i < navLinks.length; i++) {
      var link = navLinks[i];
      // Resolve the link's href to an absolute URL for comparison
      if (link.href === currentHref) {
        link.style.color = '#ffffff';
      }
    }
  }

  // =============================================
  //  BACK / FORWARD SUPPORT
  // =============================================
  function setupBackForward() {
    // pageshow fires on back/forward with bfcache
    window.addEventListener('pageshow', function (e) {
      if (e.persisted) {
        // Page restored from bfcache (back/forward button)
        document.body.classList.remove('is-leaving');
        isTransitioning = false;
        playEntrance(true);
      }
    });

    // Also handle popstate for non-bfcache cases
    window.addEventListener('popstate', function () {
      // The browser will navigate; we just ensure the entrance plays
      // (This is handled by the normal page load flow)
    });
  }

  // =============================================
  //  INITIALIZATION
  // =============================================
  function init() {
    setupLinkInterception();
    updateActiveNav();
    setupBackForward();

    // Check if we arrived via a transition
    var fromTransition = false;
    try {
      fromTransition = sessionStorage.getItem(STORAGE_KEY) === 'true';
      sessionStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      // sessionStorage unavailable
    }

    // Play the appropriate entrance
    playEntrance(fromTransition);
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
