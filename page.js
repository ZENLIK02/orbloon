{ // comparison bars and team section
const O = OrbloonOrbit, $ = i => document.getElementById(i), T = globalThis.ORBLOON_TEAM, DRAFT = location.hash === '#draft'; // open the page with #draft to see what is still missing

const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
document.querySelectorAll('.vs [data-k]').forEach(c => { const r = O.decay(c.dataset.k, 550, 'cycle', 'tumble'); c.textContent = r[r.length-1][0].toFixed(1); });
T.members.forEach((m, i) => { const li = el('li', m.name ? 'done' : ''); if (m.photo) { const i = el('img'); i.src = m.photo; i.alt = m.name; li.append(i); } li.append(el('b', '', m.name || `Member ${i+1}`), m.role || (DRAFT ? 'Role to add' : '')); $('people').append(li); });
if ((T.quotes || []).length) { $('voices').hidden = false; T.quotes.forEach(q => { const d = el('div'); d.append(el('p','','“'+q.text+'”'), el('small','',q.name+', '+q.role)); $('quotes').append(d); }); }
const id = (T.video.match(/(?:v=|youtu\.be\/|embed\/|vimeo\.com\/)([\w-]+)/)||[])[1], more = $('more');
if (id) { const v = el('div','video'), f = document.createElement('iframe'); f.src = (T.video.includes('vimeo') ? 'https://player.vimeo.com/video/' : 'https://www.youtube-nocookie.com/embed/')+id; f.title = 'Orbloon video'; f.allowFullscreen = true; v.append(f); $('video').append(v); } else if (DRAFT) $('video').append(el('p','todo','Video to add'));
if (T.story || DRAFT) more.append(el('p', T.story ? '' : 'todo', T.story || 'Our story to add')); if (T.coach) more.append(el('p','','Coach: '+T.coach));
if (T.email) { const p = el('p','','Contact: '), a = el('a','',T.email); a.href = 'mailto:'+T.email; p.append(a); more.append(p); } else if (DRAFT) more.append(el('p','todo','Contact email to add'));
{ const tabs = document.querySelector('.tabs'), panes = [...document.querySelectorAll('.pane')], pick = i => { tabs.style.setProperty('--i',i); panes.forEach((e,k) => { e.hidden = k !== i; }); }; tabs.onchange = e => pick(+e.target.value); pick(0); }
// sections sharpen as they arrive
if (!matchMedia('(prefers-reduced-motion:reduce)').matches) { const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' }); document.querySelectorAll('.white > .in').forEach(e => { e.classList.add('rv'); io.observe(e); }); }
}
