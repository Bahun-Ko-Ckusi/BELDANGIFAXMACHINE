// The mushrooms on the first screen grow while the page rises over them and shrink again on the way back. The pictures
// are the game's own mushrooms with the game's own growth, from a pin to an open cap. A phone gets one, picked at random.
{
  const garden = document.querySelector('.garden');
  const phone = matchMedia('(max-width: 700px), (max-height: 500px)');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvases = [...garden.querySelectorAll('canvas')];

  // never the same one twice in a row, and not the tiny one
  const before = sessionStorage.getItem('mushroom');
  const choice = canvases.filter(({ dataset: { mushroom } }) => mushroom !== before && mushroom !== 'pinwheel');
  const picked = choice[Math.floor(Math.random() * choice.length)];
  picked.classList.add('picked');
  sessionStorage.setItem('mushroom', picked.dataset.mushroom);

  const beds = canvases.map((canvas, i) => ({
    canvas, sheet: null, picture: null, asked: false, at: 0, shown: -1,
    // how far each one is at the top of the page, and how late it follows: no two are the same age
    young: 0.53 + i * 3 % 7 * 0.02,
    late: i * 5 % 7 * 0.02,
  }));
  const sizes = fetch('media/grow/grow.json?v=7').then(answer => answer.json());
  let running = false, last = 0;

  function plant() {
    beds.forEach(async bed => {
      if (bed.asked || (phone.matches && bed.canvas !== picked)) return;
      bed.asked = true;
      const picture = new Image();
      picture.src = `media/grow/${bed.canvas.dataset.mushroom}.webp?v=7`;
      try {
        bed.sheet = (await sizes)[bed.canvas.dataset.mushroom];
        await picture.decode();
        // a bitmap stays unpacked, or the browser may stop to unpack the sheet in the middle of a scroll
        bed.picture = await createImageBitmap(picture);
      } catch {
        return;
      }
      bed.canvas.width = bed.sheet.wide;
      bed.canvas.height = bed.sheet.high;
      wake();
    });
  }

  function draw(bed) {
    const { frames, wide, high } = bed.sheet;
    const i = Math.round(bed.at * (frames.length - 1));
    if (i === bed.shown) return;
    bed.shown = i;
    const [x, y, w, h, left, top] = frames[i];
    const pen = bed.canvas.getContext('2d');
    pen.clearRect(0, 0, wide, high);
    pen.drawImage(bed.picture, x, y, w, h, left, top, w, h);
  }

  function step(now) {
    // a frame's time can lie a little before the moment it was asked for
    const passed = Math.min(Math.max(now - last, 0), 100) / 1000;
    last = now;
    const film = document.documentElement.classList.contains('loading');
    // all grown before the page has risen to their caps
    const scrolled = scrollY / (garden.offsetHeight * 0.5);
    running = film;
    beds.forEach(bed => {
      if (!bed.picture) return;
      const more = Math.min(1, Math.max(0, (scrolled - bed.late) / 0.88));
      const goal = film ? 0 : bed.young + (1 - bed.young) * more;
      bed.at = calm ? 1 : bed.at + (goal - bed.at) * (1 - Math.exp(-passed * 7));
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
