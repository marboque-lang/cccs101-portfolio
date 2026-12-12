/* search.js: the search box on the home page. It searches only information on this site. */
(function (root) {
  'use strict';
  var doc = root.document;
  var store = root.Portfolio.store;

  var ENTRIES = [
    { t: 'Home', w: 'Page', u: 'index.html', k: 'welcome hero overview portfolio nhel' },
    { t: 'About me', w: 'Page', u: 'about.html', k: 'profile bscs 1a computer science student photo' },
    { t: 'Projects', w: 'Page', u: 'projects.html', k: 'artifacts gallery work add project' },
    { t: 'Domains', w: 'Page', u: 'domains.html', k: 'applied fields emerging technology local need' },
    { t: 'Reflections', w: 'Page', u: 'reflections.html', k: 'ethics digital citizenship growth' },
    { t: 'Contact', w: 'Page', u: 'contact.html', k: 'email message form github' },
    { t: 'At a glance', w: 'Home', u: 'index.html#glance', k: 'numbers stats weeks lessons files artifacts pages' },
    { t: 'Where I am headed', w: 'Home', u: 'index.html#paths-h', k: 'web developer cybersecurity career goal aspire future html css dns hashing phishing privacy' },
    { t: 'My name in binary', w: 'Home', u: 'index.html#binary-h', k: 'binary ascii nhel 8-bit codes name' },
    { t: 'Right now', w: 'Home', u: 'index.html#now-h', k: 'building learning next current' },
    { t: 'Computational thinking', w: 'Projects', u: 'projects.html#computational-thinking', k: 'flowchart algorithm pseudocode loop decision' },
    { t: 'Largest of three numbers: flowchart', w: 'Projects / Computational thinking', u: 'projects.html#max-flowchart', k: 'flowchart image maximum three numbers nested if comparison a b c w3-4 case study 2' },
    { t: 'ATM PIN and withdrawal pseudocode', w: 'Projects / Computational thinking', u: 'projects.html#atm-pseudocode', k: 'pseudocode atm pin attempts withdrawal multiple of 100 balance loop w3-4 case study 4' },
    { t: 'Sum and factorial with input check', w: 'Projects / Computational thinking', u: 'projects.html#sum-factorial', k: 'python sum factorial while loop validation input w3-4 case study 3' },
    { t: 'Ada Lovelace factorial sequence', w: 'Projects / Computational thinking', u: 'projects.html#lovelace-factorial', k: 'lovelace store mill factorial python algorithm history w1-2' },
    { t: 'Systems CLI', w: 'Projects', u: 'projects.html#systems-cli-project', k: 'final project console application python cli download zip' },
    { t: 'ParaPo: Talaan ng Pamasahe ng Jeep', w: 'Projects / Systems CLI', u: 'projects.html#parapo', k: 'parapo fare log jeepney python console application csv file handling input validation regular expressions functions testing download zip bato nabua iriga sakayan babaan pwesto tsuper talaan pamasahe cccs 102 final project' },
    { t: 'Systems and the command line', w: 'Projects', u: 'projects.html#systems-cli', k: 'data representation hardware cli terminal' },
    { t: 'Number systems: binary, octal, and hexadecimal', w: 'Projects / Systems', u: 'projects.html#base-conversion', k: 'binary octal hexadecimal base conversion 93 709 positional w5-6' },
    { t: 'Two\u2019s complement: how a computer stores -18', w: 'Projects / Systems', u: 'projects.html#twos-complement', k: 'two complement negative numbers bits 8-bit diagram flip add 1 w5-6' },
    { t: 'Characters as bytes: Unicode and UTF-8', w: 'Projects / Systems', u: 'projects.html#utf8-bytes', k: 'unicode utf-8 ascii bytes emoji code point diagram w5-6' },
    { t: 'Command line: pipeline and chmod 754', w: 'Projects / Systems', u: 'projects.html#cli-drill', k: 'command line terminal pipeline grep sort wc chmod permissions script w5-6' },
    { t: 'Boolean logic: AND, OR, and NOT', w: 'Projects / Systems', u: 'projects.html#truth-table', k: 'boolean truth table and or not logic gates shannon w1-2' },
    { t: 'Binary search over sensor readings', w: 'Projects / Computational thinking', u: 'projects.html#binary-search', k: 'binary search attribution notice floating point math isclose sensor readings w14-15' },
    { t: 'DNS lookup from Python', w: 'Projects / Cybersecurity and Networking', u: 'projects.html#dns-lookup', k: 'dns lookup socket gethostbyname ip address client server w7-8' },
    { t: 'SHA-256 and the avalanche effect', w: 'Projects / Cybersecurity and Networking', u: 'projects.html#sha256-avalanche', k: 'sha-256 hash hashlib avalanche cryptography digest w7-8' },
    { t: 'Five red flags in a phishing email', w: 'Projects / Cybersecurity and Networking', u: 'projects.html#phishing-red-flags', k: 'phishing email red flags fake domain urgency generic greeting threat ip link social engineering w7-8' },
    { t: 'Semantic HTML5 structure of every page', w: 'Projects / Web development', u: 'projects.html#semantic-structure', k: 'semantic html header nav main section aside footer landmarks skip link w11-13' },
    { t: 'Flexbox layouts that stack on phones', w: 'Projects / Web development', u: 'projects.html#flex-layout', k: 'flexbox css layout media query phone stack responsive w11-13' },
    { t: 'Git workflow: status, add, commit, and log', w: 'Projects / Web development', u: 'projects.html#git-workflow', k: 'git status add commit log branch main workflow conventional commits w11-13' },
    { t: 'Git release: lowercase file names and a v1.0 tag', w: 'Projects / Web development', u: 'projects.html#git-release', k: 'git mv tag v1.0 release annotated lowercase github pages w16-18' },
    { t: 'Cybersecurity and Networking', w: 'Projects', u: 'projects.html#cybersecurity-networking', k: 'network networking security cybersecurity privacy dns hash phishing' },
    { t: 'Web development', w: 'Projects', u: 'projects.html#web-development', k: 'accessibility contrast css website' },
    { t: 'Checking this site\u2019s colors with the contrast ratio', w: 'Projects / Web development', u: 'projects.html#contrast-check', k: 'wcag contrast ratio luminance aa 4.5 colors accessibility w1-2' },
    { t: 'Engineering notes: how this portfolio is built', w: 'Projects', u: 'projects.html#engineering-notes', k: 'stack html css javascript accessibility privacy workflow git' },
    { t: 'My projects', w: 'Projects', u: 'projects.html#project-list-section', k: 'pin unpin list added projects' },
    { t: 'Add a project', w: 'Projects', u: 'projects.html#add-project', k: 'form new project description what i did learned' },
    { t: 'References', w: 'Projects', u: 'projects.html#references', k: 'python docs hashlib socket rfc 3629 wcag contrast pro git mdn dns https github pages course code resources sources' },
    { t: 'Profile', w: 'About', u: 'about.html#profile', k: 'mark nhel jade boque bscs 1a first-year student photo portrait' },
    { t: 'School and program', w: 'About', u: 'about.html#school', k: 'cspc camarines sur polytechnic colleges bscs computer science first year section course cccs 101' },
    { t: 'How I work', w: 'About', u: 'about.html#how-i-work', k: 'principles plan pseudocode run compare commits privacy' },
    { t: 'My CCCS 101 path', w: 'About', u: 'about.html#journey', k: 'timeline weeks lessons w1-2 w3-4 w5-6 w7-8 course path' },
    { t: 'Skills', w: 'About', u: 'about.html#skills', k: 'python pseudocode flowcharts binary hexadecimal two complement utf-8 terminal git github html css accessible forms' },
    { t: 'Quick facts', w: 'About', u: 'about.html#quick-facts', k: 'facts nhel learning goals web developer cybersecurity' },
    { t: 'Key terms', w: 'About', u: 'about.html#glossary', k: 'glossary meaning algorithm pseudocode flowchart binary bit byte two complement ascii unicode utf-8 boolean command line contrast ratio git commit dns https iot' },
    { t: 'What I want to learn next', w: 'About', u: 'about.html#goals', k: 'goals tested code explain web developer cybersecurity career javascript secure code' },
    { t: 'Applied fields', w: 'Domains', u: 'domains.html#applied-fields', k: 'transport education computing other fields' },
    { t: 'Public transport', w: 'Domains / Applied fields', u: 'domains.html#field-transport', k: 'jeepney trips fares demand routes commuters student fare discount payroll' },
    { t: 'Education', w: 'Domains / Applied fields', u: 'domains.html#field-education', k: 'lessons submissions feedback learners unesco' },
    { t: 'Emerging technology: Internet of Things', w: 'Domains', u: 'domains.html#emerging-tech', k: 'iot sensors smart devices connected benefit risk table' },
    { t: 'A weekly fare example', w: 'Domains / Local need', u: 'domains.html#local-needs', k: 'jeepney fare 14 pesos 11.25 student discount weekly cost 140 112.50 ltfrb table students commuters' },
    { t: 'A local technology need', w: 'Domains', u: 'domains.html#local-needs', k: 'jeepney commuters allowance transport record fare log privacy' },
    { t: 'Sources', w: 'Domains', u: 'domains.html#sources', k: 'ra 11314 student fare discount ltfrb jeepney minimum fare tribune sunstar unesco ict education itu iot data privacy act ra 10173 acm code of ethics references citations links' },
    { t: 'Digital citizenship', w: 'Reflections', u: 'reflections.html#digital-citizenship', k: 'ethics privacy what so what now what' },
    { t: 'My growth as a computing student', w: 'Reflections', u: 'reflections.html#growth', k: 'skill problem goal course' },
    { t: 'My Digital Citizenship Commitments', w: 'Reflections', u: 'reflections.html#commitments', k: 'credit privacy keyboard feedback commitments' },
    { t: 'Send a message', w: 'Contact', u: 'contact.html#contact-form', k: 'form email name message say hello' },
    { t: 'Find me online', w: 'Contact', u: 'contact.html#links-h', k: 'github marboque-lang profile links email school' }
  ];

  var input = doc.getElementById('site-search');
  var list = doc.getElementById('search-results');
  var status = doc.getElementById('search-status');

  function entries() {
    return ENTRIES.concat(store.all().map(function (p) {
      return { t: p.title, w: 'Project / ' + p.category, u: 'projects.html#proj-' + p.id, k: [p.summary, p.tools, p.role, p.date].join(' ') };
    }));
  }

  function openSearch() {
    if (input) {
      input.focus();
      input.select();
    } else {
      root.location.href = 'index.html#search';
    }
  }

  doc.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    }
  });

  Array.prototype.forEach.call(doc.querySelectorAll('[data-search-link]'), function (a) {
    a.addEventListener('click', function (e) {
      if (input) {
        e.preventDefault();
        openSearch();
      }
    });
  });

  if (!input || !list || !status) { return; }
  if (root.location.hash === '#search') { input.focus(); }

  function search(query) {
    var tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    var found = [];
    if (!tokens.length) { return found; }
    entries().forEach(function (entry) {
      var title = entry.t.toLowerCase();
      var haystack = title + ' ' + entry.w.toLowerCase() + ' ' + String(entry.k).toLowerCase();
      var score = 0;
      var matches = tokens.every(function (token) {
        if (haystack.indexOf(token) === -1) { return false; }
        score += title.indexOf(token) !== -1 ? 3 : 1;
        return true;
      });
      if (matches) { found.push({ entry: entry, score: score }); }
    });
    found.sort(function (a, b) { return b.score - a.score; });
    return found.slice(0, 8).map(function (item) { return item.entry; });
  }

  function render() {
    var query = input.value.trim();
    list.textContent = '';
    if (!query) {
      list.hidden = true;
      status.textContent = '';
      return;
    }
    var results = search(query);
    if (!results.length) {
      var empty = doc.createElement('li');
      empty.className = 'empty';
      empty.textContent = 'No match in my portfolio. Try Python, flowchart, or reflections.';
      list.appendChild(empty);
      status.textContent = 'No results';
    } else {
      results.forEach(function (entry) {
        var li = doc.createElement('li');
        var a = doc.createElement('a');
        var title = doc.createElement('span');
        var meta = doc.createElement('span');
        a.href = entry.u;
        title.className = 'result-title';
        title.textContent = entry.t;
        meta.className = 'result-meta';
        meta.textContent = entry.w;
        a.appendChild(title);
        a.appendChild(meta);
        li.appendChild(a);
        list.appendChild(li);
      });
      status.textContent = results.length + (results.length === 1 ? ' result' : ' results');
    }
    list.hidden = false;
  }

  function closeResults() { list.hidden = true; }

  input.addEventListener('input', render);
  input.addEventListener('focus', function () { if (input.value.trim()) { render(); } });
  input.addEventListener('keydown', function (e) {
    var first = list.querySelector('a');
    if (e.key === 'ArrowDown' && first) {
      e.preventDefault();
      first.focus();
    } else if (e.key === 'Enter' && first) {
      e.preventDefault();
      root.location.href = first.getAttribute('href');
    } else if (e.key === 'Escape') {
      input.value = '';
      render();
    }
  });

  list.addEventListener('keydown', function (e) {
    var current = doc.activeElement;
    var item = current && current.closest ? current.closest('li') : null;
    if (!item) { return; }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      var next = item.nextElementSibling;
      if (next) { next.querySelector('a').focus(); }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      var prev = item.previousElementSibling;
      if (prev) { prev.querySelector('a').focus(); } else { input.focus(); }
    } else if (e.key === 'Escape') {
      input.focus();
      closeResults();
    }
  });

  doc.addEventListener('click', function (e) {
    var box = doc.getElementById('search');
    if (box && !box.contains(e.target)) { closeResults(); }
  });

  /* Rotating placeholder (skipped when the user prefers reduced motion) */
  var holders = ['Search my projects', 'Search my skills', 'Search Fare Log', 'Search my reflections'];
  var index = 0;
  if (!root.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.setInterval(function () {
      if (doc.activeElement !== input && !input.value) {
        index = (index + 1) % holders.length;
        input.placeholder = holders[index];
      }
    }, 3500);
  }
})(window);
