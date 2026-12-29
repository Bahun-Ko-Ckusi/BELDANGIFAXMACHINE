// The mushrooms on the first screen grow while you scroll down and shrink again on the way up. The pictures are the
// game's own models with the game's own growth, from a pin to an open cap. A phone gets one of them, picked at random.
{
  const GROWN = 47, ACROSS = 8, DOWN = 6;
  // how far they are at the top of the page
  const YOUNG = 0.42;
  const garden = document.querySelector('.garden');
  const hero = garden.closest('.hero');
  const stage = garden.closest('.stage');
  const phone = matchMedia('(max-width: 700px), (max-height: 500px)');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const beds = [...garden.querySelectorAll('canvas')].map((canvas, i) => ({
    canvas, picture: null, asked: false, at: 0, shown: -1,
    // they do not all open at the same moment
    late: i * 2 % 5 * 0.05,
  }));
  // never the same one twice in a row
  const others = beds.filter(bed => bed.canvas.dataset.mushroom !== sessionStorage.getItem('mushroom'));
  const picked = others[Math.floor(Math.random() * others.length)];
  picked.canvas.classList.add('picked');
  sessionStorage.setItem('mushroom', picked.canvas.dataset.mushroom);

  let running = false, last = 0;

  function plant() {
    beds.forEach(bed => {
      if (bed.asked || (phone.matches && bed !== picked)) return;
      bed.asked = true;
      const picture = new Image();
      picture.onload = () => { bed.picture = picture; wake(); };
      picture.src = `media/grow/${bed.canvas.dataset.mushroom}${phone.matches ? '_phone' : ''}.webp?v=5`;
    });
  }

  function draw(bed) {
    const i = Math.round(bed.at * GROWN);
    if (i === bed.shown) return;
    bed.shown = i;
    const { canvas, picture } = bed;
    const w = picture.width / ACROSS, h = picture.height / DOWN;
    // setting the size also clears the canvas
    canvas.width = w;
    canvas.height = h;
    canvas.getContext('2d').drawImage(picture, i % ACROSS * w, Math.floor(i / ACROSS) * h, w, h, 0, 0, w, h);
  }

  function step(now) {
    // a frame's time can lie a little before the moment it was asked for
    const passed = Math.min(Math.max(now - last, 0), 100) / 1000;
    last = now;
    const film = document.documentElement.classList.contains('loading');
    const way = hero.offsetHeight - stage.offsetHeight;
    const scrolled = way > 0 ? (stage.getBoundingClientRect().top - hero.getBoundingClientRect().top) / way : 1;
    running = film;
    beds.forEach(bed => {
      if (!bed.picture) return;
      const open = Math.min(1, Math.max(0, (scrolled - bed.late) / 0.75));
      const goal = film ? 0 : YOUNG + (1 - YOUNG) * open;
      bed.at = calm ? 1 : bed.at + (goal - bed.at) * (1 - Math.exp(-passed * 5));
      if (!calm && Math.abs(goal - bed.at) > 0.002) running = true;
      draw(bed);
    });
    if (running) requestAnimationFrame(step);
  }

  function wake() {
    if (running) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(step);
  }

  plant();
  phone.addEventListener('change', plant);
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', wake);
}
