(function () {
  var storageKey = 'theme';
  var cycle = ['system', 'light', 'dark'];
  var labels = { system: 'System', light: 'Light', dark: 'Dark' };
  var toggle = document.querySelector('.theme-toggle');
  var label = toggle.querySelector('.theme-label');

  function systemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function apply(choice) {
    var effective = choice === 'system' ? systemTheme() : choice;
    document.documentElement.setAttribute('data-theme', effective);
    localStorage.setItem(storageKey, choice);
    label.textContent = labels[choice];
  }

  apply(localStorage.getItem(storageKey) || 'system');

  toggle.addEventListener('click', function () {
    var current = localStorage.getItem(storageKey) || 'system';
    apply(cycle[(cycle.indexOf(current) + 1) % cycle.length]);
  });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () {
    if ((localStorage.getItem(storageKey) || 'system') === 'system') apply('system');
  });
})();

(function () {
  var source = document.querySelector('.builder-source');
  if (!source) return;
  function text(id) { return document.getElementById(id).textContent.trim(); }
  function el(tag, className, parent) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (parent) parent.appendChild(node);
    return node;
  }
  function field(type, name, label, parent) {
    var wrap = el('label', 'check', parent);
    var box = el('input', '', wrap);
    box.type = type;
    if (name) box.name = name;
    wrap.appendChild(document.createTextNode(label));
    return box;
  }
  function partLines(raw) {
    return raw.split('\n').map(function (line) { return line.trim(); }).filter(Boolean);
  }

  var ui = el('div', 'builder-ui');
  var preview = el('div', 'prompt builder-preview', ui);
  var count = el('p', 'builder-count', ui);
  count.setAttribute('aria-live', 'polite');
  var choices = el('div', 'builder-choices', ui);

  var themes = [];
  var areas = [];
  source.querySelectorAll('section.theme').forEach(function (section) {
    var set = el('div', 'theme-set', choices);
    var row = el('div', 'theme-row', set);
    var name = section.querySelector('h3').textContent.trim();
    var listId = 'areas-' + section.id.replace('theme-', '');
    var entry = {
      name: name,
      about: name + ': ' + section.querySelector('.theme-about').textContent.trim(),
      whole: text(section.querySelector('.whole pre').id),
      areas: [],
      box: field('checkbox', '', name, row)
    };
    el('span', 'theme-blurb', row).textContent = section.querySelector('.theme-about').textContent.trim();
    var toggle = el('button', 'area-toggle', row);
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', listId);
    el('span', 'visually-hidden', toggle).textContent = name + ': ';
    entry.counter = el('span', '', toggle);
    el('span', 'area-chevron', toggle).setAttribute('aria-hidden', 'true');
    var list = el('div', 'area-list', set);
    list.id = listId;
    list.hidden = true;
    toggle.addEventListener('click', function () {
      var open = list.hidden;
      list.hidden = !open;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    section.querySelectorAll('.part:not(.whole)').forEach(function (part) {
      var area = {
        name: part.querySelector('h4').textContent.trim(),
        raw: part.querySelector('pre').textContent,
        repo: part.getAttribute('data-repo') === 'true',
        box: field('checkbox', '', part.querySelector('h4').textContent.trim(), list)
      };
      entry.areas.push(area);
      areas.push(area);
    });
    entry.box.addEventListener('change', function () {
      entry.areas.forEach(function (a) { a.box.checked = entry.box.checked; });
      update();
    });
    themes.push(entry);
  });

  preview.id = 'builder-preview';
  preview.tabIndex = -1;
  var head = el('div', 'prompt-head', preview);
  var label = el('span', 'prompt-label', head);
  label.id = 'l-builder';
  label.textContent = 'Your prompt';
  var copy = el('button', 'copy', head);
  copy.type = 'button';
  copy.textContent = 'Copy prompt';
  copy.setAttribute('data-copy', 'builder-output');
  copy.setAttribute('aria-describedby', 'l-builder');
  // The preview sits above the choices, so a compact bar stays at the bottom while the
  // choices are on screen and the preview has scrolled out of view. Its copy button is a plain .copy
  // button, so the shared handler below gives it the same behavior and message.
  var bar = el('div', 'builder-bar', document.body);
  bar.hidden = true;
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Prompt summary');
  var barCount = el('span', 'builder-bar-count', bar);
  var barLink = el('a', '', bar);
  barLink.href = '#builder-preview';
  barLink.textContent = 'View prompt';
  var barCopy = el('button', 'copy', bar);
  barCopy.type = 'button';
  barCopy.textContent = 'Copy prompt';
  barCopy.setAttribute('data-copy', 'builder-output');
  var barState = { selected: false, choices: false, preview: false };
  function syncBar() {
    bar.hidden = !(barState.selected && barState.choices && !barState.preview);
  }
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        barState[e.target === choices ? 'choices' : 'preview'] = e.isIntersecting;
      });
      syncBar();
    });
    observer.observe(choices);
    observer.observe(preview);
  }
  var body = el('div', 'prompt-body', preview);
  var output = el('pre', 'builder-output', body);
  output.id = 'builder-output';
  output.setAttribute('aria-labelledby', 'l-builder');
  // Same expand button as the two starting prompts, wired by the shared handler below.
  var expand = el('button', 'prompt-expand', preview);
  expand.type = 'button';
  expand.textContent = 'Expand';
  expand.setAttribute('aria-expanded', 'false');
  expand.setAttribute('aria-controls', 'builder-output');
  expand.setAttribute('aria-describedby', 'l-builder');
  var intro = text('part-intro');
  var repoLine = text('part-repo');
  var closing = text('part-closing');
  var emptyText = 'Pick a theme below to build your prompt.';

  function themeBlocks(t) {
    var chosen = t.areas.filter(function (a) { return a.box.checked; });
    if (!chosen.length) return [];
    if (chosen.length === t.areas.length) {
      return [[t.about].concat(partLines(t.whole)).join('\n')];
    }
    return [t.about].concat(chosen.map(function (a) {
      return ['**' + a.name + '**'].concat(partLines(a.raw)).join('\n');
    }));
  }
  function build() {
    var needsRepo = areas.some(function (a) { return a.box.checked && a.repo; });
    var blocks = [intro];
    if (needsRepo) blocks.push(repoLine);
    themes.forEach(function (t) { blocks = blocks.concat(themeBlocks(t)); });
    blocks.push(closing);
    var seen = {};
    return blocks.map(function (block) {
      return block.split('\n').filter(function (line) {
        var key = line.trim();
        if (!key) return true;
        if (seen[key]) return false;
        seen[key] = true;
        return true;
      }).join('\n');
    }).filter(Boolean).join('\n\n');
  }
  function update() {
    var selected = areas.filter(function (a) { return a.box.checked; }).length;
    themes.forEach(function (t) {
      var on = t.areas.filter(function (a) { return a.box.checked; }).length;
      t.box.checked = on === t.areas.length;
      t.box.indeterminate = on > 0 && on < t.areas.length;
      t.counter.textContent = on + ' of ' + t.areas.length + ' areas';
    });
    count.textContent = selected + ' of ' + areas.length + ' areas selected';
    copy.disabled = selected === 0;
    barCount.textContent = count.textContent;
    barState.selected = selected > 0;
    syncBar();
    output.textContent = selected === 0 ? emptyText : build();
    output.classList.toggle('empty', selected === 0);
    preview.classList.toggle('is-empty', selected === 0);
    expand.hidden = selected === 0;
  }
  areas.forEach(function (a) { a.box.addEventListener('change', update); });
  update();
  source.parentNode.insertBefore(ui, source);
  source.hidden = true;
})();
(function () {
  document.querySelectorAll('.prompt-expand').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var prompt = btn.closest('.prompt');
      var open = prompt.classList.toggle('open');
      btn.textContent = open ? 'Collapse' : 'Expand';
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  document.querySelectorAll('.copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var pre = document.getElementById(btn.getAttribute('data-copy'));
      if (!pre) return;
      var text = pre.textContent;
      function done() {
        var original = btn.textContent;
        var status = document.getElementById('copy-status');
        btn.textContent = 'Copied';
        btn.classList.add('copied');
        status.textContent = 'Prompt copied to clipboard.';
        setTimeout(function () {
          btn.textContent = original;
          btn.classList.remove('copied');
          status.textContent = '';
        }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(fallback);
      } else {
        fallback();
      }
      function fallback() {
        var r = document.createRange();
        r.selectNodeContents(pre);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(r);
        try { document.execCommand('copy'); done(); } catch (e) { /* no-op */ }
        sel.removeAllRanges();
      }
    });
  });
})();
