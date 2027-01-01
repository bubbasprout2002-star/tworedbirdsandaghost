/* ============================================================
   Two Redbirds and a Ghost — Interactive App Logic
   Real Season 1 episode archive, search/filters, detail modal,
   localStorage-backed Ghost Energy Power Rankings fan poll,
   and mailbag email-draft composer.
   ============================================================ */

(() => {
  'use strict';

  const SHOW_URLS = {
    rss: 'https://rss.com/podcasts/the-david-nic-show/',
    castbox: 'https://castbox.fm/channel/Two-Redbirds-and-a-Ghost-id7434696',
    tunein: 'https://tunein.com/radio/Two-Redbirds-and-a-Ghost-p4856420/',
    youtube: 'https://www.youtube.com/@tworedbirdsandaghost',
    email: 'tworedbirdsandaghost@gmail.com'
  };

  // Real Season 1 Episodes (verified from RSS.com, Castbox & TuneIn)
  const EPISODES = [
    {
      id: 's1e27',
      code: 'S1 · E27',
      date: 'Dec 30, 2026',
      duration: '31:35',
      title: 'Talking College Football Playoffs, the guys calling for an Iowa upset over Notre Dame!',
      category: 'cfb',
      categoryLabel: 'College Football',
      tags: ['CFP', 'Iowa Hawkeyes', 'Bowl Games'],
      summary: 'Nic and David lock in on the College Football Playoff slate — and both guys boldly pick Iowa to pull off the upset over Notre Dame.',
      topics: [
        'College Football Playoff matchup breakdown',
        'Why both Nic and David are calling Iowa over Notre Dame',
        'YouTube push: help the guys hit 50 subscribers'
      ],
      url: 'https://rss.com/podcasts/the-david-nic-show/3487949/'
    },
    {
      id: 'dec23',
      code: 'Dec 23',
      date: 'Dec 23, 2026',
      duration: '36:44',
      title: "Cardinals sign James Outman to minor league deal & Rob Manfred is the WORST commissioner in sports. More College Picks & Ghost put palm tree bark in David's can",
      category: 'cardinals',
      categoryLabel: 'Cardinals & MLB',
      tags: ['Cardinals', 'Rob Manfred', 'Ghost Can'],
      summary: 'Breaking down the Cardinals minor-league signing of James Outman, venting about Rob Manfred, dropping fresh bowl picks, and surviving a truly questionable Ghost can.',
      topics: [
        'Cardinals sign James Outman to a minor league deal',
        'Rob Manfred commissioner rant',
        'More college football bowl picks',
        "Ghost Energy taste test: palm tree bark in David's can?"
      ],
      url: 'https://castbox.fm/episode/Cardinals-sign-James-Outman-to-minor-league-deal-%26-Rob-Manfred-is-the-WORST-commissioner-in-sports.-More-College-Picks-%26-Ghost-put-palm-tree-bark-in-David\'s-can-id7434696-id1038915248'
    },
    {
      id: 'dec21',
      code: 'Dec 21',
      date: 'Dec 21, 2026',
      duration: '33:31',
      title: 'Nic officially got scammed, the guys pick the Tues/Wed CFB slate, and the WORST Ghost flavor yet?!',
      category: 'rails',
      categoryLabel: 'Off the Rails',
      tags: ['Scam Alert', 'CFB Picks', 'Ghost'],
      summary: 'The Hawkeyes shock the Vols, David catches a hot streak with his picks, Underwood fleeces Michigan, an update on Nic getting scammed, and a contender for the worst Ghost flavor ever.',
      topics: [
        'Official update on Nic getting scammed',
        'Iowa shocks Tennessee & Tuesday/Wednesday CFB bowl slate',
        'Underwood fleeces Michigan discussion',
        'The WORST Ghost flavor reviewed yet?'
      ],
      url: SHOW_URLS.castbox
    },
    {
      id: 'dec17',
      code: 'Dec 17',
      date: 'Dec 17, 2026',
      duration: '48:28',
      title: 'OFF THE RAILS 2.0! Thomas Castellanos banned from CFP?! College Football Picks, Ghost Power Rankings & SCAM ALERT!',
      category: 'ghost',
      categoryLabel: 'Ghost Rankings',
      tags: ['Power Rankings', 'CFP', 'Off the Rails'],
      summary: 'Nearly an hour of pure chaos: college football picks, a brand-new Ghost Energy Power Rankings update, and Nic breaks the news on being scammed.',
      topics: [
        'Thomas Castellanos & CFP storyline',
        'Fresh College Football picks',
        'Updated Ghost Energy Power Rankings',
        'Nic reveals the full Scam Alert story'
      ],
      url: SHOW_URLS.castbox
    },
    {
      id: 'dec14',
      code: 'Dec 14',
      date: 'Dec 14, 2026',
      duration: '41:52',
      title: 'PCA caused a code brown?! MLB lockout talks go nowhere, crazy plane ticket prices, and college football recap + bowl picks',
      category: 'cardinals',
      categoryLabel: 'Cardinals & MLB',
      tags: ['MLB Lockout', 'PCA', 'Bowl Picks'],
      summary: 'A code brown involving Pete Crow-Armstrong, stalled MLB/MLBPA lockout talks, outrageous plane ticket prices, and Tuesday/Wednesday bowl game picks.',
      topics: [
        'Pete Crow-Armstrong "code brown" story',
        'MLB / MLBPA lockout talks go nowhere',
        'Airfare price meltdown',
        'CFB weekend recap + midweek bowl picks'
      ],
      url: 'https://castbox.fm/episode/PCA-caused-a-code-brown-!-MLB-lockout-talks-go-nowhere%2C-crazy-plane-ticket-prices%2C-and-college-footbal-recap-%2B-Tuesday-and-Wednesday-bowl-game-picks-id7434696-id1035907490'
    },
    {
      id: 'dec11',
      code: 'Dec 11',
      date: 'Dec 11, 2026',
      duration: '36:41',
      title: 'The Redbird Time Machine: Dream Teams & Baseball Memories!',
      category: 'history',
      categoryLabel: 'Time Machine',
      tags: ['Cardinals History', 'Dream Teams', 'Nostalgia'],
      summary: 'Hop aboard the Redbird Time Machine! Nic and David draft their ultimate St. Louis Cardinals dream teams from players in their lifetimes and relive unforgettable memories.',
      topics: [
        'Building ultimate Cardinals dream-team lineups & rotations',
        'Favorite Redbird legends who cannot be left off the roster',
        'Unforgettable ballpark moments & baseball memories'
      ],
      url: 'https://castbox.fm/episode/The-Redbird-Time-Machine%3A-Dream-Teams-%26-Baseball-Memories!-id7434696-id1035311635'
    },
    {
      id: 's1e20',
      code: 'S1 · E20',
      date: 'Dec 9, 2026',
      duration: '45:31',
      title: 'Redbirds Rising? Legends Get Their Due & College Football Showdowns!',
      category: 'cardinals',
      categoryLabel: 'Cardinals & MLB',
      tags: ['Cardinals', 'Hall of Fame', 'CFB'],
      summary: 'Did St. Louis finally do something good? Plus, Bruce Bochy and Dusty Baker earn their calls to the Baseball Hall of Fame before switching gears to CFB predictions.',
      topics: [
        'Cardinals offseason check-in: actual progress or low bar?',
        'Bruce Bochy & Dusty Baker Hall of Fame honors',
        'College Football showdown previews & picks'
      ],
      url: 'https://rss.com/podcasts/the-david-nic-show/3402299/'
    },
    {
      id: 'dec02',
      code: 'Dec 2',
      date: 'Dec 2, 2026',
      duration: '—',
      title: 'The MLB Lockout has started, another bad Cardinals signing, college football picks + Nic gives a SCAM ALERT?!',
      category: 'cardinals',
      categoryLabel: 'Cardinals & MLB',
      tags: ['MLB Lockout', 'Cardinals', 'Scam Alert'],
      summary: 'Reacting to the start of the MLB lockout, another frustrating Cardinals signing, college football picks, and the original Scam Alert teaser.',
      topics: [
        'Immediate reaction to the MLB lockout beginning',
        'Cardinals signing breakdown',
        'College football picks & the first Scam Alert'
      ],
      url: SHOW_URLS.tunein
    },
    {
      id: 's1e17',
      code: 'S1 · E17',
      date: 'Nov 27, 2026',
      duration: '32:20',
      title: 'Overreactions Only: MLB Trade Bombs & College Football Locks',
      category: 'cfb',
      categoryLabel: 'College Football',
      tags: ['MLB Rumors', 'CFB Locks', 'Hot Takes'],
      summary: 'Unfiltered MLB chaos, suspiciously confident college football picks, and zero accountability. Come for the sharp analysis, stay for the stupid bets.',
      topics: [
        'Biggest MLB trade rumors & bad front-office roasts',
        'Saturday CFB "guaranteed" locks',
        'Pure overreaction energy all episode long'
      ],
      url: 'https://rss.com/podcasts/the-david-nic-show/3364125/'
    },
    {
      id: 's1e16',
      code: 'S1 · E16',
      date: 'Nov 25, 2026',
      duration: '43:15',
      title: 'Thanksgiving Special: Cardinals minor league changes, Manfred $1M salary, Ghost Power Rankings Shakeup & NFL drama',
      category: 'ghost',
      categoryLabel: 'Ghost Rankings',
      tags: ['Thanksgiving', 'Ghost', 'MLB'],
      summary: 'Cardinals let go of two minor league coaches, Rob Manfred proposes a $1M minimum salary, a major Ghost Power Rankings shakeup, Friday CFB preview, and Aaron Rodgers/Mike McCarthy headlines.',
      topics: [
        'Cardinals minor league coaching staff changes',
        'Rob Manfred $1M minimum salary proposal',
        'Ghost Energy Power Rankings shakeup',
        'Friday NCAAF preview & Aaron Rodgers Steelers drama'
      ],
      url: 'https://rss.com/podcasts/the-david-nic-show/3357199/'
    },
    {
      id: 'nov20',
      code: 'Nov 20',
      date: 'Nov 20, 2026',
      duration: '—',
      title: 'Cardinals Non-Tender Nolan Gorman, Keep Pedro Pages; MLB Trades, Salary Cap/Floor & CFB Rankings',
      category: 'cardinals',
      categoryLabel: 'Cardinals & MLB',
      tags: ['Nolan Gorman', 'Pedro Pages', 'MLB'],
      summary: 'Reacting to St. Louis non-tendering Nolan Gorman while keeping Pedro Pages, MLB trade chatter, Rob Manfred on a salary cap/floor, and fresh CFB picks.',
      topics: [
        'Nolan Gorman non-tender & Pedro Pages decision',
        'League-wide MLB trades & signings',
        'Salary cap / salary floor debate',
        'College Football rankings & picks'
      ],
      url: SHOW_URLS.tunein
    },
    {
      id: 's1e11',
      code: 'S1 · E11',
      date: 'Nov 7, 2026',
      duration: '39:45',
      title: 'The struggle bus episode',
      category: 'rails',
      categoryLabel: 'Off the Rails',
      tags: ['Silver Sluggers', 'PCA', 'MLB'],
      summary: 'Silver Slugger awards, PCA talk, college football chatter, and the guys fighting through a certified struggle-bus recording session.',
      topics: [
        'Silver Slugger winners & snubs',
        'Pete Crow-Armstrong talk',
        'MLB, NFL & NCAAF roundup'
      ],
      url: 'https://rss.com/podcasts/the-david-nic-show/3302278/'
    },
    {
      id: 's1e10',
      code: 'S1 · E10',
      date: 'Nov 5, 2026',
      duration: '26:24',
      title: 'College Football Rankings, Playoffs & New Ghost Power Rankings',
      category: 'ghost',
      categoryLabel: 'Ghost Rankings',
      tags: ['CFP', 'Ghost', 'Rankings'],
      summary: 'A punchy, fast-paced episode covering the College Football Playoff rankings shakeup and an updated Ghost Energy Power Rankings list.',
      topics: [
        'College Football Playoff rankings reaction',
        'Contender vs. pretender breakdown',
        'Updated Ghost Energy flavor rankings'
      ],
      url: 'https://rss.com/podcasts/the-david-nic-show/3295357/'
    },
    {
      id: 's1e7',
      code: 'S1 · E7',
      date: 'Oct 22, 2026',
      duration: '39:52',
      title: "MLB News: Aaron Boone's playoff record, Fielding Bible Awards, World Series Preview & NCAAF Top 25",
      category: 'cardinals',
      categoryLabel: 'Cardinals & MLB',
      tags: ['World Series', 'Yankees', 'NCAAF'],
      summary: 'Aaron Boone playoff stats, Fielding Bible Award standouts, previewing the Fall Classic, and a chaotic college football Top 25 shakeup.',
      topics: [
        "Aaron Boone's postseason track record",
        'Fielding Bible Awards breakdown',
        'World Series preview & picks',
        'NCAAF Top 25 shakeup'
      ],
      url: 'https://rss.com/podcasts/the-david-nic-show/3258447/'
    },
    {
      id: 'oct11',
      code: 'Oct 11',
      date: 'Oct 11, 2026',
      duration: '—',
      title: 'Cardinals news, a Rogers Hornsby & Babe Ruth story, ALDS Recap & NLCS Preview',
      category: 'history',
      categoryLabel: 'Time Machine',
      tags: ['Rogers Hornsby', 'Babe Ruth', 'LCS'],
      summary: 'How a century-old moment between Rogers Hornsby and Babe Ruth clinched the Cardinals first of 11 World Series titles, plus ALDS Game 5 & Championship Series previews.',
      topics: [
        'Rogers Hornsby & Babe Ruth: 100-year Cardinals WS anniversary story',
        'ALDS Game 5 recap (White Sox vs. Guardians)',
        'NLCS & ALCS previews + Ghost flavor of the day'
      ],
      url: SHOW_URLS.tunein
    },
    {
      id: 's1e1',
      code: 'S1 · E1',
      date: 'Sep 29, 2026',
      duration: '—',
      title: 'Episode 1: Wild Card Series, Cardinals struggles and... the Mariners Manager fires himself?',
      category: 'cardinals',
      categoryLabel: 'Cardinals & MLB',
      tags: ['Series Premiere', 'Wild Card', 'Cardinals'],
      summary: 'Where it all began! Nic and David crack open a Ghost Energy drink, dissect the 2026 Cardinals struggles, preview the Wild Card Series, and react to Mariners chaos.',
      topics: [
        'MLB Wild Card Series preview',
        'Honest look at the 2026 Cardinals struggles',
        'Wait — the Mariners manager fired himself?'
      ],
      url: SHOW_URLS.tunein
    }
  ];

  // Official Ghost Energy Power Rankings (synced from show graphics)
  const OFFICIAL_RANKINGS = {
    nic: {
      subtitle: "Official Power Rankings · Nic's Top 10",
      footnote: "Synced from Nic's Top 10 graphic above. Switch to David's Top 10 or Listener Fan Poll to compare and vote!",
      dropout: null,
      items: [
        { rank: 1, name: "Welch's Grape Cran", note: 'Holding down the top spot', move: 'same', moveLabel: '— No Change' },
        { rank: 2, name: 'Strawbango', note: 'Locked in at runner-up', move: 'same', moveLabel: '— No Change' },
        { rank: 3, name: "Welch's Grape", note: 'Big surge into the Top 3', move: 'up', moveLabel: '▲ Up 3' },
        { rank: 4, name: 'Cherry Limeade', note: 'Steady contender', move: 'same', moveLabel: '— No Change' },
        { rank: 5, name: 'Tropical Mango', note: 'Still alive in Top 5 for Nic', move: 'down', moveLabel: '▼ Down 2' },
        { rank: 6, name: '7UP', note: 'Slipped one spot this week', move: 'down', moveLabel: '▼ Down 1' },
        { rank: 7, name: 'Strawberry Watermelon (8.4 oz Mini Can)', note: 'Mini can on the rise', move: 'up', moveLabel: '▲ Up 1' },
        { rank: 8, name: 'Sour Pink Lemonade', note: 'Climbing two spots', move: 'up', moveLabel: '▲ Up 2' },
        { rank: 9, name: 'Blue Raspberry', note: 'Takes a two-spot dip', move: 'down', moveLabel: '▼ Down 2' },
        { rank: 10, name: 'Electric Limeade', note: 'Back inside the Top 10', move: 'reentry', moveLabel: '★ Re-Entry' }
      ]
    },
    david: {
      subtitle: "Official Power Rankings · David's Top 10",
      footnote: "Synced from David's Top 10 graphic above. Switch to Nic's Top 10 or Listener Fan Poll to compare and vote!",
      dropout: 'Tropical Mango',
      items: [
        { rank: 1, name: "Welch's Grape Cran", note: 'Unanimous #1 across both hosts', move: 'same', moveLabel: '— No Change' },
        { rank: 2, name: 'Strawbango', note: 'Unanimous #2 across both hosts', move: 'same', moveLabel: '— No Change' },
        { rank: 3, name: 'Sour Pink Lemonade', note: 'Cracked the podium for David', move: 'up', moveLabel: '▲ +1' },
        { rank: 4, name: "Welch's Grape", note: 'Strong upward jump', move: 'up', moveLabel: '▲ +2' },
        { rank: 5, name: 'Electric Limeade', note: 'Drops two spots to #5', move: 'down', moveLabel: '▼ -2' },
        { rank: 6, name: 'Cherry Limeade', note: 'Just outside the Top 5', move: 'down', moveLabel: '▼ -1' },
        { rank: 7, name: 'Peaches', note: 'Holding steady at #7', move: 'same', moveLabel: '— No Change' },
        { rank: 8, name: '7UP', note: 'Consistent mid-pack pick', move: 'same', moveLabel: '— No Change' },
        { rank: 9, name: 'Raspberry Cream', note: 'Brand-new debut in the Top 10', move: 'new', moveLabel: 'NEW' },
        { rank: 10, name: 'Strawberry Watermelon (8.4 oz Can)', note: 'Clinging to the #10 spot', move: 'down', moveLabel: '▼ -1' }
      ]
    }
  };

  // Interactive Ghost Energy Fan Poll (seeded with show flavors)
  const STORAGE_KEY = 'trbaag_ghost_board_v2';
  const DEFAULT_FLAVORS = [
    { id: 'welchs-grape-cran', name: "Welch's Grape Cran", note: 'Unanimous #1 on both Nic & David boards', votes: 24 },
    { id: 'strawbango', name: 'Strawbango', note: 'Unanimous #2 across the booth', votes: 20 },
    { id: 'welchs-grape', name: "Welch's Grape", note: 'Consensus Top 4 heavy hitter', votes: 17 },
    { id: 'sour-pink-lemonade', name: 'Sour Pink Lemonade', note: '#3 for David · #8 for Nic', votes: 15 },
    { id: 'cherry-limeade', name: 'Cherry Limeade', note: '#4 for Nic · #6 for David', votes: 14 },
    { id: 'electric-limeade', name: 'Electric Limeade', note: '#5 for David · Re-entry at #10 for Nic', votes: 12 },
    { id: '7up', name: '7UP', note: '#6 for Nic · #8 for David', votes: 10 },
    { id: 'peaches', name: 'Peaches', note: '#7 on David\'s official board', votes: 9 },
    { id: 'raspberry-cream', name: 'Raspberry Cream', note: 'New entry at #9 on David\'s board', votes: 8 },
    { id: 'tropical-mango', name: 'Tropical Mango', note: '#5 for Nic · Dropped out for David', votes: 7 },
    { id: 'blue-raspberry', name: 'Blue Raspberry', note: '#9 on Nic\'s board', votes: 6 },
    { id: 'strawberry-watermelon-mini', name: 'Strawberry Watermelon (8.4 oz Mini Can)', note: '#7 for Nic · #10 for David', votes: 5 },
    { id: 'palm-tree-bark', name: "Palm Tree Bark (David's Can)", note: 'Infamous Dec 23 episode mystery reference', votes: -6 }
  ];

  // State
  let activeFilter = 'all';
  let searchQuery = '';
  let showAllEpisodes = false;
  let activeBoard = 'nic';
  let votedMap = {};
  let flavors = loadFlavors();

  // DOM Elements
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const episodesGrid = document.getElementById('episodes-grid');
  const searchInput = document.getElementById('episode-search');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const toggleMoreBtn = document.getElementById('toggle-more-episodes');
  const heroLatestBtn = document.getElementById('hero-latest-btn');

  const boardTabs = document.querySelectorAll('.board-tab');
  const boardSubtitle = document.getElementById('board-subtitle');
  const boardDropout = document.getElementById('board-dropout');
  const boardFootnote = document.getElementById('board-footnote');
  const rankingList = document.getElementById('ranking-list');
  const addFlavorForm = document.getElementById('add-flavor-form');
  const newFlavorInput = document.getElementById('new-flavor-input');
  const resetRankingsBtn = document.getElementById('reset-rankings-btn');

  const mailbagForm = document.getElementById('mailbag-form');
  const mbCopyBtn = document.getElementById('mb-copy-btn');

  const modal = document.getElementById('episode-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalMeta = document.getElementById('modal-meta');
  const modalTitle = document.getElementById('modal-title');
  const modalNotes = document.getElementById('modal-notes');
  const modalTopicsList = document.getElementById('modal-topics-list');
  const modalRssLink = document.getElementById('modal-rss-link');

  const lightbox = document.getElementById('image-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
  const posterBtns = document.querySelectorAll('[data-lightbox-src]');

  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  // Helpers
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2800);
  }

  // Sticky Header Scroll State
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  // Mobile Menu
  menuToggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Episodes Filtering & Rendering
  function getFilteredEpisodes() {
    const q = searchQuery.trim().toLowerCase();
    return EPISODES.filter(ep => {
      const matchesCat = activeFilter === 'all' || ep.category === activeFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = `${ep.code} ${ep.title} ${ep.summary} ${ep.categoryLabel} ${ep.tags.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderEpisodes() {
    const filtered = getFilteredEpisodes();
    const isFiltering = activeFilter !== 'all' || searchQuery.trim().length > 0;
    const limit = showAllEpisodes || isFiltering ? filtered.length : 7;
    const visible = filtered.slice(0, limit);

    if (filtered.length === 0) {
      episodesGrid.innerHTML = `
        <div class="empty-state">
          <p>No episodes matched "<strong>${escapeHtml(searchQuery)}</strong>". Try clearing the filter or searching for Cardinals, Ghost, or CFB.</p>
        </div>
      `;
      toggleMoreBtn.style.display = 'none';
      return;
    }

    episodesGrid.innerHTML = visible.map((ep, idx) => {
      const isFeatured = idx === 0 && !isFiltering;
      const durationBadge = ep.duration !== '—' ? `<span>· ${escapeHtml(ep.duration)}</span>` : '';
      return `
        <button type="button" class="ep-card ${isFeatured ? 'ep-card--featured' : ''}" data-ep-id="${escapeHtml(ep.id)}">
          <div>
            <div class="ep-meta">
              <span class="ep-code">${escapeHtml(ep.code)}</span>
              <span>· ${escapeHtml(ep.date)}</span>
              ${durationBadge}
              <span class="ep-cat">· ${escapeHtml(ep.categoryLabel)}</span>
            </div>
            <h3 class="ep-title">${escapeHtml(ep.title)}</h3>
            <p class="ep-desc">${escapeHtml(ep.summary)}</p>
          </div>
          <div class="ep-footer">
            <div class="ep-tags">
              ${ep.tags.map(t => `<span class="ep-tag">${escapeHtml(t)}</span>`).join('')}
            </div>
            <span class="ep-action">
              Episode Notes
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </span>
          </div>
        </button>
      `;
    }).join('');

    if (filtered.length > 7 && !isFiltering) {
      toggleMoreBtn.style.display = 'inline-flex';
      toggleMoreBtn.textContent = showAllEpisodes ? 'Show Fewer Episodes' : `Show All ${filtered.length} Listed Episodes`;
    } else {
      toggleMoreBtn.style.display = 'none';
    }

    episodesGrid.querySelectorAll('.ep-card').forEach(card => {
      card.addEventListener('click', () => {
        const ep = EPISODES.find(item => item.id === card.dataset.epId);
        if (ep) openModal(ep);
      });
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      filterBtns.forEach(b => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });
      renderEpisodes();
    });
  });

  searchInput.addEventListener('input', e => {
    searchQuery = e.target.value;
    renderEpisodes();
  });

  toggleMoreBtn.addEventListener('click', () => {
    showAllEpisodes = !showAllEpisodes;
    renderEpisodes();
  });

  heroLatestBtn.addEventListener('click', () => openModal(EPISODES[0]));

  // Episode Modal
  let lastFocusedEl = null;

  function openModal(ep) {
    lastFocusedEl = document.activeElement;
    const durationPart = ep.duration !== '—' ? `<span>· ${escapeHtml(ep.duration)}</span>` : '';
    modalMeta.innerHTML = `
      <span class="ep-code">${escapeHtml(ep.code)}</span>
      <span>· ${escapeHtml(ep.date)}</span>
      ${durationPart}
      <span class="ep-cat">· ${escapeHtml(ep.categoryLabel)}</span>
    `;
    modalTitle.textContent = ep.title;
    modalNotes.textContent = ep.summary;
    modalTopicsList.innerHTML = ep.topics.map(t => `<li>${escapeHtml(t)}</li>`).join('');
    modalRssLink.href = ep.url || SHOW_URLS.rss;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  // Image Lightbox
  let lastLightboxFocus = null;

  function openLightbox(src, alt) {
    lastLightboxFocus = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastLightboxFocus) lastLightboxFocus.focus();
  }

  posterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      openLightbox(btn.dataset.lightboxSrc, btn.dataset.lightboxAlt || 'Expanded ranking graphic');
    });
  });

  lightboxCloseBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  modalCloseBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (lightbox.classList.contains('open')) closeLightbox();
      else if (modal.classList.contains('open')) closeModal();
    }
  });

  // Ghost Energy Power Rankings Board
  function loadFlavors() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.flavors)) {
          votedMap = parsed.votedMap || {};
          return parsed.flavors;
        }
      }
    } catch {
      // ignore storage errors
    }
    votedMap = {};
    return DEFAULT_FLAVORS.map(f => ({ ...f }));
  }

  function saveFlavors() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ flavors, votedMap }));
    } catch {
      // ignore storage errors
    }
  }

  function getTier(votes, idx) {
    if (votes <= 0) return { label: 'F-Tier', cls: 'flavor-tier--f' };
    if (idx === 0 || votes >= 15) return { label: 'S-Tier', cls: 'flavor-tier--s' };
    if (votes >= 10) return { label: 'A-Tier', cls: 'flavor-tier--a' };
    return { label: 'B-Tier', cls: '' };
  }

  function setActiveBoard(boardKey) {
    activeBoard = boardKey;
    boardTabs.forEach(tab => {
      const isActive = tab.dataset.board === boardKey;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });
    renderRankings();
  }

  function renderRankings() {
    if (activeBoard === 'nic' || activeBoard === 'david') {
      const board = OFFICIAL_RANKINGS[activeBoard];
      boardSubtitle.textContent = board.subtitle;
      boardFootnote.textContent = board.footnote;
      resetRankingsBtn.hidden = true;

      if (board.dropout) {
        boardDropout.hidden = false;
        boardDropout.innerHTML = `<span>Dropped Out:</span><strong>${escapeHtml(board.dropout)}</strong>`;
      } else {
        boardDropout.hidden = true;
      }

      rankingList.innerHTML = board.items.map(item => `
        <li class="ranking-item ranking-item--official">
          <span class="rank-num">${item.rank}</span>
          <div class="flavor-info">
            <div class="flavor-name-row">
              <span class="flavor-name">${escapeHtml(item.name)}</span>
            </div>
            <p class="flavor-note">${escapeHtml(item.note)}</p>
          </div>
          <span class="move-badge move-badge--${item.move}">${escapeHtml(item.moveLabel)}</span>
        </li>
      `).join('');
      return;
    }

    // Interactive Listener Fan Poll
    boardSubtitle.textContent = 'Listener Fan Poll · Votes saved locally';
    boardFootnote.textContent = 'Seeded with Nic & David\'s Top 10 flavors plus listener favorites. Cast your votes or add a new can!';
    resetRankingsBtn.hidden = false;
    boardDropout.hidden = true;

    const sorted = [...flavors].sort((a, b) => b.votes - a.votes || a.name.localeCompare(b.name));
    const maxScore = Math.max(1, ...sorted.map(f => Math.max(0, f.votes)));

    rankingList.innerHTML = sorted.map((flavor, idx) => {
      const tier = getTier(flavor.votes, idx);
      const pct = flavor.votes > 0 ? Math.max(10, Math.round((flavor.votes / maxScore) * 100)) : 4;
      const myVote = votedMap[flavor.id] || 0;
      const scoreLabel = flavor.votes > 0 ? `+${flavor.votes}` : String(flavor.votes);

      return `
        <li class="ranking-item">
          <span class="rank-num">${idx + 1}</span>
          <div class="flavor-info">
            <div class="flavor-name-row">
              <span class="flavor-name">${escapeHtml(flavor.name)}</span>
              <span class="flavor-tier ${tier.cls}">${tier.label}</span>
            </div>
            <p class="flavor-note">${escapeHtml(flavor.note)}</p>
            <div class="flavor-meter" aria-hidden="true">
              <div class="flavor-meter-fill" style="width: ${pct}%"></div>
            </div>
          </div>
          <div class="vote-controls">
            <button type="button" class="vote-btn vote-btn--up ${myVote === 1 ? 'voted' : ''}" data-action="up" data-id="${escapeHtml(flavor.id)}" aria-label="Upvote ${escapeHtml(flavor.name)}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 15l-6-6-6 6"/></svg>
            </button>
            <span class="vote-score" aria-live="polite">${scoreLabel}</span>
            <button type="button" class="vote-btn vote-btn--down ${myVote === -1 ? 'voted' : ''}" data-action="down" data-id="${escapeHtml(flavor.id)}" aria-label="Downvote ${escapeHtml(flavor.name)}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
            </button>
          </div>
        </li>
      `;
    }).join('');

    rankingList.querySelectorAll('.vote-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const delta = btn.dataset.action === 'up' ? 1 : -1;
        const target = flavors.find(f => f.id === id);
        if (!target) return;

        const prev = votedMap[id] || 0;
        if (prev === delta) {
          target.votes -= delta;
          delete votedMap[id];
        } else {
          target.votes += (delta - prev);
          votedMap[id] = delta;
        }
        saveFlavors();
        renderRankings();
      });
    });
  }

  boardTabs.forEach(tab => {
    tab.addEventListener('click', () => setActiveBoard(tab.dataset.board));
  });

  addFlavorForm.addEventListener('submit', e => {
    e.preventDefault();
    const raw = newFlavorInput.value.trim();
    if (!raw) return;
    const id = raw.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `can-${Date.now()}`;
    if (flavors.some(f => f.id === id || f.name.toLowerCase() === raw.toLowerCase())) {
      setActiveBoard('fan');
      showToast('That flavor is already in the Fan Poll — go upvote it!');
      return;
    }
    flavors.push({ id, name: raw, note: 'Listener nomination — needs an official taste test', votes: 1 });
    votedMap[id] = 1;
    newFlavorInput.value = '';
    saveFlavors();
    setActiveBoard('fan');
    showToast(`Added "${raw}" to the Fan Poll!`);
  });

  resetRankingsBtn.addEventListener('click', () => {
    flavors = DEFAULT_FLAVORS.map(f => ({ ...f }));
    votedMap = {};
    saveFlavors();
    renderRankings();
    showToast('Fan Poll reset to starter rankings.');
  });

  // Mailbag Composer
  function buildMailbagPayload() {
    const name = document.getElementById('mb-name').value.trim() || 'A Listener';
    const topic = document.getElementById('mb-topic').value;
    const message = document.getElementById('mb-message').value.trim();
    const subject = `[Mailbag] ${topic} — from ${name}`;
    const body = `${message}\n\n— ${name}\n(Sent via the Two Redbirds and a Ghost website)`;
    return { subject, body };
  }

  mailbagForm.addEventListener('submit', e => {
    e.preventDefault();
    const { subject, body } = buildMailbagPayload();
    const mailto = `mailto:${SHOW_URLS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    showToast('Opening your email draft to tworedbirdsandaghost@gmail.com');
  });

  mbCopyBtn.addEventListener('click', async () => {
    const message = document.getElementById('mb-message').value.trim();
    if (!message) {
      showToast('Type a message first before copying.');
      return;
    }
    const { subject, body } = buildMailbagPayload();
    const fullText = `To: ${SHOW_URLS.email}\nSubject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(fullText);
      showToast('Mailbag message copied to clipboard!');
    } catch {
      showToast('Could not auto-copy — please select and copy the text.');
    }
  });

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  // Init
  renderEpisodes();
  renderRankings();
})();
