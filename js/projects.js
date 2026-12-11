/* projects.js: the project list, the add-a-project form, pin, delete, and copy HTML. Projects page only. */
(function (root) {
  'use strict';
  var doc = root.document;
  var store = root.Portfolio.store;
  var list = doc.getElementById('project-list');
  var form = doc.getElementById('project-form');
  if (!list) { return; }

  function node(tag, className, text) {
    var n = doc.createElement(tag);
    if (className) { n.className = className; }
    if (text != null) { n.textContent = text; }
    return n;
  }

  function fact(dl, label, value) {
    if (!value) { return; }
    var wrap = node('div');
    wrap.appendChild(node('dt', null, label));
    wrap.appendChild(node('dd', null, value));
    dl.appendChild(wrap);
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function snippet(p) {
    var lines = ['<article class="card" id="proj-' + escapeHtml(p.id) + '">', '<h3>' + escapeHtml(p.title) + '</h3>',
      '<p class="artifact-meta">' + escapeHtml(p.category + (p.tools ? ' | ' + p.tools : '')) + '</p>', '<p>' + escapeHtml(p.summary) + '</p>'];
    if (p.role) { lines.push('<p><strong>My role:</strong> ' + escapeHtml(p.role) + '</p>'); }
    lines.push('<p><strong>What I did:</strong> ' + escapeHtml(p.did) + '</p>');
    lines.push('<p><strong>What I learned:</strong> ' + escapeHtml(p.learned) + '</p>');
    if (p.link) { lines.push('<p><a href="' + escapeHtml(p.link) + '" target="_blank" rel="noopener noreferrer">View the project</a></p>'); }
    lines.push('</article>');
    return lines.join('\n');
  }

  function say(message) {
    var status = doc.getElementById('project-status');
    if (status) { status.textContent = message; }
  }

  function copySnippet(project, button) {
    var text = snippet(project);
    var done = function () { say('HTML for "' + project.title + '" copied. Paste it into projects.html.'); button.textContent = 'Copied'; root.setTimeout(function () { button.textContent = 'Copy HTML'; }, 1800); };
    var fallback = function () {
      var area = doc.getElementById('copy-fallback');
      if (area) { area.hidden = false; area.value = text; area.focus(); area.select(); say('Press Ctrl+C to copy the selected HTML.'); }
    };
    if (root.navigator.clipboard && root.navigator.clipboard.writeText) {
      root.navigator.clipboard.writeText(text).then(done, fallback);
    } else { fallback(); }
  }

  function card(project) {
    var article = node('article', 'project-card');
    article.id = 'proj-' + project.id;
    article.appendChild(node('h3', null, project.title));
    article.appendChild(node('p', 'artifact-meta', project.category + (project.date ? ' | ' + project.date : '')));
    article.appendChild(node('p', null, project.summary));
    var dl = node('dl', 'facts');
    fact(dl, 'My role', project.role);
    fact(dl, 'Tools', project.tools);
    if (dl.children.length) { article.appendChild(dl); }
    if (project.did) { var d = node('p'); d.appendChild(node('strong', null, 'What I did: ')); d.appendChild(doc.createTextNode(project.did)); article.appendChild(d); }
    if (project.learned) { var l = node('p'); l.appendChild(node('strong', null, 'What I learned: ')); l.appendChild(doc.createTextNode(project.learned)); article.appendChild(l); }
    if (project.link) {
      var p = node('p'); var a = node('a', null, 'View the project');
      a.href = project.link; a.target = '_blank'; a.rel = 'noopener noreferrer';
      p.appendChild(a); article.appendChild(p);
    }
    var actions = node('p', 'card-actions');
    var pin = node('button', 'btn-small', store.isPinned(project.id) ? 'Unpin' : 'Pin');
    pin.type = 'button';
    pin.setAttribute('aria-pressed', String(store.isPinned(project.id)));
    pin.setAttribute('aria-label', (store.isPinned(project.id) ? 'Unpin ' : 'Pin ') + project.title);
    pin.addEventListener('click', function () { store.setPinned(project.id, !store.isPinned(project.id)); say(project.title + (store.isPinned(project.id) ? ' is pinned.' : ' is unpinned.')); });
    actions.appendChild(pin);
    if (!project.builtin) {
      var copy = node('button', 'btn-small', 'Copy HTML');
      copy.type = 'button';
      copy.addEventListener('click', function () { copySnippet(project, copy); });
      var del = node('button', 'btn-small danger', 'Delete');
      del.type = 'button';
      del.addEventListener('click', function () {
        if (del.getAttribute('data-confirm') !== 'yes') {
          del.setAttribute('data-confirm', 'yes'); del.textContent = 'Confirm delete';
          root.setTimeout(function () { del.removeAttribute('data-confirm'); del.textContent = 'Delete'; }, 4000);
          return;
        }
        store.remove(project.id); say('"' + project.title + '" was deleted.');
      });
      actions.appendChild(copy);
      actions.appendChild(del);
    }
    article.appendChild(actions);
    return article;
  }

  function render() {
    var focusId = doc.activeElement && doc.activeElement.closest ? (doc.activeElement.closest('article') || {}).id : '';
    list.textContent = '';
    var projects = store.all();
    if (!projects.length) { list.appendChild(node('p', 'empty-projects', 'No projects yet. Use “Add a project” below to add one.')); }
    projects.forEach(function (p) { list.appendChild(card(p)); });
    if (focusId) {
      var again = doc.getElementById(focusId);
      var button = again && again.querySelector('.btn-small');
      if (button) { button.focus(); }
    }
  }

  function goToHash() {
    var id = root.location.hash.slice(1);
    if (id && id.indexOf('proj-') === 0) {
      var target = doc.getElementById(id);
      if (target) { target.scrollIntoView(); }
    }
  }

  if (form) {
    var errorBox = doc.getElementById('project-errors');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = {};
      ['title', 'category', 'summary', 'tools', 'role', 'date', 'link', 'did', 'learned'].forEach(function (k) {
        var field = doc.getElementById('p-' + k);
        data[k] = field ? field.value : '';
      });
      var result = store.validate(data);
      Array.prototype.forEach.call(form.querySelectorAll('[aria-invalid]'), function (f) { f.removeAttribute('aria-invalid'); });
      if (result.errors.length) {
        errorBox.textContent = '';
        errorBox.appendChild(node('p', null, 'Please fix ' + result.errors.length + (result.errors.length === 1 ? ' problem:' : ' problems:')));
        var ul = node('ul');
        result.errors.forEach(function (er) {
          var li = node('li'); var a = node('a', null, er.message);
          a.href = '#' + er.field;
          a.addEventListener('click', function (ev) { ev.preventDefault(); doc.getElementById(er.field).focus(); });
          li.appendChild(a); ul.appendChild(li);
          doc.getElementById(er.field).setAttribute('aria-invalid', 'true');
        });
        errorBox.appendChild(ul);
        errorBox.hidden = false;
        errorBox.focus();
        return;
      }
      errorBox.hidden = true;
      var outcome = store.add(result.clean, doc.getElementById('p-pin').checked);
      form.reset();
      doc.getElementById('p-pin').checked = true;
      say(outcome.saved ? 'Saved "' + outcome.project.title + '". It is in the project list above.' : 'Added "' + outcome.project.title + '" for this visit only, because this browser blocks saving.');
      var added = doc.getElementById('proj-' + outcome.project.id);
      if (added) { added.scrollIntoView(); }
    });
  }

  doc.addEventListener('portfolio:change', render);
  root.addEventListener('storage', render);
  root.addEventListener('hashchange', goToHash);
  render();
  goToHash();
})(window);
