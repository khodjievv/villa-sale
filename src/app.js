(function(){
  'use strict';

  /* ============================================================
     HERO VIDEO PLAYBACK CONTROLLER
  ============================================================ */
  var heroVideo = document.getElementById('heroBgVideo');
  if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.defaultMuted = true;
    
    function startVideo() {
      var p = heroVideo.play();
      if (p !== undefined) {
        p.catch(function() {
          var resume = function() {
            heroVideo.play().catch(function(){});
            ['click', 'touchstart', 'scroll', 'keydown'].forEach(function(evt) {
              window.removeEventListener(evt, resume);
            });
          };
          ['click', 'touchstart', 'scroll', 'keydown'].forEach(function(evt) {
            window.addEventListener(evt, resume, { once: true, passive: true });
          });
        });
      }
    }
    
    startVideo();
    window.addEventListener('load', startVideo);
    document.addEventListener('visibilitychange', function() {
      if (!document.hidden && heroVideo.paused) {
        startVideo();
      }
    });
  }

  /* ============================================================
     DATA & CONSTANTS
  ============================================================ */
  var AED_TO_USD = 0.2723;
  var currentCurrency = 'AED';

  var PROPERTIES = [
    {
      id: 1, name: 'Villa Marejada', location: 'Palm Jumeirah', sub: 'Palm Jumeirah, West Crescent',
      beds: 7, baths: 9, area: 1240, price: 48000000, pool: 'Infinity, beach-facing',
      desc: 'A West Crescent address with direct beach frontage and an infinity pool set flush with the sand line. Nine bathrooms, a private berth, and a fully staffed guest wing suited to entertaining at scale.',
      cover: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=900&auto=format&fit=crop',
      gallery: ['dubai-villa-1','dubai-villa-2','dubai-villa-3','dubai-villa-4','dubai-villa-5','dubai-villa-6'],
      rooms: [
        {x:10,y:10,w:120,h:80,label:'Living'},{x:140,y:10,w:90,h:80,label:'Kitchen'},
        {x:10,y:100,w:70,h:70,label:'Bed 1'},{x:90,y:100,w:70,h:70,label:'Bed 2'},
        {x:170,y:100,w:60,h:70,label:'Bath'},{x:10,y:180,w:220,h:40,label:'Terrace / Pool'}
      ]
    },
    {
      id: 2, name: 'Villa Solstice', location: 'Emirates Hills', sub: 'Emirates Hills, District 9',
      beds: 6, baths: 7, area: 980, price: 62500000, pool: 'Heated lap pool',
      desc: 'Set on the Montgomerie fairway with wraparound golf course views. A heated lap pool, home cinema, and a study positioned to catch the morning light over the course.',
      cover: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=900&auto=format&fit=crop',
      gallery: ['villa2-a','villa2-b','villa2-c','villa2-d','villa2-e','villa2-f'],
      rooms: [
        {x:10,y:10,w:140,h:70,label:'Living'},{x:160,y:10,w:70,h:70,label:'Study'},
        {x:10,y:90,w:80,h:80,label:'Bed 1'},{x:100,y:90,w:80,h:80,label:'Bed 2'},{x:190,y:90,w:40,h:80,label:'Bath'},
        {x:10,y:180,w:220,h:40,label:'Garden / Pool'}
      ]
    },
    {
      id: 3, name: 'Villa Verdant', location: 'Al Barari', sub: 'Al Barari, The Nest',
      beds: 8, baths: 10, area: 1510, price: 71000000, pool: 'Natural swimming pond',
      desc: 'The largest plot in the collection, wrapped in botanical gardens with a natural swimming pond rather than a chlorinated pool. Eight bedrooms across two wings, connected by a glazed atrium.',
      cover: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=900&auto=format&fit=crop',
      gallery: ['villa3-a','villa3-b','villa3-c','villa3-d','villa3-e','villa3-f','villa3-g'],
      rooms: [
        {x:10,y:10,w:100,h:90,label:'Atrium'},{x:120,y:10,w:110,h:90,label:'Living'},
        {x:10,y:110,w:70,h:60,label:'Bed 1'},{x:90,y:110,w:70,h:60,label:'Bed 2'},{x:170,y:110,w:60,h:60,label:'Bed 3'},
        {x:10,y:180,w:220,h:40,label:'Botanical Pond'}
      ]
    },
    {
      id: 4, name: 'Villa Aurora', location: 'Downtown Dubai', sub: 'Downtown Dubai, Burj Views',
      beds: 6, baths: 8, area: 1100, price: 89000000, pool: 'Rooftop infinity pool',
      desc: 'A vertical villa with a private rooftop infinity pool framed directly on the Burj Khalifa. Floor-to-ceiling glazing across every principal room and a private elevator to each level.',
      cover: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=900&auto=format&fit=crop',
      gallery: ['villa4-a','villa4-b','villa4-c','villa4-d','villa4-e','villa4-f'],
      rooms: [
        {x:10,y:10,w:210,h:70,label:'Living / Skyline View'},
        {x:10,y:90,w:70,h:80,label:'Bed 1'},{x:90,y:90,w:70,h:80,label:'Bed 2'},{x:170,y:90,w:60,h:80,label:'Bath'},
        {x:10,y:180,w:220,h:40,label:'Rooftop Pool'}
      ]
    },
    {
      id: 5, name: 'Villa Lucerna', location: 'Downtown Dubai', sub: 'Downtown Dubai, Opera District',
      beds: 5, baths: 6, area: 860, price: 39000000, pool: 'Shared podium pool',
      desc: 'Steps from the Opera House, with lock-and-leave convenience and a podium-level pool deck. The most compact plot in the collection, built for owners who spend part of the year abroad.',
      cover: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=900&auto=format&fit=crop',
      gallery: ['villa5-a','villa5-b','villa5-c','villa5-d','villa5-e','villa5-f'],
      rooms: [
        {x:10,y:10,w:120,h:80,label:'Living'},{x:140,y:10,w:90,h:80,label:'Kitchen'},
        {x:10,y:100,w:100,h:70,label:'Bed 1'},{x:120,y:100,w:110,h:70,label:'Bed 2'},
        {x:10,y:180,w:220,h:40,label:'Podium Terrace'}
      ]
    },
    {
      id: 6, name: 'Villa Meridian', location: 'Palm Jumeirah', sub: 'Palm Jumeirah, East Crescent',
      beds: 5, baths: 6, area: 720, price: 27500000, pool: 'Private plunge pool',
      desc: 'The entry point into the Palm collection: a five bedroom villa on the East Crescent with a private plunge pool and direct beach access, ideal as a first Dubai address.',
      cover: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=900&auto=format&fit=crop',
      gallery: ['villa6-a','villa6-b','villa6-c','villa6-d','villa6-e','villa6-f'],
      rooms: [
        {x:10,y:10,w:110,h:80,label:'Living'},{x:130,y:10,w:100,h:80,label:'Kitchen'},
        {x:10,y:100,w:110,h:70,label:'Bed 1'},{x:130,y:100,w:100,h:70,label:'Bed 2'},
        {x:10,y:180,w:220,h:40,label:'Beach Terrace'}
      ]
    }
  ];

  var CONCIERGE_WHATSAPP = '971501234567';
  var COMMUNITY_FALLBACK_COVER = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=900&auto=format&fit=crop';
  var FREE_DAYS = 5;
  var DAY_MS = 24 * 60 * 60 * 1000;

  /* ============================================================
     HELPERS & SECURITY
  ============================================================ */
  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function(c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var _slideIndicators = [];
  function initSlideIndicator(container, itemSelector, opts) {
    if (!container) return null;
    opts = opts || {};
    var ind = document.createElement('div');
    ind.className = 'slide-indicator' + (opts.shape ? ' ' + opts.shape : '');
    container.insertBefore(ind, container.firstChild);
    function move() {
      var active = container.querySelector(itemSelector + '.active');
      if (!active) { ind.classList.remove('ready'); return; }
      ind.style.width = active.offsetWidth + 'px';
      ind.style.height = (opts.shape === 'underline' ? 2 : active.offsetHeight) + 'px';
      ind.style.transform = 'translate(' + active.offsetLeft + 'px,' + (opts.shape === 'underline' ? 0 : active.offsetTop) + 'px)';
      ind.classList.add('ready');
    }
    var entry = { container: container, move: move };
    _slideIndicators.push(entry);
    requestAnimationFrame(move);
    setTimeout(move, 350);
    return entry;
  }

  window.addEventListener('resize', function() {
    clearTimeout(window._slideResizeT);
    window._slideResizeT = setTimeout(function() {
      _slideIndicators.forEach(function(e) { if (e && e.move) e.move(); });
    }, 120);
  });

  function aedToDisplay(aed, opts) {
    opts = opts || {};
    var val = currentCurrency === 'USD' ? aed * AED_TO_USD : aed;
    var symbol = currentCurrency === 'USD' ? '$' : 'AED ';
    var short = opts.short === true;
    if (short && val >= 1000000) {
      var millions = val / 1000000;
      var decimals = millions >= 10 ? 0 : 1;
      return symbol + millions.toFixed(decimals).replace(/\.0$/, decimals === 0 ? '' : '.0') + 'M';
    }
    return symbol + Math.round(val).toLocaleString('en-US');
  }

  function aedFull(aed) {
    var val = currentCurrency === 'USD' ? aed * AED_TO_USD : aed;
    var symbol = currentCurrency === 'USD' ? '$' : 'AED ';
    return symbol + Math.round(val).toLocaleString('en-US');
  }

  function picsum(seed, w, h) {
    return 'https://picsum.photos/seed/' + encodeURIComponent(seed) + '/' + w + '/' + h;
  }

  function showToast(msg) {
    var t = document.getElementById('expiryToast');
    if (!t) return;
    t.textContent = msg;
    t.style.transform = 'translate(-50%, 0)';
    clearTimeout(t._hideTimer);
    t._hideTimer = setTimeout(function() {
      t.style.transform = 'translate(-50%, 140%)';
    }, 4200);
  }

  function toggleModalOpenClass() {
    var anyOpen = !!document.querySelector('.modal-overlay.open');
    document.body.classList.toggle('modal-open', anyOpen);
  }

  /* ============================================================
     WISHLIST / SAVED ESTATES
  ============================================================ */
  var SAVED_KEY = 'aureum_saved_estates';
  function getSaved() {
    try { return JSON.parse(localStorage.getItem(SAVED_KEY)) || []; } catch (e) { return []; }
  }
  function setSaved(arr) {
    localStorage.setItem(SAVED_KEY, JSON.stringify(arr));
    updateSavedBadge();
  }
  function isSaved(id) {
    return getSaved().indexOf(id) !== -1;
  }
  function toggleSaved(id) {
    var arr = getSaved();
    var idx = arr.indexOf(id);
    if (idx === -1) { arr.push(id); } else { arr.splice(idx, 1); }
    setSaved(arr);
    document.querySelectorAll('.heart-btn[data-id="' + id + '"]').forEach(function(btn) {
      btn.classList.toggle('saved', isSaved(id));
    });
  }
  function updateSavedBadge() {
    var count = getSaved().length;
    var badge = document.getElementById('savedBadge');
    var mobileCount = document.getElementById('savedCountMobile');
    if (badge) {
      badge.textContent = count;
      badge.classList.toggle('hidden', count === 0);
    }
    if (mobileCount) {
      mobileCount.textContent = count;
    }
  }

  /* ============================================================
     COMMUNITY LISTINGS STORAGE
  ============================================================ */
  var LISTINGS_KEY = 'aureum_community_listings';
  function getListings() {
    try { return JSON.parse(localStorage.getItem(LISTINGS_KEY)) || []; } catch (e) { return []; }
  }
  function setListings(arr) {
    localStorage.setItem(LISTINGS_KEY, JSON.stringify(arr));
  }
  function getListing(id) {
    return getListings().find(function(l) { return l.id === id; });
  }
  function saveListing(listing) {
    var arr = getListings();
    var idx = arr.findIndex(function(l) { return l.id === listing.id; });
    if (idx === -1) arr.unshift(listing); else arr[idx] = listing;
    setListings(arr);
  }
  function deleteListing(id) {
    setListings(getListings().filter(function(l) { return l.id !== id; }));
  }
  function listingStatus(listing) {
    var now = Date.now();
    var msLeft = listing.expiresAt - now;
    if (msLeft <= 0) return { key: 'expired', label: 'Expired', daysLeft: 0 };
    var daysLeft = Math.ceil(msLeft / DAY_MS);
    if (msLeft <= DAY_MS) return { key: 'expiring', label: 'Expires today', daysLeft: daysLeft };
    if (daysLeft <= 2) return { key: 'expiring', label: 'Expires in ' + daysLeft + ' days', daysLeft: daysLeft };
    return { key: 'active', label: 'Expires in ' + daysLeft + ' days', daysLeft: daysLeft };
  }

  /* ============================================================
     RENDER: COLLECTION GRID
  ============================================================ */
  function specPillsHtml(p) {
    var html = '<div class="spec-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 21v-6a2 2 0 012-2h14a2 2 0 012 2v6M3 15V9a2 2 0 012-2h5v8M21 15V9a2 2 0 00-2-2h-5v8M3 21h18"/></svg><span class="num">' + escapeHtml(p.beds) + '</span> bed</div>';
    if (p.baths) html += '<div class="spec-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 12h16M6 12V5a2 2 0 012-2h1M4 18a4 4 0 004 4h8a4 4 0 004-4"/></svg><span class="num">' + escapeHtml(p.baths) + '</span> bath</div>';
    if (p.area) html += '<div class="spec-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 9l9-6 9 6M4 10v10a1 1 0 001 1h4v-6h6v6h4a1 1 0 001-1V10"/></svg><span class="num">' + escapeHtml(p.area) + '</span> m²</div>';
    if (p.hasPool) html += '<div class="spec-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 17c1.5 1.5 3 1.5 4.5 0s3-1.5 4.5 0 3 1.5 4.5 0 3-1.5 4.5 0M2 12c1.5 1.5 3 1.5 4.5 0s3-1.5 4.5 0 3 1.5 4.5 0 3-1.5 4.5 0"/></svg>Pool</div>';
    return html;
  }

  function normalizeCard(item) {
    if (item.isCommunity) {
      var l = item.data;
      return {
        id: l.id, name: l.name, sub: 'Listed by ' + l.ownerName, location: l.location,
        beds: l.beds, baths: l.baths || 0, area: l.area || 0, hasPool: !!l.hasPool,
        price: l.price, cover: (l.images && l.images.length) ? l.images[0] : COMMUNITY_FALLBACK_COVER,
        footerNote: 'Community listing', isCommunity: true, tag: 'Community'
      };
    }
    var p = item.data;
    return {
      id: p.id, name: p.name, sub: p.sub, location: p.location,
      beds: p.beds, baths: p.baths, area: p.area, hasPool: true,
      price: p.price, cover: p.cover, footerNote: 'Freehold, ' + p.pool.toLowerCase(),
      isCommunity: false, tag: null
    };
  }

  function activeCommunityListings() {
    return getListings()
      .filter(function(l) { return listingStatus(l).key !== 'expired'; })
      .sort(function(a, b) {
        if (!!b.featured !== !!a.featured) return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
        return b.createdAt - a.createdAt;
      });
  }

  function renderCollection() {
    var grid = document.getElementById('collectionGrid');
    if (!grid) return;
    var combined = PROPERTIES.map(function(p) { return { data: p, isCommunity: false }; })
      .concat(activeCommunityListings().map(function(l) { return { data: l, isCommunity: true }; }))
      .map(normalizeCard);

    grid.innerHTML = combined.map(function(p, i) {
      var idx = p.isCommunity ? (p.tag || 'Community') : String(i + 1).padStart(2, '0');
      return (
        '<div class="villa-card reveal" data-id="' + p.id + '" data-location="' + escapeHtml(p.location) + '" data-beds="' + p.beds + '" data-price="' + p.price + '"' + (p.isCommunity ? ' data-community="1"' : '') + ' tabindex="0" role="article" aria-label="' + escapeHtml(p.name) + '">' +
          '<div class="villa-visual">' +
            '<img class="villa-visual-img" src="' + p.cover + '" alt="' + escapeHtml(p.name) + ' exterior" loading="lazy" decoding="async">' +
            '<div class="villa-index' + (p.isCommunity ? ' is-community' : '') + '">' + idx + ' / ' + escapeHtml(p.location) + '</div>' +
            '<button type="button" class="heart-btn" data-id="' + p.id + '" aria-label="Save ' + escapeHtml(p.name) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.6l-1-1a5.5 5.5 0 10-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 000-7.8z"/></svg></button>' +
            '<div class="villa-visual-overlay">' +
              '<div class="villa-title">' + escapeHtml(p.name) + '</div>' +
              '<div class="villa-sub">' + escapeHtml(p.sub) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="villa-details-strip">' +
            '<div class="villa-specs-text">' +
              '<span>' + escapeHtml(p.beds) + '</span> Beds <span class="dot">·</span> ' +
              '<span>' + escapeHtml(p.baths || 0) + '</span> Baths <span class="dot">·</span> ' +
              '<span>' + escapeHtml(p.area || 0) + '</span> m²' +
            '</div>' +
            '<div class="villa-price-block">' +
              '<div class="villa-price price-el" data-price="' + p.price + '">' + aedToDisplay(p.price) + '</div>' +
              '<div class="villa-price-note">' + escapeHtml(p.footerNote) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    grid.querySelectorAll('.villa-card').forEach(function(card) {
      var id = parseInt(card.getAttribute('data-id'), 10);
      var isCommunity = card.hasAttribute('data-community');
      var heart = card.querySelector('.heart-btn');
      if (heart) heart.classList.toggle('saved', isSaved(id));

      function openTarget() {
        if (isCommunity) openCommunityModal(id); else openPropertyModal(id);
      }

      card.addEventListener('click', function(e) {
        if (e.target.closest('.heart-btn')) return;
        openTarget();
      });

      card.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.target.closest('.heart-btn')) {
          openTarget();
        }
      });

      if (heart) {
        heart.addEventListener('click', function(e) {
          e.stopPropagation();
          toggleSaved(id);
        });
      }
    });

    initReveal();
    applyFilters();
  }

  /* ============================================================
     FILTER BAR
  ============================================================ */
  var activeLocation = 'all';
  var activeBeds = 0;
  var activeMaxPrice = 100000000;

  function applyFilters() {
    var shown = 0;
    document.querySelectorAll('#collectionGrid .villa-card').forEach(function(card) {
      var loc = card.getAttribute('data-location');
      var beds = parseInt(card.getAttribute('data-beds'), 10);
      var price = parseInt(card.getAttribute('data-price'), 10);
      var matches = (activeLocation === 'all' || loc === activeLocation) &&
                    (beds >= activeBeds) &&
                    (price <= activeMaxPrice);
      card.classList.toggle('filtered-out', !matches);
      if (matches) shown++;
    });
    var el = document.getElementById('filterResults');
    if (el) el.textContent = shown + (shown === 1 ? ' villa shown' : ' villas shown');
  }

  function initCustomSelect(rootId, onChange) {
    var root = document.getElementById(rootId);
    if (!root) return null;
    var btn = root.querySelector('.custom-select-btn');
    var list = root.querySelector('.custom-select-list');
    var label = btn.querySelector('span');
    var options = root.querySelectorAll('.custom-select-option');

    function close() { root.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    function toggle() {
      var willOpen = !root.classList.contains('open');
      document.querySelectorAll('.custom-select.open').forEach(function(o) { if (o !== root) o.classList.remove('open'); });
      root.classList.toggle('open', willOpen);
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    }
    btn.addEventListener('click', function(e) { e.stopPropagation(); toggle(); });
    options.forEach(function(opt) {
      function select() {
        options.forEach(function(o) { o.classList.remove('active'); o.setAttribute('aria-selected', 'false'); });
        opt.classList.add('active');
        opt.setAttribute('aria-selected', 'true');
        label.textContent = opt.textContent;
        close();
        onChange(opt.getAttribute('data-value'), opt.textContent);
      }
      opt.addEventListener('click', select);
      opt.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(); }
      });
    });
    document.addEventListener('click', function(e) { if (!root.contains(e.target)) close(); });
    return {
      reset: function() {
        options.forEach(function(o) { o.classList.remove('active'); o.setAttribute('aria-selected', 'false'); });
        options[0].classList.add('active');
        options[0].setAttribute('aria-selected', 'true');
        label.textContent = options[0].textContent;
      }
    };
  }

  function initFilterBar() {
    var locationSelect = initCustomSelect('locationSelect', function(value) {
      activeLocation = value;
      applyFilters();
    });
    var bedPills = document.querySelectorAll('#bedPills .bed-pill');
    var priceSlider = document.getElementById('priceSlider');
    var priceReadout = document.getElementById('priceReadout');
    var bedIndicator = initSlideIndicator(document.getElementById('bedPills'), '.bed-pill');

    bedPills.forEach(function(pill) {
      pill.addEventListener('click', function() {
        bedPills.forEach(function(p) { p.classList.remove('active'); p.setAttribute('aria-checked', 'false'); });
        pill.classList.add('active');
        pill.setAttribute('aria-checked', 'true');
        activeBeds = parseInt(pill.getAttribute('data-beds'), 10);
        if (bedIndicator) bedIndicator.move();
        applyFilters();
      });
    });
    if (priceSlider && priceReadout) {
      priceSlider.addEventListener('input', function() {
        activeMaxPrice = parseInt(priceSlider.value, 10);
        priceReadout.textContent = aedToDisplay(activeMaxPrice);
        applyFilters();
      });
    }
    var resetBtn = document.getElementById('filterReset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function() {
        if (locationSelect) locationSelect.reset();
        activeLocation = 'all';
        bedPills.forEach(function(p) { p.classList.remove('active'); p.setAttribute('aria-checked', 'false'); });
        bedPills[0].classList.add('active');
        bedPills[0].setAttribute('aria-checked', 'true');
        activeBeds = 0;
        if (bedIndicator) bedIndicator.move();
        if (priceSlider && priceReadout) {
          priceSlider.value = priceSlider.max;
          activeMaxPrice = parseInt(priceSlider.max, 10);
          priceReadout.textContent = aedToDisplay(activeMaxPrice);
        }
        applyFilters();
      });
    }
  }

  /* ============================================================
     PROPERTY MODAL
  ============================================================ */
  var currentPropertyId = null;
  var pmTabIndicator = null;

  function buildFloorplanSvg(p) {
    var w = 240, h = 230;
    var rects = p.rooms.map(function(r) {
      return '<g>' +
        '<rect x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" rx="6" fill="rgba(234,229,217,0.06)" stroke="#c7bcab" stroke-width="1.2"/>' +
        '<text x="' + (r.x + r.w / 2) + '" y="' + (r.y + r.h / 2) + '" fill="#f7f4ee" font-size="9" font-family="Space Mono, monospace" text-anchor="middle" dominant-baseline="middle">' + escapeHtml(r.label) + '</text>' +
      '</g>';
    }).join('');
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Floor plan of ' + escapeHtml(p.name) + '">' +
      '<rect x="1" y="1" width="' + (w - 2) + '" height="' + (h - 2) + '" rx="10" fill="none" stroke="rgba(247,244,238,0.18)" stroke-width="1"/>' +
      rects +
    '</svg>';
  }

  function openPropertyModal(id) {
    var p = PROPERTIES.find(function(x) { return x.id === id; });
    if (!p) return;
    currentPropertyId = id;

    document.getElementById('pmHero').style.backgroundImage = "linear-gradient(180deg, rgba(15,12,6,0.1), rgba(10,9,13,0.4)), url('" + p.cover + "')";
    document.getElementById('pmLoc').textContent = p.sub;
    document.getElementById('pmName').textContent = p.name;
    document.getElementById('pmPrice').textContent = aedFull(p.price);
    document.getElementById('pmDesc').textContent = p.desc;

    document.getElementById('pmFacts').innerHTML =
      '<div class="pm-fact"><div class="k">Bedrooms</div><div class="v">' + escapeHtml(p.beds) + '</div></div>' +
      '<div class="pm-fact"><div class="k">Bathrooms</div><div class="v">' + escapeHtml(p.baths) + '</div></div>' +
      '<div class="pm-fact"><div class="k">Area</div><div class="v">' + escapeHtml(p.area) + ' m²</div></div>' +
      '<div class="pm-fact"><div class="k">Pool</div><div class="v">' + escapeHtml(p.pool) + '</div></div>' +
      '<div class="pm-fact"><div class="k">Location</div><div class="v">' + escapeHtml(p.location) + '</div></div>' +
      '<div class="pm-fact"><div class="k">Tenure</div><div class="v">Freehold</div></div>';

    document.getElementById('pmGallery').innerHTML = p.gallery.map(function(seed, idx) {
      return '<img src="' + picsum(seed, 400, 300) + '" alt="' + escapeHtml(p.name) + ' interior room ' + (idx + 1) + '" loading="lazy" decoding="async" width="400" height="300">';
    }).join('');

    document.getElementById('pmFloorplan').innerHTML = buildFloorplanSvg(p);

    var panoSeed = 'pano-' + p.id;
    document.getElementById('pmPanoTrack').innerHTML =
      '<img src="' + picsum(panoSeed, 1600, 500) + '" alt="' + escapeHtml(p.name) + ' 360 panorama view">' +
      '<img src="' + picsum(panoSeed, 1600, 500) + '" alt="' + escapeHtml(p.name) + ' 360 panorama view continuous">';

    document.querySelectorAll('#propertyModalOverlay .pm-tab').forEach(function(t, i) {
      t.classList.toggle('active', i === 0);
      t.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    });
    document.querySelectorAll('#propertyModalOverlay .pm-panel').forEach(function(pnl, i) {
      pnl.classList.toggle('active', i === 0);
    });
    if (pmTabIndicator) pmTabIndicator.move();
    document.querySelectorAll('.fp-toggle-btn').forEach(function(b, i) {
      b.classList.toggle('active', i === 0);
      b.setAttribute('aria-checked', i === 0 ? 'true' : 'false');
    });
    document.querySelectorAll('.fp-view').forEach(function(v, i) { v.classList.toggle('active', i === 0); });

    document.getElementById('propertyModalOverlay').classList.add('open');
    toggleModalOpenClass();
  }

  function closePropertyModal() {
    var modal = document.getElementById('propertyModalOverlay');
    if (modal) modal.classList.remove('open');
    toggleModalOpenClass();
  }

  function initPropertyModal() {
    pmTabIndicator = initSlideIndicator(document.querySelector('#propertyModalOverlay .pm-tabs'), '.pm-tab', { shape: 'underline' });
    var closeBtn = document.getElementById('propertyModalClose');
    if (closeBtn) closeBtn.addEventListener('click', closePropertyModal);
    var overlay = document.getElementById('propertyModalOverlay');
    if (overlay) {
      overlay.addEventListener('click', function(e) {
        if (e.target === this) closePropertyModal();
      });
    }

    document.querySelectorAll('#propertyModalOverlay .pm-tab').forEach(function(tab) {
      tab.addEventListener('click', function() {
        var target = tab.getAttribute('data-tab');
        document.querySelectorAll('#propertyModalOverlay .pm-tab').forEach(function(t) {
          var active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        document.querySelectorAll('#propertyModalOverlay .pm-panel').forEach(function(pnl) {
          pnl.classList.toggle('active', pnl.getAttribute('data-panel') === target);
        });
        if (pmTabIndicator) pmTabIndicator.move();
      });
    });

    document.querySelectorAll('.fp-toggle-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var target = btn.getAttribute('data-fp');
        document.querySelectorAll('.fp-toggle-btn').forEach(function(b) {
          var active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-checked', active ? 'true' : 'false');
        });
        document.querySelectorAll('.fp-view').forEach(function(v) {
          v.classList.toggle('active', v.getAttribute('data-fp-view') === target);
        });
      });
    });

    var vipBtn = document.getElementById('pmVipBtn');
    if (vipBtn) {
      vipBtn.addEventListener('click', function() {
        closePropertyModal();
        openVipModal(currentPropertyId);
      });
    }

    // Panorama Drag Handling
    var pano = document.getElementById('pmPano');
    var track = document.getElementById('pmPanoTrack');
    var isDragging = false, startX = 0, trackOffset = 0;
    function clampOffset() {
      var max = 0;
      var min = pano.clientWidth - track.scrollWidth;
      if (trackOffset > max) trackOffset = max;
      if (trackOffset < min) trackOffset = min;
    }
    function pointerDown(x) { isDragging = true; startX = x - trackOffset; pano.classList.add('dragging'); }
    function pointerMove(x) {
      if (!isDragging) return;
      trackOffset = x - startX;
      clampOffset();
      track.style.transform = 'translateX(' + trackOffset + 'px)';
    }
    function pointerUp() { isDragging = false; pano.classList.remove('dragging'); }

    if (pano && track) {
      pano.addEventListener('mousedown', function(e) { pointerDown(e.clientX); });
      window.addEventListener('mousemove', function(e) { pointerMove(e.clientX); });
      window.addEventListener('mouseup', pointerUp);
      pano.addEventListener('touchstart', function(e) { pointerDown(e.touches[0].clientX); }, { passive: true });
      pano.addEventListener('touchmove', function(e) { pointerMove(e.touches[0].clientX); }, { passive: true });
      pano.addEventListener('touchend', pointerUp);
    }
  }

  /* ============================================================
     VIP VIEWING MODAL (WhatsApp)
  ============================================================ */
  var vipActiveTour = 'In-Person Escort';
  var vipContextPropertyId = null;

  function openVipModal(propertyId) {
    vipContextPropertyId = propertyId || null;
    var summary = document.getElementById('vipPropertySummary');
    if (propertyId) {
      var p = PROPERTIES.find(function(x) { return x.id === propertyId; });
      summary.textContent = 'Villa: ' + (p ? p.name + ' — ' + p.location : 'General Enquiry');
    } else {
      summary.textContent = 'Villa: General Enquiry';
    }
    document.getElementById('vipModalOverlay').classList.add('open');
    toggleModalOpenClass();
  }
  function closeVipModal() {
    var modal = document.getElementById('vipModalOverlay');
    if (modal) modal.classList.remove('open');
    toggleModalOpenClass();
  }

  function initVipModal() {
    var closeBtn = document.getElementById('vipModalClose');
    if (closeBtn) closeBtn.addEventListener('click', closeVipModal);
    var overlay = document.getElementById('vipModalOverlay');
    if (overlay) {
      overlay.addEventListener('click', function(e) { if (e.target === this) closeVipModal(); });
    }
    ['vipHeaderBtn', 'vipHeroBtn'].forEach(function(id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('click', function() { openVipModal(null); });
    });
    var mobileBtn = document.getElementById('vipMobileBtn');
    if (mobileBtn) {
      mobileBtn.addEventListener('click', function() { closeMenu(); openVipModal(null); });
    }

    document.querySelectorAll('#tourPills .tour-pill').forEach(function(pill) {
      pill.addEventListener('click', function() {
        document.querySelectorAll('#tourPills .tour-pill').forEach(function(p) {
          p.classList.remove('active');
          p.setAttribute('aria-checked', 'false');
        });
        pill.classList.add('active');
        pill.setAttribute('aria-checked', 'true');
        vipActiveTour = pill.getAttribute('data-value');
      });
    });

    var form = document.getElementById('vipForm');
    if (form) {
      form.addEventListener('submit', function(e) {
        e.preventDefault();
        var name = document.getElementById('vipName').value.trim();
        var date = document.getElementById('vipDate').value;
        var time = document.getElementById('vipTime').value;
        var phone = document.getElementById('vipPhone').value.trim();
        var propLabel = 'General Enquiry';
        if (vipContextPropertyId) {
          var p = PROPERTIES.find(function(x) { return x.id === vipContextPropertyId; });
          if (p) propLabel = p.name + ' (' + p.location + ')';
        }
        var msg = 'Hello Aureum Estates, I would like to schedule a VIP viewing.\n\n' +
          'Property: ' + propLabel + '\n' +
          'Name: ' + name + '\n' +
          'Date: ' + date + '\n' +
          'Time: ' + time + '\n' +
          'Tour type: ' + vipActiveTour + '\n' +
          'Contact: ' + phone;
        var url = 'https://wa.me/' + CONCIERGE_WHATSAPP + '?text=' + encodeURIComponent(msg);
        window.open(url, '_blank');
        closeVipModal();
      });
    }
  }

  /* ============================================================
     SAVED ESTATES MODAL (Wishlist)
  ============================================================ */
  function renderSavedList() {
    var list = document.getElementById('savedList');
    if (!list) return;
    var ids = getSaved();
    if (ids.length === 0) {
      list.innerHTML = '<div class="saved-empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.6l-1-1a5.5 5.5 0 10-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 000-7.8z"/></svg>No estates saved yet. Tap the heart on any villa to keep it here.</div>';
      return;
    }
    list.innerHTML = ids.map(function(id) {
      var p = PROPERTIES.find(function(x) { return x.id === id; });
      var isCommunity = false;
      if (!p) {
        var comm = getListing(id);
        if (comm) {
          p = {
            id: comm.id,
            name: comm.name,
            location: comm.location,
            price: comm.price,
            cover: (comm.images && comm.images.length) ? comm.images[0] : COMMUNITY_FALLBACK_COVER,
            isCommunity: true
          };
          isCommunity = true;
        }
      }
      if (!p) return '';
      return (
        '<div class="saved-item" data-id="' + p.id + '"' + (isCommunity ? ' data-community="1"' : '') + ' tabindex="0" role="button" aria-label="Open ' + escapeHtml(p.name) + '">' +
          '<img src="' + p.cover + '" alt="' + escapeHtml(p.name) + '">' +
          '<div class="info"><h4>' + escapeHtml(p.name) + '</h4><div class="loc">' + escapeHtml(p.location) + '</div><div class="price">' + aedToDisplay(p.price) + '</div></div>' +
          '<button type="button" class="saved-remove" aria-label="Remove ' + escapeHtml(p.name) + ' from saved"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg></button>' +
        '</div>'
      );
    }).join('');

    list.querySelectorAll('.saved-item').forEach(function(item) {
      var id = parseInt(item.getAttribute('data-id'), 10);
      var isCommunity = item.hasAttribute('data-community');
      function openSavedTarget() {
        closeSavedModal();
        if (isCommunity) openCommunityModal(id); else openPropertyModal(id);
      }
      item.addEventListener('click', function(e) {
        if (e.target.closest('.saved-remove')) return;
        openSavedTarget();
      });
      item.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.target.closest('.saved-remove')) {
          openSavedTarget();
        }
      });
      item.querySelector('.saved-remove').addEventListener('click', function(e) {
        e.stopPropagation();
        toggleSaved(id);
        renderSavedList();
      });
    });
  }

  function openSavedModal() {
    renderSavedList();
    document.getElementById('savedModalOverlay').classList.add('open');
    toggleModalOpenClass();
  }
  function closeSavedModal() {
    var modal = document.getElementById('savedModalOverlay');
    if (modal) modal.classList.remove('open');
    toggleModalOpenClass();
  }
  function initSavedModal() {
    var btn = document.getElementById('savedBtn');
    if (btn) btn.addEventListener('click', openSavedModal);
    var mobileLink = document.getElementById('savedLinkMobile');
    if (mobileLink) {
      mobileLink.addEventListener('click', function(e) {
        e.preventDefault();
        closeMenu();
        openSavedModal();
      });
    }
    var closeBtn = document.getElementById('savedModalClose');
    if (closeBtn) closeBtn.addEventListener('click', closeSavedModal);
    var overlay = document.getElementById('savedModalOverlay');
    if (overlay) {
      overlay.addEventListener('click', function(e) { if (e.target === this) closeSavedModal(); });
    }
  }

  /* ============================================================
     ACCOUNTS & AUTHENTICATION
  ============================================================ */
  var USERS_KEY = 'aureum_users';
  var SESSION_KEY = 'aureum_session';

  function getUsers() { try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; } catch (e) { return []; } }
  function setUsers(arr) { localStorage.setItem(USERS_KEY, JSON.stringify(arr)); }

  function getCurrentUser() {
    var session = null;
    try { session = JSON.parse(localStorage.getItem(SESSION_KEY)); } catch (e) {}
    if (!session) return null;
    return getUsers().find(function(u) { return u.id === session.userId; }) || null;
  }
  function setSession(userId) { localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: userId })); }
  function clearSession() { localStorage.removeItem(SESSION_KEY); }

  function hashPassword(str) {
    var hash = 0;
    for (var i = 0; i < str.length; i++) {
      hash = ((hash << 5) - hash) + str.charCodeAt(i);
      hash |= 0;
    }
    return 'h_' + Math.abs(hash).toString(36);
  }

  function signUp(name, email, password, shareLocation) {
    email = email.trim().toLowerCase();
    var users = getUsers();
    if (users.some(function(u) { return u.email === email; })) {
      return { ok: false, error: 'An account with that email already exists. Try signing in instead.' };
    }
    var user = {
      id: Date.now(),
      name: name.trim(),
      email: email,
      passwordHash: hashPassword(password),
      isAdmin: users.length === 0,
      createdAt: Date.now(),
      locationHint: null
    };
    users.push(user);
    setUsers(users);
    setSession(user.id);

    if (shareLocation && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(function(pos) {
        var hint = { lat: Math.round(pos.coords.latitude * 10) / 10, lng: Math.round(pos.coords.longitude * 10) / 10 };
        user.locationHint = hint;
        var freshUsers = getUsers();
        var idx = freshUsers.findIndex(function(u) { return u.id === user.id; });
        if (idx !== -1) { freshUsers[idx].locationHint = hint; setUsers(freshUsers); }
      }, function() {});
    }
    return { ok: true, user: user };
  }

  function signIn(email, password) {
    email = email.trim().toLowerCase();
    var user = getUsers().find(function(u) { return u.email === email; });
    if (!user || user.passwordHash !== hashPassword(password)) {
      return { ok: false, error: 'Incorrect email or password.' };
    }
    setSession(user.id);
    return { ok: true, user: user };
  }

  function signOut() { clearSession(); updateAuthUI(); }

  var authTabIndicator = null;
  var afterAuthCallback = null;

  function openAuthModal(onSuccess) {
    afterAuthCallback = typeof onSuccess === 'function' ? onSuccess : null;
    document.getElementById('signInError').style.display = 'none';
    document.getElementById('signUpError').style.display = 'none';
    document.getElementById('authModalOverlay').classList.add('open');
    toggleModalOpenClass();
  }
  function closeAuthModal() {
    var modal = document.getElementById('authModalOverlay');
    if (modal) modal.classList.remove('open');
    toggleModalOpenClass();
  }
  function switchAuthTab(name) {
    document.querySelectorAll('#authModalOverlay .publish-tab').forEach(function(t) {
      var active = t.getAttribute('data-atab') === name;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('#authModalOverlay .publish-panel').forEach(function(p) {
      p.classList.toggle('active', p.getAttribute('data-apanel') === name);
    });
    if (authTabIndicator) authTabIndicator.move();
  }

  function updateAuthUI() {
    var user = getCurrentUser();
    var mobileLabel = document.getElementById('accountMobileLabel');
    var adminDot = document.getElementById('adminDot');
    if (mobileLabel) mobileLabel.textContent = user ? user.name.split(' ')[0] : 'Sign In';
    if (adminDot) adminDot.classList.toggle('hidden', !(user && user.isAdmin));
  }

  function openAccountModal() {
    var user = getCurrentUser();
    if (!user) { openAuthModal(); return; }
    document.getElementById('acctName').textContent = user.name;
    document.getElementById('acctEmail').textContent = user.email;
    document.getElementById('acctAdminBtn').style.display = user.isAdmin ? 'flex' : 'none';
    document.getElementById('accountModalOverlay').classList.add('open');
    toggleModalOpenClass();
  }
  function closeAccountModal() {
    var modal = document.getElementById('accountModalOverlay');
    if (modal) modal.classList.remove('open');
    toggleModalOpenClass();
  }

  function initAuthModal() {
    authTabIndicator = initSlideIndicator(document.querySelector('#authModalOverlay .publish-tabs'), '.publish-tab', { shape: 'underline' });
    var closeBtn = document.getElementById('authModalClose');
    if (closeBtn) closeBtn.addEventListener('click', closeAuthModal);
    var overlay = document.getElementById('authModalOverlay');
    if (overlay) {
      overlay.addEventListener('click', function(e) { if (e.target === this) closeAuthModal(); });
    }
    document.querySelectorAll('#authModalOverlay .publish-tab').forEach(function(tab) {
      tab.addEventListener('click', function() { switchAuthTab(tab.getAttribute('data-atab')); });
    });

    var signInForm = document.getElementById('signInForm');
    if (signInForm) {
      signInForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var res = signIn(document.getElementById('siEmail').value, document.getElementById('siPassword').value);
        var err = document.getElementById('signInError');
        if (!res.ok) { err.textContent = res.error; err.style.display = 'block'; return; }
        err.style.display = 'none';
        signInForm.reset();
        closeAuthModal();
        updateAuthUI();
        showToast('Signed in as ' + res.user.name + '.');
        if (afterAuthCallback) { var cb = afterAuthCallback; afterAuthCallback = null; cb(); }
      });
    }

    var signUpForm = document.getElementById('signUpForm');
    if (signUpForm) {
      signUpForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var name = document.getElementById('suName').value.trim();
        var email = document.getElementById('suEmail').value.trim();
        var password = document.getElementById('suPassword').value;
        var shareLocation = document.getElementById('suShareLocation').checked;
        var res = signUp(name, email, password, shareLocation);
        var err = document.getElementById('signUpError');
        if (!res.ok) { err.textContent = res.error; err.style.display = 'block'; return; }
        err.style.display = 'none';
        signUpForm.reset();
        closeAuthModal();
        updateAuthUI();
        showToast('Account created — welcome, ' + res.user.name + '.');
        if (afterAuthCallback) { var cb2 = afterAuthCallback; afterAuthCallback = null; cb2(); }
      });
    }

    ['accountBtn', 'accountMobileBtn'].forEach(function(id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('click', function() { closeMenu(); openAccountModal(); });
    });
    var acctClose = document.getElementById('accountModalClose');
    if (acctClose) acctClose.addEventListener('click', closeAccountModal);
    var acctOverlay = document.getElementById('accountModalOverlay');
    if (acctOverlay) {
      acctOverlay.addEventListener('click', function(e) { if (e.target === this) closeAccountModal(); });
    }
    var signOutBtn = document.getElementById('acctSignOutBtn');
    if (signOutBtn) {
      signOutBtn.addEventListener('click', function() { signOut(); closeAccountModal(); showToast('Signed out.'); });
    }
    var myListingsBtn = document.getElementById('acctMyListingsBtn');
    if (myListingsBtn) {
      myListingsBtn.addEventListener('click', function() { closeAccountModal(); openPublishModal(); switchPublishTab('mine'); });
    }
    var adminBtn = document.getElementById('acctAdminBtn');
    if (adminBtn) {
      adminBtn.addEventListener('click', function() { closeAccountModal(); openAdminModal(); });
    }
  }

  /* ============================================================
     ADMIN MODAL
  ============================================================ */
  function openAdminModal() {
    var user = getCurrentUser();
    if (!user || !user.isAdmin) { showToast('Admin access only.'); return; }
    renderAdminListings();
    document.getElementById('adminModalOverlay').classList.add('open');
    toggleModalOpenClass();
  }
  function closeAdminModal() {
    var modal = document.getElementById('adminModalOverlay');
    if (modal) modal.classList.remove('open');
    toggleModalOpenClass();
  }
  function initAdminModal() {
    var closeBtn = document.getElementById('adminModalClose');
    if (closeBtn) closeBtn.addEventListener('click', closeAdminModal);
    var overlay = document.getElementById('adminModalOverlay');
    if (overlay) {
      overlay.addEventListener('click', function(e) { if (e.target === this) closeAdminModal(); });
    }
  }

  function renderAdminListings() {
    var wrap = document.getElementById('adminListingsWrap');
    if (!wrap) return;
    var listings = getListings().slice().sort(function(a, b) { return b.createdAt - a.createdAt; });
    if (!listings.length) {
      wrap.innerHTML = '<div class="my-listings-empty">No community listings have been published yet.</div>';
      return;
    }
    wrap.innerHTML = listings.map(function(l) {
      var status = listingStatus(l);
      var badgeClass = l.featured && status.key !== 'expired' ? 'featured' : status.key;
      var badgeLabel = l.featured && status.key !== 'expired' ? 'Featured · ' + status.label : status.label;
      return (
        '<div class="my-listing-row" data-id="' + l.id + '">' +
          '<div class="info">' +
            '<h4>' + escapeHtml(l.name) + '</h4>' +
            '<div class="meta">' + escapeHtml(l.location) + ' · ' + aedFull(l.price) + ' · owner: ' + escapeHtml(l.ownerName) + ' (' + escapeHtml(l.ownerPhone) + ')</div>' +
          '</div>' +
          '<span class="community-badge ' + badgeClass + '" style="position:static;">' + badgeLabel + '</span>' +
          '<div class="row-actions">' +
            '<button type="button" class="icon-action-btn" title="View listing" data-admin-view="' + l.id + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg></button>' +
            '<button type="button" class="icon-action-btn" title="' + (l.featured ? 'Unfeature' : 'Feature') + '" data-admin-feature="' + l.id + '"><svg viewBox="0 0 24 24" fill="' + (l.featured ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01z"/></svg></button>' +
            '<button type="button" class="icon-action-btn danger" title="Remove listing" data-admin-remove="' + l.id + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m2 0v14a2 2 0 01-2 2H8a2 2 0 01-2-2V6h12z"/></svg></button>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    wrap.querySelectorAll('[data-admin-view]').forEach(function(btn) {
      btn.addEventListener('click', function() { closeAdminModal(); openCommunityModal(parseInt(btn.getAttribute('data-admin-view'), 10)); });
    });
    wrap.querySelectorAll('[data-admin-feature]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var l = getListing(parseInt(btn.getAttribute('data-admin-feature'), 10));
        if (!l) return;
        l.featured = !l.featured;
        saveListing(l);
        renderAdminListings();
        renderCollection();
      });
    });
    wrap.querySelectorAll('[data-admin-remove]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        if (confirm('Remove this listing from the site entirely?')) {
          deleteListing(parseInt(btn.getAttribute('data-admin-remove'), 10));
          renderAdminListings();
          renderCollection();
        }
      });
    });
  }

  /* ============================================================
     RENDER: MY LISTINGS
  ============================================================ */
  function renderMyListings() {
    var wrap = document.getElementById('myListingsWrap');
    if (!wrap) return;
    var listings = getListings().slice().sort(function(a, b) { return b.createdAt - a.createdAt; });
    if (!listings.length) {
      wrap.innerHTML = '<div class="my-listings-empty">You haven\'t published any villas yet. Switch to "Publish a Villa" to list your first one, free for 5 days.</div>';
      return;
    }
    wrap.innerHTML = listings.map(function(l) {
      var status = listingStatus(l);
      var badgeClass = l.featured && status.key !== 'expired' ? 'featured' : status.key;
      var badgeLabel = l.featured && status.key !== 'expired' ? 'Featured · ' + status.label : status.label;
      return (
        '<div class="my-listing-row" data-id="' + l.id + '">' +
          '<div class="info">' +
            '<h4>' + escapeHtml(l.name) + '</h4>' +
            '<div class="meta">' + escapeHtml(l.location) + ' · ' + aedFull(l.price) + '</div>' +
          '</div>' +
          '<span class="community-badge ' + badgeClass + '" style="position:static;">' + badgeLabel + '</span>' +
          '<div class="row-actions">' +
            '<button type="button" class="icon-action-btn" title="Edit" data-edit="' + l.id + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg></button>' +
            '<button type="button" class="icon-action-btn" title="Boost / Extend" data-boost="' + l.id + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/></svg></button>' +
            '<button type="button" class="icon-action-btn danger" title="Delete" data-delete="' + l.id + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m2 0v14a2 2 0 01-2 2H8a2 2 0 01-2-2V6h12z"/></svg></button>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    wrap.querySelectorAll('[data-edit]').forEach(function(btn) {
      btn.addEventListener('click', function() { enterEditMode(parseInt(btn.getAttribute('data-edit'), 10)); });
    });
    wrap.querySelectorAll('[data-boost]').forEach(function(btn) {
      btn.addEventListener('click', function() { openBoostModal(parseInt(btn.getAttribute('data-boost'), 10)); });
    });
    wrap.querySelectorAll('[data-delete]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        if (confirm('Remove this listing permanently?')) {
          deleteListing(parseInt(btn.getAttribute('data-delete'), 10));
          renderMyListings();
          renderCollection();
        }
      });
    });
  }

  /* ============================================================
     PUBLISH / EDIT FORM
  ============================================================ */
  var editingListingId = null;
  var publishTabIndicator = null;
  var pendingPhotos = [];

  function fileToCompressedDataUrl(file, maxDim, quality) {
    return new Promise(function(resolve, reject) {
      var reader = new FileReader();
      reader.onload = function(e) {
        var img = new Image();
        img.onload = function() {
          var scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          var w = Math.max(1, Math.round(img.width * scale));
          var h = Math.max(1, Math.round(img.height * scale));
          var canvas = document.createElement('canvas');
          canvas.width = w; canvas.height = h;
          var ctx = canvas.getContext('2d');
          if (ctx) ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.onerror = function() { reject(new Error('Could not read image')); };
        img.src = e.target.result;
      };
      reader.onerror = function() { reject(new Error('Could not read file')); };
      reader.readAsDataURL(file);
    });
  }

  function renderPhotoThumbs() {
    var wrap = document.getElementById('pubPhotoThumbs');
    if (!wrap) return;
    wrap.innerHTML = pendingPhotos.map(function(src, i) {
      return (
        '<div class="photo-thumb" data-i="' + i + '">' +
          '<img src="' + src + '" alt="Uploaded villa photo ' + (i + 1) + '">' +
          (i === 0 ? '<div class="cover-tag">Cover</div>' : '') +
          '<button type="button" class="rm" data-remove-photo="' + i + '" aria-label="Remove photo ' + (i + 1) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg></button>' +
        '</div>'
      );
    }).join('');
    wrap.querySelectorAll('[data-remove-photo]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        pendingPhotos.splice(parseInt(btn.getAttribute('data-remove-photo'), 10), 1);
        renderPhotoThumbs();
      });
    });
  }

  function fillPublishForm(l) {
    document.getElementById('pubName').value = l.name;
    document.getElementById('pubLocation').value = l.location;
    document.getElementById('pubPrice').value = l.price;
    document.getElementById('pubBeds').value = l.beds;
    document.getElementById('pubBaths').value = l.baths || '';
    document.getElementById('pubArea').value = l.area || '';
    document.getElementById('pubPool').value = l.hasPool ? '1' : '0';
    document.getElementById('pubDesc').value = l.desc || '';
    document.getElementById('pubOwnerName').value = l.ownerName;
    document.getElementById('pubOwnerPhone').value = l.ownerPhone;
    document.getElementById('pubOwnerEmail').value = l.ownerEmail || '';
    pendingPhotos = (l.images || []).slice();
    renderPhotoThumbs();
  }

  function resetPublishForm() {
    var form = document.getElementById('publishForm');
    if (form) form.reset();
    editingListingId = null;
    pendingPhotos = [];
    renderPhotoThumbs();
    var submitBtn = document.querySelector('#publishForm button[type="submit"]');
    if (submitBtn) {
      submitBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Publish — Free for 5 Days';
    }
  }

  function enterEditMode(id) {
    var l = getListing(id);
    if (!l) return;
    editingListingId = id;
    fillPublishForm(l);
    switchPublishTab('new');
    document.getElementById('publishForm').style.display = 'flex';
    document.getElementById('publishSuccess').style.display = 'none';
    var submitBtn = document.querySelector('#publishForm button[type="submit"]');
    if (submitBtn) submitBtn.innerHTML = 'Save Changes';
  }

  function switchPublishTab(name) {
    document.querySelectorAll('.publish-tab').forEach(function(t) {
      var active = t.getAttribute('data-ptab') === name;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('.publish-panel').forEach(function(p) {
      p.classList.toggle('active', p.getAttribute('data-ppanel') === name);
    });
    if (publishTabIndicator) publishTabIndicator.move();
    if (name === 'mine') renderMyListings();
  }

  function openPublishModal(prefillEditId) {
    if (!getCurrentUser()) {
      openAuthModal(function() { openPublishModal(prefillEditId); });
      return;
    }
    document.getElementById('publishForm').style.display = 'flex';
    document.getElementById('publishSuccess').style.display = 'none';
    document.getElementById('publishModalOverlay').classList.add('open');
    toggleModalOpenClass();
    if (prefillEditId) { enterEditMode(prefillEditId); } else { resetPublishForm(); switchPublishTab('new'); }
  }
  function closePublishModal() {
    var modal = document.getElementById('publishModalOverlay');
    if (modal) modal.classList.remove('open');
    toggleModalOpenClass();
  }

  function initPublishModal() {
    publishTabIndicator = initSlideIndicator(document.querySelector('.publish-tabs'), '.publish-tab', { shape: 'underline' });
    ['publishBtn', 'publishMobileBtn', 'communityPublishBtn'].forEach(function(id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('click', function() { closeMenu(); openPublishModal(); });
    });
    var closeBtn = document.getElementById('publishModalClose');
    if (closeBtn) closeBtn.addEventListener('click', closePublishModal);
    var overlay = document.getElementById('publishModalOverlay');
    if (overlay) {
      overlay.addEventListener('click', function(e) { if (e.target === this) closePublishModal(); });
    }

    document.querySelectorAll('.publish-tab').forEach(function(tab) {
      tab.addEventListener('click', function() { switchPublishTab(tab.getAttribute('data-ptab')); });
    });

    var photosInput = document.getElementById('pubPhotos');
    if (photosInput) {
      photosInput.addEventListener('change', function(e) {
        var files = Array.prototype.slice.call(e.target.files || []).slice(0, 6 - pendingPhotos.length);
        Promise.all(files.map(function(f) { return fileToCompressedDataUrl(f, 1280, 0.72).catch(function() { return null; }); }))
          .then(function(results) {
            results.forEach(function(src) { if (src) pendingPhotos.push(src); });
            pendingPhotos = pendingPhotos.slice(0, 6);
            renderPhotoThumbs();
          });
        e.target.value = '';
      });
    }

    var publishForm = document.getElementById('publishForm');
    if (publishForm) {
      publishForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var user = getCurrentUser();
        if (!user) { openAuthModal(function() {}); return; }

        var name = document.getElementById('pubName').value.trim();
        var location = document.getElementById('pubLocation').value.trim();
        var price = parseInt(document.getElementById('pubPrice').value, 10) || 0;
        var beds = parseInt(document.getElementById('pubBeds').value, 10) || 0;
        var baths = parseInt(document.getElementById('pubBaths').value, 10) || 0;
        var area = parseInt(document.getElementById('pubArea').value, 10) || 0;
        var hasPool = document.getElementById('pubPool').value === '1';
        var desc = document.getElementById('pubDesc').value.trim();
        var ownerName = document.getElementById('pubOwnerName').value.trim();
        var ownerPhone = document.getElementById('pubOwnerPhone').value.trim();
        var ownerEmail = document.getElementById('pubOwnerEmail').value.trim();
        var images = pendingPhotos.slice();

        if (editingListingId) {
          var existing = getListing(editingListingId);
          if (existing) {
            existing.name = name; existing.location = location; existing.price = price;
            existing.beds = beds; existing.baths = baths; existing.area = area; existing.hasPool = hasPool;
            existing.desc = desc; existing.images = images;
            existing.ownerName = ownerName; existing.ownerPhone = ownerPhone; existing.ownerEmail = ownerEmail;
            saveListing(existing);
          }
        } else {
          var now = Date.now();
          saveListing({
            id: now,
            name: name, location: location, price: price, beds: beds, baths: baths, area: area, hasPool: hasPool, desc: desc,
            images: images,
            ownerName: ownerName, ownerPhone: ownerPhone, ownerEmail: ownerEmail,
            ownerUserId: user.id,
            createdAt: now, expiresAt: now + FREE_DAYS * DAY_MS,
            featured: false, messages: [], feedback: []
          });
        }

        renderCollection();
        document.getElementById('publishForm').style.display = 'none';
        document.getElementById('publishSuccess').style.display = 'block';
        document.getElementById('publishSuccess').querySelector('h4').textContent = editingListingId ? 'Saved.' : 'Published.';
        document.getElementById('publishSuccess').querySelector('p').textContent = editingListingId
          ? 'Your changes are live in the collection above.'
          : 'Your villa is now live in the collection above, free for the next 5 days. Manage it any time from "My Listings."';
        editingListingId = null;
      });
    }
  }

  /* ============================================================
     COMMUNITY LISTING DETAIL (FIXED)
  ============================================================ */
  var currentCommunityId = null;
  var selectedFeedbackStars = 0;
  var communityTabIndicator = null;

  function specFactsHtml(l) {
    return (
      '<div class="pm-fact"><div class="k">Bedrooms</div><div class="v">' + escapeHtml(l.beds) + '</div></div>' +
      (l.baths ? '<div class="pm-fact"><div class="k">Bathrooms</div><div class="v">' + escapeHtml(l.baths) + '</div></div>' : '') +
      (l.area ? '<div class="pm-fact"><div class="k">Area</div><div class="v">' + escapeHtml(l.area) + ' m²</div></div>' : '') +
      '<div class="pm-fact"><div class="k">Pool</div><div class="v">' + (l.hasPool ? 'Private pool' : 'None') + '</div></div>' +
      '<div class="pm-fact"><div class="k">Location</div><div class="v">' + escapeHtml(l.location) + '</div></div>' +
      '<div class="pm-fact"><div class="k">Listed</div><div class="v">' + new Date(l.createdAt).toLocaleDateString() + '</div></div>'
    );
  }

  function renderMsgThread(l) {
    var thread = document.getElementById('cmMsgThread');
    if (!thread) return;
    if (!l.messages || !l.messages.length) {
      thread.innerHTML = '<div class="msg-empty">No messages yet. Send the owner a note below — saved privately in session.</div>';
      return;
    }
    thread.innerHTML = l.messages.map(function(m) {
      return '<div class="msg-bubble"><div class="who">' + escapeHtml(m.name) + ' · ' + new Date(m.at).toLocaleString() + '</div>' + escapeHtml(m.text) + '</div>';
    }).join('');
    thread.scrollTop = thread.scrollHeight;
  }

  function starsHtml(count, filled) {
    var s = '';
    for (var i = 1; i <= count; i++) {
      s += '<svg viewBox="0 0 24 24" fill="currentColor" class="' + (i <= filled ? 'on' : '') + '" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01z"/></svg>';
    }
    return s;
  }

  function renderFeedbackList(l) {
    var list = document.getElementById('cmFeedbackList');
    if (!list) return;
    if (!l.feedback || !l.feedback.length) {
      list.innerHTML = '<div class="feedback-empty">No feedback yet on this listing. Be the first to leave a review.</div>';
      return;
    }
    list.innerHTML = l.feedback.slice().reverse().map(function(f) {
      return (
        '<div class="feedback-item">' +
          '<div class="top-row"><span class="name">' + escapeHtml(f.name) + '</span><span class="date">' + new Date(f.at).toLocaleDateString() + '</span></div>' +
          '<div class="stars" style="margin-bottom:8px;">' + starsHtml(5, f.rating) + '</div>' +
          '<p>' + escapeHtml(f.text) + '</p>' +
        '</div>'
      );
    }).join('');
  }

  function openCommunityModal(id) {
    var l = getListing(id);
    if (!l) return;
    currentCommunityId = id;
    var status = listingStatus(l);

    document.getElementById('cmName').textContent = l.name;
    document.getElementById('cmLoc').textContent = l.location;
    document.getElementById('cmPrice').textContent = aedFull(l.price);
    document.getElementById('cmFacts').innerHTML = specFactsHtml(l);
    document.getElementById('cmDesc').textContent = l.desc || 'No description provided by the owner yet.';
    document.getElementById('cmOwnerName').textContent = l.ownerName;
    var badge = document.getElementById('cmStatusBadge');
    badge.className = 'community-badge ' + (l.featured && status.key !== 'expired' ? 'featured' : status.key);
    badge.textContent = l.featured && status.key !== 'expired' ? 'Featured · ' + status.label : status.label;

    document.getElementById('cmCallBtn').href = 'tel:' + l.ownerPhone.replace(/\s+/g, '');
    document.getElementById('cmEmailBtn').href = l.ownerEmail
      ? 'mailto:' + l.ownerEmail + '?subject=' + encodeURIComponent('Enquiry about ' + l.name) + '&body=' + encodeURIComponent("Hi " + l.ownerName + ",\n\nI'm interested in " + l.name + " in " + l.location + ". Could we arrange a viewing?\n")
      : 'mailto:';
    document.getElementById('cmEmailBtn').style.opacity = l.ownerEmail ? '1' : '.5';
    document.getElementById('cmEmailBtn').style.pointerEvents = l.ownerEmail ? 'auto' : 'none';

    renderMsgThread(l);
    renderFeedbackList(l);
    selectedFeedbackStars = 0;
    document.querySelectorAll('#fbStars .star-btn').forEach(function(s) { s.classList.remove('on'); });
    document.getElementById('cmFeedbackForm').reset();
    document.getElementById('cmMsgForm').reset();

    // Fix: Explicitly initialize first tab (Details) as active
    document.querySelectorAll('#communityModalOverlay .pm-tab').forEach(function(t, i) {
      var active = i === 0;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('#communityModalOverlay .pm-panel').forEach(function(p, i) {
      p.classList.toggle('active', i === 0);
    });
    if (communityTabIndicator) communityTabIndicator.move();

    document.getElementById('communityModalOverlay').classList.add('open');
    toggleModalOpenClass();
  }

  function closeCommunityModal() {
    var modal = document.getElementById('communityModalOverlay');
    if (modal) modal.classList.remove('open');
    toggleModalOpenClass();
    currentCommunityId = null;
  }

  function initCommunityModal() {
    communityTabIndicator = initSlideIndicator(document.querySelector('#communityModalOverlay .pm-tabs'), '.pm-tab', { shape: 'underline' });
    var closeBtn = document.getElementById('communityModalClose');
    if (closeBtn) closeBtn.addEventListener('click', closeCommunityModal);
    var overlay = document.getElementById('communityModalOverlay');
    if (overlay) {
      overlay.addEventListener('click', function(e) { if (e.target === this) closeCommunityModal(); });
    }

    document.querySelectorAll('#communityModalOverlay .pm-tab').forEach(function(tab) {
      tab.addEventListener('click', function() {
        var name = tab.getAttribute('data-ctab');
        document.querySelectorAll('#communityModalOverlay .pm-tab').forEach(function(t) {
          var active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        document.querySelectorAll('#communityModalOverlay .pm-panel').forEach(function(p) {
          p.classList.toggle('active', p.getAttribute('data-cpanel') === name);
        });
        if (communityTabIndicator) communityTabIndicator.move();
      });
    });

    var msgForm = document.getElementById('cmMsgForm');
    if (msgForm) {
      msgForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var l = getListing(currentCommunityId);
        if (!l) return;
        var name = document.getElementById('cmMsgName').value.trim();
        var text = document.getElementById('cmMsgText').value.trim();
        if (!name || !text) return;
        l.messages = l.messages || [];
        l.messages.push({ name: name, text: text, at: Date.now() });
        saveListing(l);
        renderMsgThread(l);
        document.getElementById('cmMsgText').value = '';
        showToast('Message sent to ' + l.ownerName + '.');
      });
    }

    document.querySelectorAll('#fbStars .star-btn').forEach(function(star) {
      star.addEventListener('click', function() {
        selectedFeedbackStars = parseInt(star.getAttribute('data-star'), 10);
        document.querySelectorAll('#fbStars .star-btn').forEach(function(s) {
          s.classList.toggle('on', parseInt(s.getAttribute('data-star'), 10) <= selectedFeedbackStars);
        });
      });
    });

    var feedbackForm = document.getElementById('cmFeedbackForm');
    if (feedbackForm) {
      feedbackForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var l = getListing(currentCommunityId);
        if (!l) return;
        var name = document.getElementById('fbName').value.trim();
        var text = document.getElementById('fbText').value.trim();
        if (!name || !text) return;
        l.feedback = l.feedback || [];
        l.feedback.push({ name: name, text: text, rating: selectedFeedbackStars || 5, at: Date.now() });
        saveListing(l);
        renderFeedbackList(l);
        feedbackForm.reset();
        selectedFeedbackStars = 0;
        document.querySelectorAll('#fbStars .star-btn').forEach(function(s) { s.classList.remove('on'); });
        showToast('Feedback posted — visible to community.');
      });
    }
  }

  /* ============================================================
     BOOST / SIMULATED PAYMENT MODAL
  ============================================================ */
  var boostingListingId = null;
  var selectedBoostOption = null;

  function openBoostModal(id) {
    var l = getListing(id);
    if (!l) return;
    boostingListingId = id;
    document.getElementById('boostVillaName').textContent = l.name;
    document.getElementById('boostForm').style.display = 'flex';
    document.getElementById('boostSuccess').style.display = 'none';
    document.getElementById('boostForm').reset();
    var options = document.querySelectorAll('.boost-option');
    options.forEach(function(o, i) {
      var active = i === 0;
      o.classList.toggle('active', active);
      o.setAttribute('aria-checked', active ? 'true' : 'false');
    });
    selectedBoostOption = options[0];
    document.getElementById('boostPayAmount').textContent = 'AED ' + options[0].getAttribute('data-price');
    document.getElementById('boostModalOverlay').classList.add('open');
    toggleModalOpenClass();
  }
  function closeBoostModal() {
    var modal = document.getElementById('boostModalOverlay');
    if (modal) modal.classList.remove('open');
    toggleModalOpenClass();
    boostingListingId = null;
  }

  function initBoostModal() {
    var closeBtn = document.getElementById('boostModalClose');
    if (closeBtn) closeBtn.addEventListener('click', closeBoostModal);
    var overlay = document.getElementById('boostModalOverlay');
    if (overlay) {
      overlay.addEventListener('click', function(e) { if (e.target === this) closeBoostModal(); });
    }

    document.querySelectorAll('.boost-option').forEach(function(opt) {
      opt.addEventListener('click', function() {
        document.querySelectorAll('.boost-option').forEach(function(o) {
          o.classList.remove('active');
          o.setAttribute('aria-checked', 'false');
        });
        opt.classList.add('active');
        opt.setAttribute('aria-checked', 'true');
        selectedBoostOption = opt;
        document.getElementById('boostPayAmount').textContent = 'AED ' + opt.getAttribute('data-price');
      });
    });

    var cardNum = document.getElementById('cardNumber');
    if (cardNum) {
      cardNum.addEventListener('input', function() {
        this.value = this.value.replace(/[^\d]/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
      });
    }
    var cardExp = document.getElementById('cardExpiry');
    if (cardExp) {
      cardExp.addEventListener('input', function() {
        var v = this.value.replace(/[^\d]/g, '').slice(0, 4);
        this.value = v.length > 2 ? v.slice(0, 2) + '/' + v.slice(2) : v;
      });
    }
    var cardCvv = document.getElementById('cardCvv');
    if (cardCvv) {
      cardCvv.addEventListener('input', function() {
        this.value = this.value.replace(/[^\d]/g, '').slice(0, 4);
      });
    }

    var boostForm = document.getElementById('boostForm');
    if (boostForm) {
      boostForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var l = getListing(boostingListingId);
        if (!l || !selectedBoostOption) return;
        var days = parseInt(selectedBoostOption.getAttribute('data-days'), 10);
        var featured = selectedBoostOption.getAttribute('data-featured') === '1';
        var base = Math.max(l.expiresAt, Date.now());
        l.expiresAt = base + days * DAY_MS;
        if (featured) l.featured = true;
        saveListing(l);

        document.getElementById('boostForm').style.display = 'none';
        document.getElementById('boostSuccess').style.display = 'block';
        renderCollection();
        renderMyListings();
        showToast(l.name + ' boosted — now live ' + days + ' more days.');
      });
    }
  }

  function refreshExpiryBadgesOnly() {
    document.querySelectorAll('#collectionGrid .villa-card[data-community]').forEach(function(card) {
      var l = getListing(parseInt(card.getAttribute('data-id'), 10));
      if (!l || listingStatus(l).key === 'expired') {
        card.style.transition = 'opacity .5s ease, transform .5s ease';
        card.style.opacity = '0';
        card.style.transform = 'scale(.94)';
        setTimeout(function() { card.remove(); applyFilters(); }, 500);
      }
    });
    var pubModal = document.getElementById('publishModalOverlay');
    if (pubModal && pubModal.classList.contains('open')) renderMyListings();
    var adminModal = document.getElementById('adminModalOverlay');
    if (adminModal && adminModal.classList.contains('open')) renderAdminListings();
  }

  /* ============================================================
     CURRENCY TOGGLE
  ============================================================ */
  function refreshCurrencyDependentUI() {
    document.querySelectorAll('.villa-price.price-el').forEach(function(el) {
      var price = parseInt(el.getAttribute('data-price'), 10);
      var sub = el.querySelector('.sub');
      el.childNodes[0].nodeValue = aedToDisplay(price);
      if (sub) el.appendChild(sub);
    });
    document.querySelectorAll('[data-bento-price]').forEach(function(el) {
      el.textContent = aedToDisplay(parseInt(el.getAttribute('data-bento-price'), 10));
    });
    var readout = document.getElementById('priceReadout');
    if (readout) readout.textContent = aedToDisplay(activeMaxPrice);
    if (document.getElementById('propertyModalOverlay').classList.contains('open') && currentPropertyId) {
      var p = PROPERTIES.find(function(x) { return x.id === currentPropertyId; });
      if (p) document.getElementById('pmPrice').textContent = aedFull(p.price);
    }
    if (document.getElementById('savedModalOverlay').classList.contains('open')) renderSavedList();
    refreshCalculator();
  }

  function initCurrencyToggle() {
    var toggleIndicators = [];
    document.querySelectorAll('.currency-toggle').forEach(function(group) {
      toggleIndicators.push(initSlideIndicator(group, 'button'));
    });
    document.querySelectorAll('.currency-toggle button').forEach(function(btn) {
      btn.addEventListener('click', function() {
        currentCurrency = btn.getAttribute('data-currency');
        document.querySelectorAll('.currency-toggle button').forEach(function(b) {
          var active = b.getAttribute('data-currency') === currentCurrency;
          b.classList.toggle('active', active);
          b.setAttribute('aria-checked', active ? 'true' : 'false');
        });
        toggleIndicators.forEach(function(ind) { if (ind) ind.move(); });
        refreshCurrencyDependentUI();
      });
    });
  }

  /* ============================================================
     MORTGAGE CALCULATOR
  ============================================================ */
  function refreshCalculator() {
    var priceInput = document.getElementById('calcPrice');
    var downInput = document.getElementById('calcDown');
    var rateInput = document.getElementById('calcRate');
    var tenureInput = document.getElementById('calcTenure');
    if (!priceInput || !downInput || !rateInput || !tenureInput) return;

    var price = parseInt(priceInput.value, 10);
    var downPct = parseFloat(downInput.value);
    var rate = parseFloat(rateInput.value);
    var tenure = parseInt(tenureInput.value, 10);

    document.getElementById('calcPriceVal').textContent = aedFull(price);
    document.getElementById('calcDownVal').textContent = downPct + '%';
    document.getElementById('calcRateVal').textContent = rate.toFixed(1) + '%';
    document.getElementById('calcTenureVal').textContent = tenure + ' years';

    var loanAmount = price * (1 - downPct / 100);
    var monthlyRate = (rate / 100) / 12;
    var numPayments = tenure * 12;
    var monthly = monthlyRate === 0 ? loanAmount / numPayments :
      loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);

    var yieldRate = 0.058;
    var annualRental = price * yieldRate;
    var roi = (annualRental / price) * 100;

    document.getElementById('calcMonthly').textContent = aedFull(monthly);
    document.getElementById('calcLoanNote').textContent = 'Loan amount ' + aedFull(loanAmount) + ' over ' + tenure + ' years';
    document.getElementById('calcRental').textContent = aedFull(annualRental);
    document.getElementById('calcRoi').textContent = roi.toFixed(1) + '%';
  }

  function initCalculator() {
    ['calcPrice', 'calcDown', 'calcRate', 'calcTenure'].forEach(function(id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('input', refreshCalculator);
    });
    refreshCalculator();
  }

  /* ============================================================
     MOBILE MENU
  ============================================================ */
  var burger = document.getElementById('burgerBtn');
  var mobileMenu = document.getElementById('mobileMenu');
  var scrim = document.getElementById('menuScrim');
  function closeMenu() {
    if (burger) { burger.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
    if (mobileMenu) mobileMenu.classList.remove('open');
    if (scrim) scrim.classList.remove('open');
  }
  if (burger && mobileMenu && scrim) {
    burger.addEventListener('click', function() {
      var isOpen = mobileMenu.classList.contains('open');
      if (isOpen) { closeMenu(); } else {
        burger.classList.add('open');
        burger.setAttribute('aria-expanded', 'true');
        mobileMenu.classList.add('open');
        scrim.classList.add('open');
      }
    });
    scrim.addEventListener('click', closeMenu);
    mobileMenu.querySelectorAll('a').forEach(function(a) {
      a.addEventListener('click', function() { if (a.id !== 'savedLinkMobile') closeMenu(); });
    });
  }

  /* ============================================================
     HERO GLOW INTERACTION
  ============================================================ */
  (function() {
    var heroSection = document.getElementById('heroSection');
    var glow = document.getElementById('heroGlow');
    if (heroSection && glow && window.matchMedia('(hover:hover)').matches) {
      heroSection.addEventListener('mousemove', function(e) {
        var rect = heroSection.getBoundingClientRect();
        glow.style.left = (e.clientX - rect.left) + 'px';
        glow.style.top = (e.clientY - rect.top) + 'px';
        glow.classList.add('active');
      });
      heroSection.addEventListener('mouseleave', function() { glow.classList.remove('active'); });
    }
  })();

  /* ============================================================
     STARFIELD
  ============================================================ */
  (function() {
    var field = document.getElementById('starfield');
    if (!field) return;
    var count = window.innerWidth < 640 ? 45 : 90;
    var sizes = ['sm', 'sm', 'sm', 'md', 'md', 'lg'];
    for (var i = 0; i < count; i++) {
      var s = document.createElement('span');
      var size = sizes[Math.floor(Math.random() * sizes.length)];
      s.className = 'star ' + size;
      s.style.top = (Math.random() * 100) + '%';
      s.style.left = (Math.random() * 100) + '%';
      s.style.animationDuration = (3 + Math.random() * 4).toFixed(2) + 's';
      s.style.animationDelay = (Math.random() * 5).toFixed(2) + 's';
      field.appendChild(s);
    }
  })();

  /* ============================================================
     FAQ ACCORDION
  ============================================================ */
  document.querySelectorAll('.faq-item').forEach(function(item) {
    var btn = item.querySelector('.faq-q');
    if (!btn) return;
    btn.addEventListener('click', function() {
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function(i) {
        i.classList.remove('open');
        var b = i.querySelector('.faq-q');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ============================================================
     BUDGET PILLS (Contact Form)
  ============================================================ */
  document.querySelectorAll('.budget-pill').forEach(function(pill) {
    pill.addEventListener('click', function() {
      document.querySelectorAll('.budget-pill').forEach(function(p) {
        p.classList.remove('active');
        p.setAttribute('aria-checked', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-checked', 'true');
    });
  });

  /* ============================================================
     CONTACT FORM SUCCESS STATE
  ============================================================ */
  var viewingForm = document.getElementById('viewingForm');
  var successState = document.getElementById('formSuccess');
  if (viewingForm && successState) {
    viewingForm.addEventListener('submit', function(e) {
      e.preventDefault();
      viewingForm.style.display = 'none';
      successState.style.display = 'block';
    });
  }

  /* ============================================================
     ANIMATED COUNTERS
  ============================================================ */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function animateCounter(el) {
    var target = parseFloat(el.dataset.target);
    var decimals = parseInt(el.dataset.decimals || '0', 10);
    var suffix = el.dataset.suffix || '';
    var duration = parseInt(el.dataset.duration || '1400', 10);
    if (reduceMotion) { el.textContent = target.toFixed(decimals) + suffix; return; }
    var startTime = null;
    function step(ts) {
      if (startTime === null) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = target * eased;
      el.textContent = current.toFixed(decimals) + suffix;
      if (progress < 1) { requestAnimationFrame(step); } else { el.textContent = target.toFixed(decimals) + suffix; }
    }
    requestAnimationFrame(step);
  }

  function initCounters() {
    var counters = document.querySelectorAll('.counter');
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) { animateCounter(entry.target); observer.unobserve(entry.target); }
        });
      }, { threshold: 0.4 });
      counters.forEach(function(el) { observer.observe(el); });
    } else {
      counters.forEach(function(el) { animateCounter(el); });
    }
  }

  /* ============================================================
     SCROLL REVEAL
  ============================================================ */
  function initReveal() {
    var els = document.querySelectorAll('.reveal:not(.visible)');
    if ('IntersectionObserver' in window) {
      var revealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
        });
      }, { threshold: 0.15 });
      els.forEach(function(el) { revealObserver.observe(el); });
    } else {
      els.forEach(function(el) { el.classList.add('visible'); });
    }
  }

  /* ============================================================
     INITIALIZATION
  ============================================================ */
  renderCollection();
  initFilterBar();
  applyFilters();
  refreshCurrencyDependentUI();
  initPropertyModal();
  initVipModal();
  initSavedModal();
  initCurrencyToggle();
  initCalculator();
  updateSavedBadge();
  initCounters();
  initReveal();

  initPublishModal();
  initCommunityModal();
  initBoostModal();
  initAuthModal();
  initAdminModal();
  updateAuthUI();
  setInterval(refreshExpiryBadgesOnly, 60000);

})();
