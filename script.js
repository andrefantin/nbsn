/**
 * NBSN Landing Page - Track Player
 * Handles track rendering and interaction
 */

// ==========================================
// TRACKS DATA
// ==========================================
const tracks = [
  { num: 1, title: "Feast", url: "https://example.com/track-01" },
  { num: 2, title: "Her side of the sky", url: "https://example.com/track-02" },
  { num: 3, title: "Hollow choirs", url: "https://example.com/track-03" },
  { num: 4, title: "Out of the cage", url: "https://example.com/track-04" },
  { num: 5, title: "Paper ghost", url: "https://example.com/track-05" },
  { num: 6, title: "Rising", url: "https://example.com/track-06" },
  { num: 7, title: "The shelf", url: "https://example.com/track-07" },
  { num: 8, title: "You pulled me from the storm", url: "https://example.com/track-08" },
  { num: 9, title: "Your shadow folds into my day", url: "https://example.com/track-09" }
];

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

/**
 * Check if user prefers reduced motion
 * @returns {boolean}
 */
function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Format track number with leading zero
 * @param {number} num - Track number
 * @returns {string}
 */
function formatTrackNum(num) {
  return num.toString().padStart(2, '0');
}

/**
 * Create play icon SVG
 * @returns {string}
 */
function createPlayIcon() {
  return `
    <div class="play-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" fill="none"/>
        <polygon points="10,8 16,12 10,16" fill="currentColor" stroke="none"/>
      </svg>
    </div>
  `;
}

// ==========================================
// TRACK RENDERING
// ==========================================

/**
 * Render a single track tile
 * @param {Object} track - Track object
 * @returns {HTMLElement}
 */
function renderTrackTile(track) {
  const tile = document.createElement('a');
  tile.className = 'track-tile';
  tile.href = track.url;
  tile.setAttribute('rel', 'noopener noreferrer');
  tile.setAttribute('role', 'listitem');
  tile.setAttribute('aria-label', `Play Track ${formatTrackNum(track.num)}, ${track.title}`);
  tile.dataset.trackNum = track.num;

  // Track number
  const trackNum = document.createElement('span');
  trackNum.className = 'track-num';
  trackNum.textContent = formatTrackNum(track.num);

  // Track title
  const trackTitle = document.createElement('span');
  trackTitle.className = 'track-title';
  trackTitle.textContent = track.title;

  // Assemble tile
  tile.appendChild(trackNum);
  tile.appendChild(trackTitle);
  tile.insertAdjacentHTML('beforeend', createPlayIcon());

  return tile;
}

/**
 * Render all tracks into the grid
 */
function renderTracks() {
  const grid = document.getElementById('tracksGrid');

  if (!grid) {
    console.error('Track grid container not found');
    return;
  }

  // Clear existing content (except noscript)
  const noscriptElement = grid.querySelector('noscript');
  grid.innerHTML = '';
  if (noscriptElement) {
    grid.appendChild(noscriptElement);
  }

  // Render each track
  tracks.forEach(track => {
    const tile = renderTrackTile(track);
    grid.appendChild(tile);
  });

  console.log(`✅ Rendered ${tracks.length} tracks`);
}

// ==========================================
// TRACK INTERACTION
// ==========================================

/**
 * Handle track click/activation
 * @param {Event} e - Click event
 */
function handleTrackClick(e) {
  e.preventDefault();

  const tile = e.currentTarget;
  const trackNum = tile.dataset.trackNum;
  const track = tracks.find(t => t.num === parseInt(trackNum));

  if (!track) {
    console.error('Track not found:', trackNum);
    return;
  }

  console.log(`▶️  Playing Track ${formatTrackNum(track.num)}: "${track.title}"`);
  console.log(`🔗 URL: ${track.url}`);

  // Add visual feedback
  tile.style.transform = 'translateY(-2px) scale(1.01)';
  setTimeout(() => {
    tile.style.transform = '';
  }, 200);

  // TODO: Integrate with actual audio player
  // For now, this is a placeholder that logs to console
}

/**
 * Set up event listeners for track tiles
 */
function setupTrackListeners() {
  const tiles = document.querySelectorAll('.track-tile');

  tiles.forEach(tile => {
    tile.addEventListener('click', handleTrackClick);

    // Keyboard support (Enter/Space)
    tile.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleTrackClick(e);
      }
    });
  });

  console.log(`✅ Set up listeners for ${tiles.length} tracks`);
}

// ==========================================
// ANIMATION CONTROL
// ==========================================

/**
 * Disable animations if user prefers reduced motion
 */
function handleReducedMotion() {
  if (prefersReducedMotion()) {
    console.log('⚠️  Reduced motion detected - disabling animations');
    document.body.classList.add('reduced-motion');

    // Freeze background animation
    const bg = document.querySelector('.animated-bg');
    if (bg) {
      bg.style.animation = 'none';
    }
  }
}

// ==========================================
// ACCESSIBILITY ENHANCEMENTS
// ==========================================

/**
 * Announce page load to screen readers
 */
function announcePageLoad() {
  // Create live region for announcements
  const liveRegion = document.createElement('div');
  liveRegion.setAttribute('role', 'status');
  liveRegion.setAttribute('aria-live', 'polite');
  liveRegion.className = 'sr-only';
  liveRegion.style.cssText = 'position:absolute;left:-10000px;width:1px;height:1px;overflow:hidden;';
  document.body.appendChild(liveRegion);

  // Announce after brief delay
  setTimeout(() => {
    liveRegion.textContent = 'NBSN album page loaded. 9 tracks available.';
  }, 1000);
}

// ==========================================
// INITIALIZATION
// ==========================================

/**
 * Initialize the app
 */
function init() {
  console.log('🎵 NBSN — New Beat, Same Night');
  console.log('🎧 Initializing track player...');

  // Check for reduced motion preference
  handleReducedMotion();

  // Render tracks
  renderTracks();

  // Set up interactions
  setupTrackListeners();

  // Accessibility announcements
  announcePageLoad();

  console.log('✅ Player ready');
}

// ==========================================
// DOM READY
// ==========================================

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// ==========================================
// EXPORTS (for potential module usage)
// ==========================================
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { tracks, renderTracks, prefersReducedMotion };
}
