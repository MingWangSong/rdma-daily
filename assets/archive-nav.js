(() => {
  'use strict';
  const rail = document.querySelector('.rdma-rail');
  if (!rail) return;
  const root = new URL(rail.dataset.root, document.baseURI);
  const current = rail.dataset.current;
  const add = (tag, value) => {
    const el = document.createElement(tag);
    if (value) el.textContent = value;
    return el;
  };
  const linkTo = p => new URL(p.path,root).href;
  const menu = rail.querySelector('.rdma-nav-menu');
  const narrow = matchMedia('(max-width: 890px)');
  const sync = () => { menu.open = !narrow.matches; };
  sync();
  if (narrow.addEventListener) narrow.addEventListener('change', sync);
  const local = [...rail.querySelectorAll('.rdma-local a[href^="#"]')];
  local.forEach(a => a.addEventListener('click', () => { if (narrow.matches) menu.open = false; }));
  const targets = local.map(a => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  let pending = false;
  const highlight = () => {
    pending = false;
    let active = 0;
    for (let i=0;i<targets.length;i++) if (targets[i] && targets[i].getBoundingClientRect().top <= 128) active=i;
    local.forEach((a,i) => i === active ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
  };
  const requestHighlight = () => { if (!pending) { pending = true; requestAnimationFrame(highlight); } };
  addEventListener('scroll',requestHighlight,{passive:true}); highlight();
  const render = data => {
    if (!Array.isArray(data)) return;
    const shelf = rail.querySelector('.rdma-shelf');
    for (const [kind,label] of [['course','经典论文课'],['daily','早期论文日报'],['report','研究专题']]) {
      const group = data.filter(row => row.kind === kind);
      if (!group.length) continue;
      const fold = add('details'); fold.className = 'rdma-group';
      fold.open = group.some(row => row.path === current) || current === './' && kind === 'course';
      fold.append(add('summary', label + ' · ' + group.length));
      const list = add('ul');
      for (const row of group) {
        const li = add('li'), a = add('a');
        a.href = linkTo(row);
        if (row.path === current) a.setAttribute('aria-current', 'page');
        const meta = add('span', row.date + (row.number ? ' · 第 ' + row.number + ' 课' : ''));
        meta.className = 'rdma-nav-target';
        a.append(meta, document.createTextNode(row.title)); li.append(a); list.append(li);
      }
      fold.append(list); shelf.append(fold);
    }
    const pager = document.querySelector('.rdma-pager');
    const stream = data.filter(x => x.kind !== 'report');
    const idx = stream.findIndex(x => x.path === current);
    if (!pager || idx < 0) return;
    const next = stream[idx-1], prev = stream[idx+1];
    for (const [row,cls,label] of [[prev,'rdma-prev','← 上一期'],[next,'rdma-next','下一期 →']]) {
      let element = pager.querySelector('.'+cls);
      if (row) {
        if (!element) { element=add('a'); element.className=cls; if (cls==='rdma-prev') pager.prepend(element); else pager.append(element); }
        element.href=linkTo(row); element.replaceChildren(add('small',label+' · '+row.date), document.createTextNode(row.title));
      }
    }
  };
  // Stay on the browser's conditional cache path rather than reusing a fresh
  // cache entry for a catalog that changes with each issue.
  fetch(new URL('assets/archive-catalog.json', root), {cache: 'no-cache'})
    .then(response => response.ok ? response.json() : null)
    .then(render)
    .catch(() => {}); // Section links, archive index and static pager still work.
})();
