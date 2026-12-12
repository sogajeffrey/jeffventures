/* JeffVentures network nav — one shared bar for every *.jeffventures.org site.
 *
 * Sites include this file only (one line, before </head>):
 *   <script src="https://jeffventures.org/nav.js" defer></script>
 *
 * It loads https://jeffventures.org/nav.css and injects the bar as the first
 * element of <body>, highlighting the current site from window.location.
 * No frameworks, no fetch, no dependencies. Safe to include twice (no-op).
 */
(function () {
  'use strict';

  var NAV_ID = 'jv-nav';
  var CSS_URL = 'https://jeffventures.org/nav.css';

  var HOST_TO_KEY = {
    'jeffventures.org': 'home',
    'www.jeffventures.org': 'home',
    'videos.jeffventures.org': 'videos',
    'shows.jeffventures.org': 'shows',
    'parks.jeffventures.org': 'parks',
    'jeffeats.jeffventures.org': 'jeffeats',
    'tahoe.jeffventures.org': 'tahoe',
    'utah.jeffventures.org': 'utah',
    'colorado.jeffventures.org': 'colorado',
    'canada.jeffventures.org': 'canada',
    'japan.jeffventures.org': 'japan',
    'icecoast.jeffventures.org': 'icecoast',
    'passes.jeffventures.org': 'passes'
  };

  // Order is the order shown. { group } renders the "Ski" label + divider.
  var LINKS = [
    { key: 'videos', label: 'Videos', href: 'https://videos.jeffventures.org' },
    { key: 'shows', label: 'Shows', href: 'https://shows.jeffventures.org' },
    { key: 'parks', label: 'Parks', href: 'https://parks.jeffventures.org' },
    { key: 'jeffeats', label: 'Food', href: 'https://jeffeats.jeffventures.org' },
    { group: 'Ski' },
    { key: 'tahoe', label: 'Tahoe', href: 'https://tahoe.jeffventures.org' },
    { key: 'utah', label: 'Utah', href: 'https://utah.jeffventures.org' },
    { key: 'colorado', label: 'Colorado', href: 'https://colorado.jeffventures.org' },
    { key: 'canada', label: 'Canada', href: 'https://canada.jeffventures.org' },
    { key: 'japan', label: 'Japan', href: 'https://japan.jeffventures.org' },
    { key: 'icecoast', label: 'Ice Coast', href: 'https://icecoast.jeffventures.org' },
    { key: 'passes', label: 'Passes', href: 'https://passes.jeffventures.org' }
  ];

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function build() {
    if (document.getElementById(NAV_ID)) return;

    var current = HOST_TO_KEY[(window.location.hostname || '').toLowerCase()] || '';

    var html = '<div class="jv-nav-in">' +
      '<a class="jv-brand" href="https://jeffventures.org" title="JeffVentures — Home"' +
      (current === 'home' ? ' aria-current="page"' : '') + '>' +
      '<span class="jv-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 4.5v15l13-7.5z"/></svg></span>' +
      'Jeff<em>Ventures</em></a>';

    for (var i = 0; i < LINKS.length; i++) {
      var item = LINKS[i];
      if (item.group) {
        html += '<span class="jv-sep" aria-hidden="true"></span>' +
          '<span class="jv-label">' + esc(item.group) + '</span>';
        continue;
      }
      html += '<a class="jv-link" href="' + esc(item.href) + '"' +
        (item.key === current ? ' aria-current="page"' : '') + '>' +
        esc(item.label) + '</a>';
    }
    html += '</div>';

    var nav = document.createElement('nav');
    nav.id = NAV_ID;
    nav.setAttribute('aria-label', 'JeffVentures sites');
    nav.innerHTML = html;

    if (!document.querySelector('link[href="' + CSS_URL + '"]')) {
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = CSS_URL;
      document.head.appendChild(link);
    }

    document.body.insertBefore(nav, document.body.firstChild);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
