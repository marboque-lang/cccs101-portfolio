/* viewer.js: opens a whole project, one picture, or one code block on its own in a full-size window.
   Projects page only. It uses the built-in <dialog> element, so Esc closes it and the keyboard stays inside it.
   Without JavaScript, every project is still shown in full on the page. */
(function (root) {
  'use strict';
  var doc = root.document;
  if (typeof doc.createElement('dialog').showModal !== 'function') { return; }

  var dialog, titleEl, bodyEl, countEl, statusEl, prevBtn, nextBtn, copyBtn, closeBtn;
  var mode = '';
  var trigger = null;
  var currentCard = null;

  function el(tag, className, text) {
    var n = doc.createElement(tag);
    if (className) { n.className = className; }
    if (text != null) { n.textContent = text; }
    return n;
  }

  function button(label, className, ariaLabel) {
    var b = el('button', className, label);
    b.type = 'button';
    if (ariaLabel) { b.setAttribute('aria-label', ariaLabel); }
    return b;
  }

  function titleOf(card) {
    var h = card.querySelector('h3');
    return h ? h.textContent.trim() : 'Project';
  }

  function allCards() {
    return Array.prototype.slice.call(doc.querySelectorAll('[data-viewable]'));
  }

  function stripIds(node) {
    node.removeAttribute('id');
    Array.prototype.forEach.call(node.querySelectorAll('[id]'), function (n) { n.removeAttribute('id'); });
  }

  function build() {
    if (dialog) { return; }
    dialog = el('dialog', 'viewer');
    dialog.id = 'viewer';
    dialog.setAttribute('aria-labelledby', 'viewer-title');

    var bar = el('div', 'viewer-bar');
    titleEl = el('h2', 'viewer-title');
    titleEl.id = 'viewer-title';
    var tools = el('div', 'viewer-tools');
    prevBtn = button('Previous', 'btn-small', 'Previous project');
    countEl = el('span', 'viewer-count');
    nextBtn = button('Next', 'btn-small', 'Next project');
    copyBtn = button('Copy code', 'btn-small');
    closeBtn = button('Close', 'btn-small viewer-close');
    [prevBtn, countEl, nextBtn, copyBtn, closeBtn].forEach(function (n) { tools.appendChild(n); });
    bar.appendChild(titleEl);
    bar.appendChild(tools);

    bodyEl = el('div', 'viewer-body');
    bodyEl.setAttribute('role', 'region');
    bodyEl.setAttribute('aria-label', 'Full view');
    bodyEl.tabIndex = 0;

    statusEl = el('p', 'visually-hidden');
    statusEl.setAttribute('role', 'status');

    dialog.appendChild(bar);
    dialog.appendChild(bodyEl);
    dialog.appendChild(statusEl);
    doc.body.appendChild(dialog);

    closeBtn.addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) { dialog.close(); } });
    dialog.addEventListener('close', onClose);
    prevBtn.addEventListener('click', function () { step(-1); });
    nextBtn.addEventListener('click', function () { step(1); });
    copyBtn.addEventListener('click', copyCode);
  }

  function onClose() {
    doc.documentElement.classList.remove('viewer-open');
    bodyEl.textContent = '';
    var target = mode === 'project' && currentCard ? currentCard.querySelector('.view-btn') : trigger;
    if (target && doc.contains(target)) { target.focus(); }
    mode = '';
    currentCard = null;
  }

  function show(newMode, title, content, keepFocus) {
    build();
    mode = newMode;
    dialog.setAttribute('data-mode', newMode);
    titleEl.textContent = title;
    bodyEl.textContent = '';
    bodyEl.appendChild(content);
    bodyEl.scrollTop = 0;
    copyBtn.hidden = newMode !== 'code';
    prevBtn.hidden = nextBtn.hidden = countEl.hidden = newMode !== 'project';
    statusEl.textContent = '';
    if (!dialog.open) {
      dialog.showModal();
      doc.documentElement.classList.add('viewer-open');
    }
    if (!keepFocus) { closeBtn.focus(); }
  }

  /* One picture, and nothing else */
  function openImage(figure, opener) {
    var img = figure.querySelector('img');
    if (!img) { return; }
    trigger = opener;
    currentCard = figure.closest('[data-viewable]');
    var wrap = el('figure', 'viewer-figure');
    var big = doc.createElement('img');
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    wrap.appendChild(big);
    var cap = figure.querySelector('figcaption');
    if (cap) { wrap.appendChild(el('figcaption', null, cap.textContent)); }
    show('image', currentCard ? titleOf(currentCard) : 'Picture', wrap);
  }

  /* One code block, complete, with a copy button */
  function openCode(figure, opener) {
    var pre = figure.querySelector('pre');
    if (!pre) { return; }
    trigger = opener;
    currentCard = figure.closest('[data-viewable]');
    var wrap = el('div', 'viewer-code');
    var tab = figure.querySelector('.tab');
    if (tab) { wrap.appendChild(el('p', 'viewer-file', tab.textContent)); }
    var copy = pre.cloneNode(true);
    stripIds(copy);
    wrap.appendChild(copy);
    var cap = figure.querySelector('figcaption');
    if (cap) { wrap.appendChild(el('p', 'viewer-note', cap.textContent)); }
    show('code', currentCard ? titleOf(currentCard) : 'Code', wrap);
  }

  /* The whole project card: title, picture or code, what I did, what I learned */
  function openProject(card, opener, keepFocus) {
    if (opener) { trigger = opener; }
    currentCard = card;
    var clone = card.cloneNode(true);
    stripIds(clone);
    Array.prototype.forEach.call(clone.querySelectorAll('.zoom-btn, .expand-btn, .card-actions'), function (n) { n.remove(); });
    Array.prototype.forEach.call(clone.querySelectorAll('.zoomable, .has-zoom'), function (n) { n.classList.remove('zoomable', 'has-zoom'); });
    var heading = clone.querySelector('h3');
    if (heading) { heading.remove(); }
    clone.removeAttribute('data-viewable');
    clone.className = 'viewer-article';
    show('project', titleOf(card), clone, keepFocus);
    var cards = allCards();
    var index = cards.indexOf(card);
    countEl.textContent = (index + 1) + ' of ' + cards.length;
    prevBtn.disabled = index <= 0;
    nextBtn.disabled = index >= cards.length - 1;
    if (keepFocus && doc.activeElement && doc.activeElement.disabled) { closeBtn.focus(); }
  }

  function step(direction) {
    var cards = allCards();
    var next = cards[cards.indexOf(currentCard) + direction];
    if (next) { openProject(next, null, true); }
  }

  function copyCode() {
    var pre = bodyEl.querySelector('pre');
    if (!pre) { return; }
    var text = pre.textContent;
    var done = function () {
      statusEl.textContent = 'Code copied.';
      copyBtn.textContent = 'Copied';
      root.setTimeout(function () { copyBtn.textContent = 'Copy code'; }, 1800);
    };
    var fallback = function () {
      var range = doc.createRange();
      range.selectNodeContents(pre);
      var selection = root.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      statusEl.textContent = 'Press Ctrl+C to copy the selected code.';
    };
    if (root.navigator.clipboard && root.navigator.clipboard.writeText) {
      root.navigator.clipboard.writeText(text).then(done, fallback);
    } else { fallback(); }
  }

  /* Add the buttons to one card. A card is only enhanced once. */
  function enhance(card) {
    if (card.hasAttribute('data-viewable')) { return; }
    card.setAttribute('data-viewable', 'true');
    var title = titleOf(card);

    Array.prototype.forEach.call(card.querySelectorAll('figure'), function (figure) {
      if (figure.classList.contains('editor')) {
        var pre = figure.querySelector('pre');
        if (!pre) { return; }
        var tab = figure.querySelector('.tab');
        var expand = button('Expand', 'viewer-trigger expand-btn', 'Expand code' + (tab ? ': ' + tab.textContent : ''));
        figure.insertBefore(expand, pre);
        expand.addEventListener('click', function () { openCode(figure, expand); });
      } else {
        var img = figure.querySelector('img');
        if (!img) { return; }
        figure.classList.add('has-zoom');
        img.classList.add('zoomable');
        var zoom = button('Enlarge', 'viewer-trigger zoom-btn', 'Enlarge picture: ' + title);
        figure.insertBefore(zoom, img);
        zoom.addEventListener('click', function () { openImage(figure, zoom); });
        img.addEventListener('click', function () { openImage(figure, zoom); });
      }
    });

    var actions = card.querySelector('.card-actions');
    if (!actions) {
      actions = el('p', 'card-actions');
      card.appendChild(actions);
    }
    var view = button('View whole project', 'btn-small view-btn', 'View whole project: ' + title);
    view.addEventListener('click', function () { openProject(card, view, false); });
    actions.appendChild(view);
  }

  function enhanceAll() {
    Array.prototype.forEach.call(doc.querySelectorAll('main article.card, main article.project-card'), enhance);
  }

  /* The project list is drawn again when a project is added, pinned, or deleted */
  doc.addEventListener('portfolio:change', enhanceAll);
  root.addEventListener('storage', function () { root.setTimeout(enhanceAll, 0); });
  enhanceAll();
})(window);
