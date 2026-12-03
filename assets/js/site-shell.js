(function () {
  'use strict';
  var page = window.location.pathname.split('/').pop() || 'index.html';
  if (page === 'seminars-archive.html') page = 'seminars.html';
  var navItems = [
    { href: 'about.html', label: 'About' },
    { href: 'sponsors.html', label: 'Sponsors' },
    { href: 'contact.html', label: 'Contact' },
    { href: 'https://www.amp26.com/', label: "Conference '26", external: true },
    { href: 'seminars.html', label: 'Seminars' },
    { href: 'seminars.html#termcard', label: 'Termcard', className: 'nav-item-termcard' }
  ];
  function navigation() {
    return navItems.map(function (item) {
      var external = item.external ? ' target="_blank" rel="noopener noreferrer"' : '';
      var current = !item.external && item.href.split('#')[0] === page ? ' aria-current="page"' : '';
      var className = item.className ? ' ' + item.className : '';
      return '<a class="nav-item' + className + '" href="' + item.href + '"' + external + current + '>' + item.label + '</a>';
    }).join('');
  }
  function renderHeader() {
    var existingHeader = document.querySelector('.site-header');
    if (existingHeader) existingHeader.remove();
    var header = document.createElement('header');
    header.className = 'site-header';
    header.innerHTML = '<div class="wrapper"><a class="home-link" href="index.html" aria-label="Oxford SIAM Student Chapter home"><svg class="home-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg></a><nav class="site-nav" aria-label="Primary navigation"><input type="checkbox" id="nav-trigger" aria-label="Toggle navigation" /><label for="nav-trigger"><span class="menu-icon" aria-hidden="true"></span></label><div class="nav-items">' + navigation() + '</div></nav><div class="header-social" aria-label="Social media"><a href="https://www.instagram.com/oxfordsiamsc/" target="_blank" rel="noopener noreferrer" aria-label="Instagram: @oxfordsiamsc"><i class="fa-brands fa-instagram" aria-hidden="true"></i></a><a href="https://www.linkedin.com/company/oxfordsiamsc/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn: Oxford SIAM Student Chapter"><i class="fa-brands fa-linkedin" aria-hidden="true"></i></a></div></div>';
    document.body.insertBefore(header, document.body.firstChild);
  }
  function renderFooter() {
    var existingFooter = document.querySelector('.site-footer');
    if (existingFooter) existingFooter.remove();
    var footer = document.createElement('footer');
    footer.className = 'site-footer h-card';
    footer.innerHTML = '<data class="u-url" value="/"></data><div class="wrapper"><div class="footer-col-wrapper"><div class="footer-col"><img src="assets/images/sponsors/SIAM_student.png" alt="SIAM student chapter logo"></div><div class="footer-col"><p>The University of Oxford SIAM Student Chapter is a fast-growing society devoted to facilitating engagement between the University of Oxford’s international applied mathematics community and industry through conferences, workshops, competitions, prizes and other events.</p><div class="footer-social"><span>Follow the Chapter</span><a href="https://www.instagram.com/oxfordsiamsc/" target="_blank" rel="noopener noreferrer" aria-label="Instagram: @oxfordsiamsc"><i class="fa-brands fa-instagram" aria-hidden="true"></i></a><a href="https://www.linkedin.com/company/oxfordsiamsc/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn: Oxford SIAM Student Chapter"><i class="fa-brands fa-linkedin" aria-hidden="true"></i></a></div></div></div></div>';
    document.body.appendChild(footer);
  }
  function setupScrollReveals() {
    var targets = document.querySelectorAll('.committee, .social-follow, .sponsor, .post-header, .post-content > h2');
    if (!targets.length || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.documentElement.classList.add('motion-ready');
    targets.forEach(function (target, index) {
      target.classList.add('reveal-on-scroll');
      target.style.setProperty('--reveal-order', String(index % 4));
    });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    targets.forEach(function (target) { observer.observe(target); });
  }
  // Seasonal theme: on automatically from 1 December to 6 January.
  // Force it with ?theme=christmas, switch it off with ?theme=none.
  function christmasSeason() {
    var forced = (window.location.search.match(/[?&]theme=([a-z]+)/) || [])[1];
    if (forced) return forced === 'christmas';
    var now = new Date();
    return now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 6);
  }
  var christmas = christmasSeason();
  if (christmas) document.documentElement.classList.add('theme-christmas');
  function setupChristmas() {
    if (!christmas) return;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', '#7a1212');
    var header = document.querySelector('.site-header');
    if (header) {
      var lights = document.createElement('div');
      lights.className = 'xmas-lights';
      lights.setAttribute('aria-hidden', 'true');
      for (var i = 0; i < 48; i++) lights.appendChild(document.createElement('span'));
      header.appendChild(lights);
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var snow = document.createElement('div');
    snow.className = 'xmas-snow';
    snow.setAttribute('aria-hidden', 'true');
    var flakes = ['❄', '❅', '•', '❆'];
    for (var j = 0; j < 36; j++) {
      var f = document.createElement('span');
      f.textContent = flakes[j % flakes.length];
      f.style.left = (Math.random() * 100) + 'vw';
      f.style.fontSize = (0.6 + Math.random() * 0.9) + 'rem';
      f.style.opacity = String(0.35 + Math.random() * 0.5);
      f.style.animationDuration = (9 + Math.random() * 12) + 's, ' + (3 + Math.random() * 3) + 's';
      f.style.animationDelay = (-Math.random() * 20) + 's, ' + (-Math.random() * 5) + 's';
      snow.appendChild(f);
    }
    document.body.appendChild(snow);
  }
  document.addEventListener('DOMContentLoaded', function () {
    renderHeader();
    renderFooter();
    setupScrollReveals();
    setupChristmas();
  });
}());
