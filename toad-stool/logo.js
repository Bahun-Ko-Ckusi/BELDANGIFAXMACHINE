// The frog prints out of every logo with data-print while the mouse is on it. The same file is on both our sites.
{
  // the sheet's first pictures push him out of the machine, the rest is his dance, which goes round
  const PRINT = 20, ROUND = 72, ACROSS = 12, DOWN = 8;
  const { pictures } = document.currentScript.dataset;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sheets = {};

  function sheet(name) {
    return sheets[name] ??= new Promise((done, failed) => {
      const picture = new Image();
      picture.onload = () => done(picture);
      picture.onerror = failed;
      picture.src = `${pictures}${name}.webp?v=5`;
    });
  }

  function prints(logo) {
    const name = logo.dataset.print;
    const frog = 'frog' in logo.dataset;
    const box = document.createElement('span');
    const canvas = document.createElement('canvas');
    const pen = canvas.getContext('2d');
    box.className = 'print';
    canvas.setAttribute('aria-hidden', 'true');
    logo.before(box);
    box.append(logo, canvas);
    // the pictures reach half a logo's width over a machine without a frog, so that both machines lie on each other
    canvas.style.top = `${(frog ? -0.0044 : -0.4918) * logo.getAttribute('width') / logo.getAttribute('height') * 100}%`;

    let over = false, running = false, at = 0, last = 0, picture;

    function step(now) {
      // a frame's time can lie a little before the moment it was asked for
    const passed = Math.min(Math.max(now - last, 0), 100) / 1000;
      last = now;
      if (over) {
        at += passed * (at < PRINT ? 26 : 15);
        if (at >= PRINT + ROUND) at -= ROUND;
      } else if (frog) {
        // on to the end of the round, where he stands like in the still logo
        at += passed * 90;
        if (at >= PRINT + ROUND) at = -1;
      } else {
        at = Math.min(at, PRINT) - passed * 40;
      }
      running = at >= 0;
      box.classList.toggle('printing', running);
      if (!running) { at = 0; return; }
      const w = picture.width / ACROSS, h = picture.height / DOWN, i = Math.floor(at);
      if (canvas.width !== w) { canvas.width = w; canvas.height = h; }
      pen.clearRect(0, 0, w, h);
      pen.drawImage(picture, i % ACROSS * w, Math.floor(i / ACROSS) * h, w, h, 0, 0, w, h);
      requestAnimationFrame(step);
    }

    async function start() {
      over = true;
      picture ??= await sheet(name).catch(() => null);
      if (!picture || running || !over) return;
      running = true;
      last = performance.now();
      requestAnimationFrame(step);
    }
    const stop = () => { over = false; };

    const place = logo.closest('a') ?? box;
    place.addEventListener('pointerenter', start);
    place.addEventListener('pointerleave', stop);
    place.addEventListener('focus', () => { if (place.matches(':focus-visible')) start(); });
    place.addEventListener('blur', stop);
    // there before the first mouse is
    addEventListener('load', () => sheet(name).catch(() => {}));
  }

  if (!calm) document.querySelectorAll('[data-print]').forEach(prints);
}
