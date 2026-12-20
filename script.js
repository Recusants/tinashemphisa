/* ==========================================================================
   Tinashe Mphisa — Product Design Portfolio Interactions
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     Editorial Case Study Registry
     ------------------------------------------------------------------------ */
  const CASE_STUDIES = {
    'clarity-commerce': {
      category: 'Story 01 · Motor Spares & Retail',
      status: 'Running in Real Shops',
      statusClass: 'status-live',
      title: 'Clarity Retail (Motor Spares)',
      role: 'Founder & Builder',
      year: '2024 to 2026',
      domain: 'Motor Spares & Retail',
      challenge:
        'Motor spares counters juggle thousands of car parts across makes and models while customers wait in line. Older till systems look like 1998, take forever to search, and freeze the second the WiFi drops.',
      highlights: [
        'Search parts by car make, model, and compatibility in seconds so customers get the exact part without anyone flipping through binders.',
        'Made USD and ZiG split payments effortless. Just enter what the customer hands over and the till handles the rest.',
        'Works 100% offline inside the shop so sales never stop when the internet takes a nap, then quietly backs everything up to the cloud.',
        'Tracks suppliers, manufacturers, stock levels, and customer accounts in one clean screen.'
      ],
      impact:
        'New counter staff pick it up in minutes, parts lookup is instant, and shop owners stop losing sales every time the internet blinks.',
      tags: ['Car Part Lookup', 'USD & ZiG Split', 'Works Offline', 'Supplier Tracking'],
      links: [
        { label: 'See it on avail.co.zw ↗', href: 'https://avail.co.zw', primary: true },
        { label: 'Ask for a Demo on WhatsApp', href: "https://wa.me/263784851863?text=Hi%20Tinashe,%20I'd%20love%20to%20see%20Clarity%20Retail%20Motor%20Spares%20in%20action.", primary: false }
      ]
    },
    'zimra-fiscal': {
      category: 'Story 02 · Wholesale Motor Spares',
      status: 'Running in Production',
      statusClass: 'status-live',
      title: 'Clarity Wholesale (Motor Spares)',
      role: 'Lead Builder',
      year: '2024 to 2026',
      domain: 'Auto Parts Distribution',
      challenge:
        'Running a wholesale motor spares depot across disconnected spreadsheets means losing track of bulk parts stock, mixing up trade prices for garages, and guessing at real daily profit.',
      highlights: [
        'Tracks bulk automotive inventory, vehicle compatibility, supplier shipments, and reseller accounts in one calm workspace.',
        'Handles trade price tiers for mechanics, garages, and retail shops automatically at checkout.',
        'Generates clean daily sales and stock reports in a single click so closing the depot takes seconds instead of an hour.'
      ],
      impact:
        'Gave wholesale motor spares owners clear, real time visibility into warehouse stock and cash flow without the spreadsheet chaos.',
      tags: ['Bulk Parts Stock', 'Trade Pricing', 'Supplier Accounts', 'Daily Reports'],
      links: [
        { label: 'Chat on WhatsApp ↗', href: "https://wa.me/263784851863?text=Hi%20Tinashe,%20I'd%20like%20to%20chat%20about%20Clarity%20Wholesale%20Motor%20Spares.", primary: true },
        { label: 'Visit avail.co.zw', href: 'https://avail.co.zw', primary: false }
      ]
    },
    'clarity-clinics': {
      category: 'Story 03 · Clinics & Pharmacies',
      status: 'Demo Ready',
      statusClass: 'status-demo',
      title: 'Clarity Clinics & Pharmacies',
      role: 'Product Builder',
      year: '2023 to 2025',
      domain: 'Healthcare',
      challenge:
        'Doctors and pharmacists are busy saving people. They shouldn’t have to fight clunky software just to check a patient file or spot medicine that’s about to expire.',
      highlights: [
        'Put patient history, vitals, appointments, and prescriptions on one calm, easy-to-read screen.',
        'Added automatic stock expiry warnings and barcode checks for pharmacies so nothing slips through the cracks.',
        'Built a super-light version for smaller community clinics that runs happily even on older computers.'
      ],
      impact:
        'Less time staring at forms, fewer dispensing mistakes, and faster patient visits for both full clinics and neighborhood pharmacies.',
      tags: ['Patient Files', 'Expiry Alerts', 'Barcode Dispensing', 'Runs on Any PC'],
      links: [
        { label: 'Book a Quick Demo (WhatsApp) ↗', href: "https://wa.me/263784851863?text=Hi%20Tinashe,%20I'd%20like%20a%20demo%20of%20Clarity%20Clinics%20%26%20Pharmacies.", primary: true }
      ]
    },
    serviceboard: {
      category: 'Story 04 · Websites',
      status: 'Live Online',
      statusClass: 'status-live',
      title: 'ServiceBoard & Local Websites',
      role: 'Builder',
      year: '2023 to 2025',
      domain: 'Everyday Web',
      challenge:
        'Finding a reliable plumber, electrician, or local service shouldn’t require asking six cousins on WhatsApp and hoping for the best.',
      highlights: [
        'Built a clean local directory where people can find nearby service providers, read real reviews, and reach out in one tap.',
        'Kept it super lightweight so it loads fast even on patchy mobile data.'
      ],
      impact:
        'Helps local businesses get discovered online without needing to spend a fortune on complicated websites.',
      tags: ['Local Search', 'Fast on Mobile', 'Business Profiles', 'Direct Inquiries'],
      links: [
        { label: 'Visit ServiceBoard Live ↗', href: 'https://serviceboard.free.nf/?i=1', primary: true },
        { label: 'Visit avail.co.zw', href: 'https://avail.co.zw', primary: false }
      ]
    },
    'farm-flex': {
      category: 'Project · Farm Management',
      status: 'Built for Real Farms',
      statusClass: 'status-live',
      title: 'Farm Flex',
      role: 'Builder',
      year: '2025',
      domain: 'Agriculture',
      challenge:
        'Running a farm means juggling inputs, workers, equipment, and yields across seasons, and paper notebooks have a habit of getting rained on or lost.',
      highlights: [
        'Tracks farm inputs, daily field activities, expenses, and harvest outputs in one clear dashboard.',
        'Built to be simple enough for quick daily updates so farm owners always know where their money is going.'
      ],
      impact:
        'Replaces messy farm paperwork with clear seasonal records and better visibility into costs and yields.',
      tags: ['Farm Records', 'Input Tracking', 'Harvest Reports'],
      links: [
        { label: 'Ask About Farm Flex (WhatsApp) ↗', href: "https://wa.me/263784851863?text=Hi%20Tinashe,%20I'd%20like%20to%20see%20Farm%20Flex.", primary: true }
      ]
    },
    'fresh-stoc': {
      category: 'Project · Fresh Produce & Stock',
      status: 'Live Online',
      statusClass: 'status-live',
      title: 'FreshStock',
      role: 'Builder',
      year: '2025',
      domain: 'Fresh Retail & Supply',
      challenge:
        'With fresh produce and fast moving stock, every day counts. Losing track of what arrived first leads to avoidable spoilage and shrinking margins.',
      highlights: [
        'Tracks incoming batches, fast counter sales, and stock turnover clearly so older stock moves first.',
        'Gives shop owners quick daily summaries of what sold fast and what needs reordering.'
      ],
      impact:
        'Helps fresh produce shops cut waste, speed up sales, and keep shelves stocked with zero guesswork.',
      tags: ['Fresh Stock', 'Batch Tracking', 'Fast Sales'],
      links: [
        { label: 'Visit freshstock.co.zw ↗', href: 'https://freshstock.co.zw', primary: true },
        { label: 'Ask About FreshStock (WhatsApp)', href: "https://wa.me/263784851863?text=Hi%20Tinashe,%20I'd%20like%20to%20chat%20about%20FreshStock.", primary: false }
      ]
    },
    'gadget-store': {
      category: 'Project · Electronics Retail',
      status: 'Demo Ready',
      statusClass: 'status-demo',
      title: 'Gadget Store System',
      role: 'Builder',
      year: '2025',
      domain: 'Phones & Electronics',
      challenge:
        'Phone and gadget shops deal with high value items where every single device has its own serial number, IMEI, and warranty period.',
      highlights: [
        'Tracks individual devices by serial number and IMEI from stock intake all the way to customer receipt.',
        'Handles warranties, accessories, and quick counter checkouts so nothing gets mixed up.'
      ],
      impact:
        'Protects high value stock, speeds up warranty checks, and keeps electronics counters running smoothly.',
      tags: ['IMEI & Serial Tracking', 'Warranty Records', 'Retail POS'],
      links: [
        { label: 'Ask About Gadget Store (WhatsApp) ↗', href: "https://wa.me/263784851863?text=Hi%20Tinashe,%20I'd%20like%20to%20see%20the%20Gadget%20Store%20System.", primary: true }
      ]
    },
    'prime-ledger': {
      category: 'Project · Bookkeeping & Finance',
      status: 'Live Online',
      statusClass: 'status-live',
      title: 'Prime Ledger',
      role: 'Builder',
      year: '2025',
      domain: 'Business Finance',
      challenge:
        'Small businesses often end up buried in disconnected spreadsheets just to figure out who owes them money and whether they actually made a profit this month.',
      highlights: [
        'Tracks income, expenses, customer invoices, and account balances in one clean, readable ledger.',
        'Produces clear financial summaries without forcing business owners to learn complicated accounting software.'
      ],
      impact:
        'Gives owners instant clarity on cash flow and balances so financial decisions are based on real numbers.',
      tags: ['Bookkeeping', 'Cash Flow', 'Financial Reports'],
      links: [
        { label: 'Visit primeledger.co.zw ↗', href: 'https://primeledger.co.zw', primary: true },
        { label: 'Ask About Prime Ledger (WhatsApp)', href: "https://wa.me/263784851863?text=Hi%20Tinashe,%20I'd%20like%20to%20chat%20about%20Prime%20Ledger.", primary: false }
      ]
    },
    'rodz-tutoring': {
      category: 'Project · Education Website',
      status: 'Live Online',
      statusClass: 'status-live',
      title: 'Rodz Tutoring',
      role: 'Builder',
      year: '2025',
      domain: 'Education & Tutoring',
      challenge:
        'Parents and students looking for quality tutoring want a clear, trustworthy place to see subjects offered, schedules, and how to get started without endless back and forth.',
      highlights: [
        'Clean, welcoming website showcasing tutoring programs, subjects, and simple inquiry and booking flows.',
        'Built mobile first so busy parents can browse and reach out easily from their phone.'
      ],
      impact:
        'Gives Rodz Tutoring a polished online home that turns curious visitors into enrolled students.',
      tags: ['Education Website', 'Lesson Inquiries', 'Mobile Friendly'],
      links: [
        { label: 'Visit rodztutoring.co.za ↗', href: 'https://rodztutoring.co.za', primary: true },
        { label: 'Chat on WhatsApp', href: "https://wa.me/263784851863?text=Hi%20Tinashe,%20I'd%20like%20to%20chat%20about%20Rodz%20Tutoring.", primary: false }
      ]
    },
    'motor-spares': {
      category: 'Archive · Car Parts Shops',
      status: 'Demo Ready',
      statusClass: 'status-demo',
      title: 'Clarity Motor Spares',
      role: 'Builder',
      year: '2024',
      domain: 'Auto Parts',
      challenge:
        'Car parts shops juggle thousands of tiny parts across hundreds of car models, making customers wait 10 minutes while someone flips through a binder.',
      highlights: [
        'Search by car make and model to instantly see which parts fit and how many are on the shelf.',
        'Keeps supplier accounts, customer invoices, and fast counter sales all in one place.'
      ],
      impact:
        'Customers get the right part in seconds instead of waiting around the counter.',
      tags: ['Car Model Search', 'Stock Control', 'Supplier Tracking'],
      links: [
        { label: 'Ask for a Demo on WhatsApp ↗', href: "https://wa.me/263784851863?text=Hi%20Tinashe,%20I'd%20like%20a%20demo%20of%20Clarity%20Motor%20Spares.", primary: true }
      ]
    },
    middig: {
      category: 'Archive · Patient Care',
      status: 'Private Project',
      statusClass: 'status-private',
      title: 'MidDig Diabetes Tracker',
      role: 'Builder',
      year: '2023',
      domain: 'Health',
      challenge:
        'Tracking daily blood sugar readings in notebooks makes it tough for patients and doctors to spot patterns before they become emergencies.',
      highlights: [
        'Turns daily glucose logs into clear, easy-to-read trends and personalized care plans.',
        'Gives patients a simple place to log readings and doctors a clear overview during check-ups.'
      ],
      impact:
        'Makes chronic diabetes care calmer, clearer, and easier to follow for both patients and clinics.',
      tags: ['Blood Sugar Trends', 'Care Plans', 'Patient Portal'],
      links: [
        { label: 'Ask Me About It (WhatsApp) ↗', href: "https://wa.me/263784851863?text=Hi%20Tinashe,%20tell%20me%20more%20about%20MidDig.", primary: true }
      ]
    },
    'livestock-api': {
      category: 'Archive · Farming & Vets',
      status: 'Private Project',
      statusClass: 'status-private',
      title: 'Livestock Health Helper',
      role: 'Builder',
      year: '2022 to 2023',
      domain: 'Agriculture',
      challenge:
        'When livestock get sick in rural areas, getting quick, reliable advice and finding the nearest vet can save an entire herd.',
      highlights: [
        'Built a simple symptom checker with clear treatment guides and regional outbreak alerts.',
        'Connects farmers straight to local veterinary contacts when hands-on help is needed.'
      ],
      impact:
        'Put practical veterinary knowledge right into the hands of farmers and extension officers.',
      tags: ['Symptom Checker', 'Outbreak Alerts', 'Vet Directory'],
      links: [
        { label: 'Ask Me About It (WhatsApp) ↗', href: "https://wa.me/263784851863?text=Hi%20Tinashe,%20tell%20me%20more%20about%20the%20Livestock%20Health%20Helper.", primary: true }
      ]
    },
    'social-league': {
      category: 'Archive · Local Sports',
      status: 'Live Online',
      statusClass: 'status-live',
      title: 'LocalSports',
      role: 'Builder',
      year: '2023 to Present',
      domain: 'Sports & Community',
      challenge:
        'Tracking weekend matches and league tables in spreadsheets always ended in friendly (and not so friendly) arguments about who was actually top of the log.',
      highlights: [
        'Automatically updates fixtures, live scores, goal difference, and league tables the moment a match ends.',
        'Super easy to check from any phone right at the pitch.'
      ],
      impact:
        'Gave local teams, players, and fans one official, always up to date scoreboard at localsports.co.zw.',
      tags: ['Live Scores', 'Auto Standings', 'Phone Friendly'],
      links: [
        { label: 'Visit localsports.co.zw ↗', href: 'https://localsports.co.zw', primary: true }
      ]
    },
    'open-source': {
      category: 'Archive · Schools & Side Builds',
      status: 'Public on GitHub',
      statusClass: 'status-live',
      title: 'College Tool Tracker & Side Builds',
      role: 'Builder',
      year: '2020 to Present',
      domain: 'Education & Tools',
      challenge:
        'Paper sign out sheets in college workshops meant staff spent hours every week hunting down missing spanners and measuring tools.',
      highlights: [
        'Replaced paper ledgers with quick barcode check in and check out plus automatic late return reminders.',
        'Also share fun weekend utilities and code experiments publicly on GitHub.'
      ],
      impact:
        'Saved college staff 20+ hours every single week and dramatically lowered the mystery rate of vanishing tools.',
      tags: ['Barcode Check Out', '20+ Hrs Saved/Wk', 'Weekend Builds'],
      links: [
        { label: 'Browse My GitHub ↗', href: 'https://github.com/Recusants', primary: true }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     Theme Toggle (Light Monograph Default)
     ------------------------------------------------------------------------ */
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIconSun = document.getElementById('themeIconSun');
  const themeIconMoon = document.getElementById('themeIconMoon');
  const themeLabel = document.getElementById('themeLabel');

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('tm-portfolio-theme', theme);
    if (theme === 'dark') {
      if (themeIconSun) themeIconSun.style.display = 'block';
      if (themeIconMoon) themeIconMoon.style.display = 'none';
      if (themeLabel) themeLabel.textContent = 'Light';
    } else {
      if (themeIconSun) themeIconSun.style.display = 'none';
      if (themeIconMoon) themeIconMoon.style.display = 'block';
      if (themeLabel) themeLabel.textContent = 'Dark';
    }
  }

  const savedTheme = localStorage.getItem('tm-portfolio-theme');
  applyTheme(savedTheme === 'light' ? 'light' : 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  /* ------------------------------------------------------------------------
     Reading Progress Hairline & Sticky Header Elevation
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById('progressBar');
  const siteHeader = document.querySelector('.site-header');

  function updateProgress() {
    const scrollTop = window.scrollY;
    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', scrollTop > 12);
    }
    if (!progressBar) return;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    progressBar.style.width = `${pct}%`;
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ------------------------------------------------------------------------
     Live Zimbabwe Time (Africa/Harare)
     ------------------------------------------------------------------------ */
  const zwTimeEl = document.getElementById('zwTime');
  function updateZimbabweTime() {
    if (!zwTimeEl) return;
    try {
      const formatted = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Africa/Harare',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(new Date());
      zwTimeEl.textContent = `Harare ${formatted} CAT`;
    } catch {
      zwTimeEl.textContent = 'Harare CAT';
    }
  }
  updateZimbabweTime();
  setInterval(updateZimbabweTime, 60000);

  /* ------------------------------------------------------------------------
     Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const menuIconOpen = document.getElementById('menuIconOpen');
  const menuIconClose = document.getElementById('menuIconClose');

  function setMobileMenu(isOpen) {
    if (!mobileNav || !menuToggle) return;
    mobileNav.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    if (menuIconOpen) menuIconOpen.style.display = isOpen ? 'none' : 'block';
    if (menuIconClose) menuIconClose.style.display = isOpen ? 'block' : 'none';
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      setMobileMenu(!mobileNav.classList.contains('open'));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });
  }

  /* ------------------------------------------------------------------------
     Category Filtering
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const caseCards = document.querySelectorAll('.case-card');
  const projectRows = document.querySelectorAll('.project-row');
  const projectCountEl = document.getElementById('projectCount');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.filter;

      filterBtns.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });

      caseCards.forEach((card, idx) => {
        const match = category === 'all' || card.dataset.category === category;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.remove('filter-enter');
          void card.offsetWidth;
          card.style.animationDelay = `${idx * 55}ms`;
          card.classList.add('filter-enter');
        }
      });

      let visibleRows = 0;
      projectRows.forEach((row) => {
        const match = category === 'all' || row.dataset.category === category;
        row.classList.toggle('is-hidden', !match);
        if (match) visibleRows += 1;
      });

      if (projectCountEl) {
        projectCountEl.textContent = `${visibleRows} ${visibleRows === 1 ? 'project' : 'projects'}`;
      }
    });
  });

  /* ------------------------------------------------------------------------
     Editorial Case Study Slide-Over Reader
     ------------------------------------------------------------------------ */
  const drawer = document.getElementById('projectDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const drawerClose = document.getElementById('drawerClose');
  const drawerCategory = document.getElementById('drawerCategory');
  const drawerStatus = document.getElementById('drawerStatus');
  const drawerTitle = document.getElementById('drawerTitle');
  const drawerRole = document.getElementById('drawerRole');
  const drawerYear = document.getElementById('drawerYear');
  const drawerDomain = document.getElementById('drawerDomain');
  const drawerChallenge = document.getElementById('drawerChallenge');
  const drawerHighlights = document.getElementById('drawerHighlights');
  const drawerImpact = document.getElementById('drawerImpact');
  const drawerTags = document.getElementById('drawerTags');
  const drawerCta = document.getElementById('drawerCta');

  let lastFocusedTrigger = null;

  function openDrawer(projectId, triggerEl) {
    const data = CASE_STUDIES[projectId];
    if (!data || !drawer) return;

    lastFocusedTrigger = triggerEl || null;
    drawerCategory.textContent = data.category;
    drawerStatus.textContent = data.status;
    drawerStatus.className = `status-pill ${data.statusClass}`;
    drawerTitle.textContent = data.title;
    drawerRole.textContent = data.role;
    drawerYear.textContent = data.year;
    drawerDomain.textContent = data.domain;
    drawerChallenge.textContent = data.challenge;
    drawerImpact.textContent = data.impact;

    drawerHighlights.innerHTML = '';
    data.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      drawerHighlights.appendChild(li);
    });

    drawerTags.innerHTML = '';
    data.tags.forEach((tagText) => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = tagText;
      drawerTags.appendChild(span);
    });

    drawerCta.innerHTML = '';
    data.links.forEach((link) => {
      const a = document.createElement('a');
      a.href = link.href;
      if (link.href.startsWith('http')) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      a.className = link.primary ? 'btn btn-primary' : 'btn btn-outline';
      a.textContent = link.label;
      drawerCta.appendChild(a);
    });

    drawer.scrollTop = 0;
    drawer.classList.add('open');
    backdrop.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    drawerClose.focus();
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll('[data-project]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      openDrawer(el.dataset.project, el);
    });
    if (el.getAttribute('role') === 'button') {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDrawer(el.dataset.project, el);
        }
      });
    }
  });

  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });

  /* ------------------------------------------------------------------------
     Click-to-Copy Contact Info
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      const labelEl = btn.querySelector('span');
      try {
        await navigator.clipboard.writeText(value);
        if (labelEl) labelEl.textContent = 'Copied';
        btn.classList.add('copied');
        setTimeout(() => {
          if (labelEl) labelEl.textContent = 'Copy';
          btn.classList.remove('copied');
        }, 1800);
      } catch {
        if (labelEl) labelEl.textContent = value;
      }
    });
  });

  /* ------------------------------------------------------------------------
     Staggered Children + Scroll Reveal
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.case-grid, .project-index, .exp-list, .services-grid, .process-grid').forEach((group) => {
    Array.from(group.children).forEach((child, idx) => {
      child.classList.add('stagger-child');
      child.style.setProperty('--stagger', `${idx * 75}ms`);
    });
  });

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  const sections = document.querySelectorAll('main section[id], #process');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 150;
    let currentId = '';
    sections.forEach((section) => {
      const top = section.getBoundingClientRect().top + window.scrollY;
      if (top <= scrollPos) {
        currentId = section.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* ------------------------------------------------------------------------
     Scroll-Driven Stacked Hobby Card Deck (Silky Lerp Swipe & Reverse)
     ------------------------------------------------------------------------ */
  const hobbiesTrack = document.getElementById('hobbiesTrack');
  const hobbiesSticky = document.querySelector('.hobbies-sticky');
  const hobbyCards = Array.from(document.querySelectorAll('#hobbyDeck .hobby-card'));
  const deckCounter = document.getElementById('deckCounter');
  const deckDots = Array.from(document.querySelectorAll('#deckDots .deck-dot'));

  if (hobbiesTrack && hobbiesSticky && hobbyCards.length > 0) {
    const totalCards = hobbyCards.length;
    let targetProgress = 0;
    let currentProgress = 0;
    let animating = false;

    function getStickyOffset() {
      return parseFloat(getComputedStyle(hobbiesSticky).top) || 86;
    }

    function computeTargetProgress() {
      const stickyTop = getStickyOffset();
      const rect = hobbiesTrack.getBoundingClientRect();
      const scrollable = Math.max(1, hobbiesTrack.offsetHeight - hobbiesSticky.offsetHeight);
      const raw = Math.min(1, Math.max(0, (stickyTop - rect.top) / scrollable));
      return raw * (totalCards - 1);
    }

    function applyDeckTransforms(progress) {
      const activeIdx = Math.min(totalCards - 1, Math.round(progress));
      const isDesktop = window.innerWidth > 880;

      if (deckCounter) {
        deckCounter.textContent = `0${activeIdx + 1} / 0${totalCards}`;
      }

      deckDots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === activeIdx);
      });

      hobbyCards.forEach((card, i) => {
        card.style.zIndex = String(totalCards - i);
        const offset = progress - i;

        if (offset > 0 && i < totalCards - 1) {
          // Swiping away off the top of the deck (reverses cleanly when scrolling up)
          const t = Math.min(1, offset);
          const ease = t * t * (3 - 2 * t);
          // On desktop, swipe outward to the right & up so cards never collide with the left text column
          const dir = isDesktop ? 1 : (i % 2 === 0 ? -1 : 1);
          const tx = dir * ease * 115;
          const ty = -ease * 22;
          const rot = dir * ease * 15;
          const scale = 1 - ease * 0.06;
          const opacity = Math.max(0, 1 - ease * 1.18);

          card.style.transform = `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          card.style.opacity = opacity.toFixed(3);
          card.style.pointerEvents = t > 0.3 ? 'none' : 'auto';
        } else {
          // Resting or smoothly rising inside the stack
          const depth = Math.max(0, i - progress);
          const scale = Math.max(0.84, 1 - depth * 0.052);
          const ty = depth * 15;
          const rot = depth < 0.015 ? 0 : (i % 2 === 0 ? -1 : 1) * Math.min(depth * 2.2, 5);
          const opacity = Math.max(0.45, 1 - depth * 0.16);

          card.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          card.style.opacity = opacity.toFixed(3);
          card.style.pointerEvents = depth < 0.2 ? 'auto' : 'none';
        }
      });
    }

    function tickDeck() {
      targetProgress = computeTargetProgress();
      const diff = targetProgress - currentProgress;

      if (Math.abs(diff) > 0.0015) {
        currentProgress += diff * 0.16;
        applyDeckTransforms(currentProgress);
        requestAnimationFrame(tickDeck);
      } else {
        currentProgress = targetProgress;
        applyDeckTransforms(currentProgress);
        animating = false;
      }
    }

    function onDeckScroll() {
      targetProgress = computeTargetProgress();
      if (!animating) {
        animating = true;
        requestAnimationFrame(tickDeck);
      }
    }

    window.addEventListener('scroll', onDeckScroll, { passive: true });
    window.addEventListener('resize', () => {
      currentProgress = targetProgress = computeTargetProgress();
      applyDeckTransforms(currentProgress);
    }, { passive: true });

    // Initial paint
    currentProgress = targetProgress = computeTargetProgress();
    applyDeckTransforms(currentProgress);

    deckDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.dataset.card);
        const stickyTop = getStickyOffset();
        const scrollable = Math.max(1, hobbiesTrack.offsetHeight - hobbiesSticky.offsetHeight);
        const trackTop = hobbiesTrack.getBoundingClientRect().top + window.scrollY;
        const targetY = trackTop - stickyTop + (idx / (totalCards - 1)) * scrollable;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Interactive 3D Glass Tilt, Specular Sheen & Magnetic Buttons (Desktop)
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (window.matchMedia('(pointer: fine)').matches && !prefersReducedMotion) {
    document.querySelectorAll('.case-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y / rect.height) - 0.5) * -5.5;
        const ry = ((x / rect.width) - 0.5) * 5.5;

        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
        card.style.transform = `perspective(950px) translateY(-4px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });

    document.querySelectorAll('.btn').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 1).toFixed(1)}px, 0)`;
      });

      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }
})();
