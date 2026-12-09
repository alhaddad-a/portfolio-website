// Progressive enhancement only: without JavaScript every entry is listed as plain HTML.
(function () {
  var groups = Array.prototype.slice.call(document.querySelectorAll('.iv-group'));
  if (!groups.length) return;
  var countEl = document.querySelector('[data-count]');
  var empty = document.querySelector('.r-empty');
  var reset = document.querySelector('.f-reset');
  var statusSel = document.getElementById('f-status');
  var params = new URLSearchParams(window.location.search);
  var state = { status: params.get('status') || '' };
  var focusCase = params.get('case') || '';
  var opened = {};

  groups.forEach(function (g) {
    var btn = g.querySelector('[data-show-group]');
    if (btn) btn.addEventListener('click', function () {
      opened[g.id] = true;
      apply(false);
      var rows = g.querySelectorAll('.iv');
      var next = rows[3] && rows[3].querySelector('a');
      if (next) next.focus();
    });
    if (focusCase && (' ' + g.getAttribute('data-cases') + ' ').indexOf(' ' + focusCase + ' ') > -1) opened[g.id] = true;
  });

  function matches(r) {
    var st = r.getAttribute('data-status');
    return !state.status || st === state.status || (state.status === 'open' && st === 'reopened');
  }

  function apply(updateUrl) {
    var filtered = Boolean(state.status);
    var visible = 0;
    groups.forEach(function (g) {
      var rows = Array.prototype.slice.call(g.querySelectorAll('.iv'));
      var limit = parseInt(g.querySelector('.iv-list').getAttribute('data-preview') || '0', 10);
      var full = filtered || opened[g.id];
      var total = 0, shown = 0;
      rows.forEach(function (r) {
        var ok = matches(r);
        if (ok) total++;
        var show = ok && (full || shown < limit);
        r.hidden = !show;
        if (show) shown++;
      });
      visible += shown;
      g.hidden = total === 0;
      var more = g.querySelector('.g-more');
      if (more) more.hidden = full || total <= limit;
    });
    if (statusSel) statusSel.value = state.status;
    if (countEl) countEl.textContent = visible;
    if (empty) empty.hidden = visible !== 0;
    if (reset) reset.hidden = !state.status;
    if (updateUrl) {
      var qs = state.status ? '?status=' + encodeURIComponent(state.status) : window.location.pathname;
      history.replaceState(null, '', qs + '#register');
    }
  }

  if (statusSel) statusSel.addEventListener('change', function () { state.status = statusSel.value; apply(true); });
  if (reset) reset.addEventListener('click', function () { state.status = ''; apply(true); });
  apply(false);
  if (focusCase) {
    var target = groups.filter(function (g) { return opened[g.id]; })[0];
    if (target) target.scrollIntoView();
  }
})();
