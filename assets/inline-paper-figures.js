(() => {
  'use strict';
  const figures = [...document.querySelectorAll('figure.paper-excerpt')];
  if (!figures.length || !window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'paper-figure-viewer';
  dialog.setAttribute('aria-labelledby', 'paper-figure-title');
  dialog.innerHTML = '<header><strong id="paper-figure-title">论文图表</strong><button type="button" class="paper-figure-size" aria-pressed="false">放大细节</button><button type="button" class="paper-figure-close">关闭</button></header><div class="paper-figure-scroll"><img alt=""></div><p class="paper-figure-note"></p>';
  document.body.append(dialog);
  const img = dialog.querySelector('img'), size = dialog.querySelector('.paper-figure-size');
  const close = dialog.querySelector('.paper-figure-close'), scroll = dialog.querySelector('.paper-figure-scroll');
  let opener;
  const showLarger = state => {
    img.classList.toggle('is-full', state);
    size.setAttribute('aria-pressed', String(state));
    size.textContent = state ? '适应窗口' : '放大细节';
    if (!state) { scroll.scrollTop = 0; scroll.scrollLeft = 0; }
  };
  close.addEventListener('click', () => dialog.close());
  size.addEventListener('click', () => showLarger(!img.classList.contains('is-full')));
  img.addEventListener('click', () => showLarger(!img.classList.contains('is-full')));
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    img.removeAttribute('src');
    if (opener) opener.focus({preventScroll:true});
  });
  for (const fig of figures) {
    const original = fig.querySelector('img'), caption = fig.querySelector('figcaption');
    if (!original || !caption) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'paper-excerpt-zoom';
    button.setAttribute('aria-label', '放大：' + original.alt);
    button.setAttribute('aria-haspopup', 'dialog');
    original.before(button);
    button.append(original);
    button.addEventListener('click', () => {
      opener = button;
      img.src = original.currentSrc || original.src;
      img.alt = original.alt;
      img.style.setProperty('--image-width', (original.naturalWidth || original.width) + 'px');
      dialog.querySelector('strong').textContent = original.alt;
      dialog.querySelector('.paper-figure-note').textContent = caption.querySelector('.paper-excerpt-analysis').textContent;
      showLarger(false);
      dialog.showModal();
      close.focus();
    });
  }
})();
