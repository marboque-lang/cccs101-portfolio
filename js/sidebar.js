/* sidebar.js: collapse button, and the Pinned / Recents lists built from saved data. */
(function (root) {
  'use strict';
  var doc = root.document;
  var store = root.Portfolio.store;
  doc.documentElement.classList.add('js');

  var ICONS = {
    lines: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    flow: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/><path d="M7 10v4h7"/>',
    net: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8 11l8-4M8 13l8 4"/>',
    file: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/>',
    term: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10l3 2-3 2M12 15h5"/>'
  };
  var SVG_NS = 'http://www.w3.org/2000/svg';

  function icon(name) {
    var svg = doc.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.innerHTML = ICONS[name] || ICONS.file;
    return svg;
  }

  function projectIcon(p) {
    if (p.id === 'fare-log') { return 'lines'; }
    if (p.id === 'challenge') { return 'clock'; }
    return 'file';
  }

  function row(href, label, iconName) {
    var li = doc.createElement('li');
    var a = doc.createElement('a');
    var span = doc.createElement('span');
    a.className = 'row';
    a.href = href;
    span.textContent = label;
    a.appendChild(icon(iconName));
    a.appendChild(span);
    li.appendChild(a);
    return li;
  }

  function emptyRow(text) {
    var li = doc.createElement('li');
    li.className = 'empty-row';
    li.textContent = text;
    return li;
  }

  var STATIC_RECENTS = [
    { href: 'projects.html#parapo', label: 'ParaPo fare log (Systems CLI)', icon: 'term' },
    { href: 'projects.html#max-flowchart', label: 'Largest of three: flowchart', icon: 'flow' },
    { href: 'projects.html#twos-complement', label: 'Two’s complement diagram', icon: 'net' }
  ];

  function renderSidebar() {
    var pinnedList = doc.getElementById('pinned-list');
    var recentList = doc.getElementById('recent-list');
    if (pinnedList) {
      pinnedList.textContent = '';
      var pinned = store.pinned();
      if (!pinned.length) { pinnedList.appendChild(emptyRow('Nothing pinned yet')); }
      pinned.forEach(function (p) { pinnedList.appendChild(row('projects.html#proj-' + p.id, p.title, projectIcon(p))); });
    }
    if (recentList) {
      recentList.textContent = '';
      var items = store.custom().slice().reverse().slice(0, 2).map(function (p) {
        return { href: 'projects.html#proj-' + p.id, label: p.title, icon: 'file' };
      }).concat(STATIC_RECENTS);
      items.slice(0, 4).forEach(function (r) { recentList.appendChild(row(r.href, r.label, r.icon)); });
    }
  }

  /* Home page: the "Pinned work" cards */
  function renderHomePinned() {
    var grid = doc.getElementById('pinned-grid');
    if (!grid) { return; }
    grid.textContent = '';
    var pinned = store.pinned();
    var section = doc.getElementById('pinned-section');
    if (section) { section.hidden = !pinned.length; }
    if (!pinned.length) { return; }
    pinned.forEach(function (project) {
      var card = doc.createElement('article');
      var h3 = doc.createElement('h3');
      var summary = doc.createElement('p');
      var meta = doc.createElement('p');
      var actions = doc.createElement('p');
      var link = doc.createElement('a');
      var unpin = doc.createElement('button');
      card.className = 'card';
      card.id = 'pinned-' + project.id;
      h3.textContent = project.title;
      summary.textContent = project.summary;
      meta.className = 'artifact-meta';
      meta.textContent = project.tools || project.category;
      actions.className = 'card-actions';
      link.href = 'projects.html#proj-' + project.id;
      link.textContent = 'View details';
      unpin.type = 'button';
      unpin.className = 'btn-small';
      unpin.textContent = 'Unpin';
      unpin.setAttribute('aria-label', 'Unpin ' + project.title);
      unpin.addEventListener('click', function () { store.setPinned(project.id, false); });
      actions.appendChild(link);
      actions.appendChild(unpin);
      card.appendChild(h3);
      card.appendChild(summary);
      card.appendChild(meta);
      card.appendChild(actions);
      grid.appendChild(card);
    });
  }

  function renderAll() { renderSidebar(); renderHomePinned(); }

  var toggle = doc.getElementById('sidebar-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var collapsed = doc.body.classList.toggle('nav-collapsed');
      toggle.setAttribute('aria-expanded', String(!collapsed));
      toggle.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
    });
  }

  var themeBtn = doc.getElementById('theme-toggle');
  if (themeBtn && root.Portfolio.theme) {
    var syncTheme = function () { themeBtn.setAttribute('aria-pressed', String(root.Portfolio.theme.get() === 'light')); };
    themeBtn.addEventListener('click', function () {
      root.Portfolio.theme.set(root.Portfolio.theme.get() === 'light' ? 'dark' : 'light');
      syncTheme();
    });
    syncTheme();
  }

  doc.addEventListener('portfolio:change', renderAll);
  root.addEventListener('storage', renderAll);
  renderAll();
})(window);
