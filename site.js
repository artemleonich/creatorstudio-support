const menu = document.querySelector('header details');
document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
const gallery = document.querySelector('.gallery');
if (gallery) {
  const shots = [...gallery.querySelectorAll('img')];
  const keys = [...gallery.querySelectorAll('button')];
  const show = i => {
    const index = (i + shots.length) % shots.length;
    keys.forEach((key, j) => {
      key.setAttribute('aria-pressed', String(index === j));
      shots[j].hidden = index !== j;
    });
  };
  keys.forEach((key, i) => key.addEventListener('click', () => show(i)));
  let start;
  gallery.addEventListener('touchstart', e => {start = e.touches[0];}, {passive:true});
  gallery.addEventListener('touchend', e => {
    if (!start) return;
    const t = e.changedTouches[0], dx = start.clientX - t.clientX;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(start.clientY - t.clientY))
      show(shots.findIndex(s => !s.hidden) + Math.sign(dx));
  });
  gallery.querySelector('.switch').hidden = false;
}

// Also let the owner open the packaged preview directly from Finder.
if (location.protocol === 'file:') {
  for (const link of document.links) {
    const url = new URL(link.href);
    if (url.protocol === 'file:' && url.pathname.endsWith('/')) {
      url.pathname += 'index.html';
      link.href = url.href;
    }
  }
}
