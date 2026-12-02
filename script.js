(() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const apps = window.APPS;
  const state = { q: '', cat: 'All', free: false };

  // Theme: saved choice, else system preference
  const root = document.documentElement, btn = document.getElementById('theme');
  const setTheme = (t, save) => {
    root.dataset.theme = t;
    btn.textContent = t === 'dark' ? 'Light' : 'Dark';
    if (save) { try { localStorage.setItem('theme', t); } catch (e) {} }
  };
  let saved; try { saved = localStorage.getItem('theme'); } catch (e) {}
  setTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  btn.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true));

  document.getElementById('c-apps').textContent = apps.length;
  document.getElementById('c-alts').textContent = apps.reduce((n, a) => n + a.alternatives.length, 0);
  document.getElementById('c-free').textContent = apps.filter(a => a.free).length + apps.reduce((n, a) => n + a.alternatives.filter(x => x.free).length, 0);

  const counts = apps.reduce((m, a) => (m[a.category] = (m[a.category] || 0) + 1, m), {});
  const cats = document.getElementById('cats');
  cats.innerHTML = [['All', apps.length], ...Object.entries(counts)]
    .map(([c, n]) => `<li><button aria-pressed="${c === 'All'}" data-cat="${esc(c)}"><span>${esc(c)}</span> <small>${n}</small></button></li>`).join('');
  cats.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    state.cat = b.dataset.cat;
    cats.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    render();
  });

  const list = document.getElementById('list');
  function render() {
    const q = state.q.toLowerCase();
    const items = apps.filter(a =>
      (state.cat === 'All' || a.category === state.cat) && (!state.free || a.free) &&
      (!q || [a.name, a.category, a.description, ...a.alternatives.map(x => x.name)].join(' ').toLowerCase().includes(q)));
    list.innerHTML = items.length ? items.map(a => `
      <article class="row">
        <div class="num">${String(apps.indexOf(a) + 1).padStart(2, '0')}</div>
        <img class="logo" src="images/logos/${esc(a.logo)}" alt="" loading="lazy">
        <div>
          <div class="row-head">
            <h2 class="serif"><a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">${esc(a.name)}</a></h2>
            <span class="cat">${esc(a.category)}</span>
            ${a.free ? '<span class="free">● Free</span>' : ''}
          </div>
          <p class="desc">${esc(a.description)}</p>
          <ul class="alts">${a.alternatives.filter(x => !state.free || x.free).map(x => `
            <li>
              ${x.url ? `<a class="n" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.name)}</a>` : `<span class="n">${esc(x.name)}</span>`}
              ${x.builtin ? '<span class="badge">Built-in</span>' : ''}
              <span class="badge ${x.free ? 'f' : ''}">${x.free ? 'Free' : 'Paid'}</span>
              <span class="note">${esc(x.note)}</span>
            </li>`).join('')}
          </ul>
        </div>
      </article>`).join('') : '<p class="empty">Nothing matches that — yet.</p>';
  }
  const q = document.getElementById('q');
  q.addEventListener('input', () => { state.q = q.value.trim(); render(); });
  document.getElementById('free-only').addEventListener('change', e => { state.free = e.target.checked; render(); });
  render();
})();
