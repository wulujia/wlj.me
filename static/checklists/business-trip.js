// Destination filter and saved ticks for the business trip checklist.
// Without this script every layer stays visible.
(function () {
  // Same key and item text as the old research page, so saved ticks stay.
  const KEY = 'business-trip-checklist';
  const tools = document.getElementById('trip-tools');
  if (!tools) return;
  const root = tools.closest('.post-content');
  let state = { dest: 'all', done: {} };
  try { state = JSON.parse(localStorage.getItem(KEY)) || state; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  const boxes = Array.from(root.querySelectorAll('li > input[type="checkbox"]'));
  function text(box) { return box.closest('li').textContent.trim(); }

  function button(label, onClick) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.addEventListener('click', onClick);
    tools.append(b);
    return b;
  }
  const picks = [['all', '全部'], ['home', '国内'], ['us', '美国'], ['uk', '英国'], ['jp', '日本']].map(function (p) {
    const b = button(p[1], function () { state.dest = p[0]; save(); render(); });
    b.dataset.pick = p[0];
    return b;
  });
  const count = document.createElement('span');
  count.setAttribute('role', 'status');
  tools.append(count);
  button('清空勾选', function () {
    if (!confirm('清空所有勾选？')) return;
    state.done = {};
    boxes.forEach(function (b) { b.checked = false; });
    save();
    render();
  });

  function render() {
    const d = state.dest;
    root.querySelectorAll('[data-layer]').forEach(function (e) { e.hidden = d === 'home'; });
    root.querySelectorAll('[data-dest]').forEach(function (e) { e.hidden = d !== 'all' && e.dataset.dest !== d; });
    picks.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.pick === d)); });
    const shown = boxes.filter(function (b) { return !b.closest('[hidden]'); });
    count.textContent = '已勾 ' + shown.filter(function (b) { return b.checked; }).length + ' / ' + shown.length;
  }

  boxes.forEach(function (b) {
    const label = document.createElement('label');
    const li = b.closest('li');
    label.append(...li.childNodes);
    li.append(label);
    b.disabled = false;
    b.checked = !!state.done[text(b)];
    b.addEventListener('change', function () {
      if (b.checked) state.done[text(b)] = 1; else delete state.done[text(b)];
      save();
      render();
    });
  });
  tools.hidden = false;
  render();
})();
