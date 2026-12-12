/* store.js: saved data (custom projects and pins). Loaded first. */
(function (root) {
  'use strict';

  var KEY_PROJECTS = 'portfolio.projects.v1';
  var KEY_PINS = 'portfolio.pins.v1';
  var CATEGORIES = ['Computational thinking', 'Systems and the command line', 'Cybersecurity and Networking', 'Other'];
  var memory = {};

  /* Projects written in the HTML would go here. This portfolio starts with none: every project is added with the form. */
  var BUILTIN = [];
  var DEFAULT_PINS = [];

  function read(key, fallback) {
    try {
      var raw = root.localStorage.getItem(key);
      if (raw === null) { return Object.prototype.hasOwnProperty.call(memory, key) ? memory[key] : fallback; }
      return JSON.parse(raw);
    } catch (e) {
      return Object.prototype.hasOwnProperty.call(memory, key) ? memory[key] : fallback;
    }
  }

  function write(key, value) {
    memory[key] = value;
    var saved = true;
    try { root.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { saved = false; }
    root.document.dispatchEvent(new root.CustomEvent('portfolio:change'));
    return saved;
  }

  function customProjects() {
    var list = read(KEY_PROJECTS, []);
    return Array.isArray(list) ? list.filter(function (p) { return p && typeof p.id === 'string' && typeof p.title === 'string'; }) : [];
  }

  function pins() {
    var list = read(KEY_PINS, null);
    return Array.isArray(list) ? list : DEFAULT_PINS.slice();
  }

  function trim(value, max) { return String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, max); }

  /* Returns { errors: [...], clean: {...} } */
  function validate(raw) {
    var clean = {
      title: trim(raw.title, 80), category: trim(raw.category, 40), summary: trim(raw.summary, 300),
      tools: trim(raw.tools, 120), role: trim(raw.role, 120), date: trim(raw.date, 20), link: trim(raw.link, 300),
      did: trim(raw.did, 600), learned: trim(raw.learned, 600)
    };
    var errors = [];
    if (!clean.title) { errors.push({ field: 'p-title', message: 'Enter the project title.' }); }
    if (CATEGORIES.indexOf(clean.category) === -1) { errors.push({ field: 'p-category', message: 'Choose a category.' }); }
    if (!clean.summary) { errors.push({ field: 'p-summary', message: 'Enter a short description.' }); }
    if (!clean.did) { errors.push({ field: 'p-did', message: 'Write what you did.' }); }
    if (!clean.learned) { errors.push({ field: 'p-learned', message: 'Write what you learned.' }); }
    if (clean.link) {
      var ok = false;
      try { var u = new root.URL(clean.link); ok = u.protocol === 'https:' || u.protocol === 'http:'; } catch (e) { ok = false; }
      if (!ok) { errors.push({ field: 'p-link', message: 'The link must start with https:// or http://.' }); }
    }
    return { errors: errors, clean: clean };
  }

  function newId() { return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

  var store = {
    CATEGORIES: CATEGORIES,
    validate: validate,
    custom: customProjects,
    all: function () { return BUILTIN.concat(customProjects().slice().reverse()); },
    find: function (id) { return store.all().filter(function (p) { return p.id === id; })[0] || null; },
    isPinned: function (id) { return pins().indexOf(id) !== -1; },
    pinned: function () { return store.all().filter(function (p) { return store.isPinned(p.id); }); },
    setPinned: function (id, on) {
      var list = pins().filter(function (x) { return x !== id; });
      if (on) { list.push(id); }
      return write(KEY_PINS, list);
    },
    add: function (clean, pin) {
      var project = {
        id: newId(), title: clean.title, category: clean.category, summary: clean.summary, tools: clean.tools,
        role: clean.role, date: clean.date, link: clean.link, did: clean.did, learned: clean.learned
      };
      var list = customProjects();
      list.push(project);
      var saved = write(KEY_PROJECTS, list);
      if (pin) { saved = store.setPinned(project.id, true) && saved; }
      return { project: project, saved: saved };
    },
    remove: function (id) {
      var list = customProjects().filter(function (p) { return p.id !== id; });
      var saved = write(KEY_PROJECTS, list);
      return store.setPinned(id, false) && saved;
    }
  };

  root.Portfolio = root.Portfolio || {};
  root.Portfolio.store = store;
})(window);
