const section = document.querySelector<HTMLElement>('.spotlight');
if (section) {
  const desktop = matchMedia('(min-width: 901px)');
  const stack = section.querySelector('.covers')!;
  const buttons = [...section.querySelectorAll('button')];
  const summaries = [...section.querySelectorAll<HTMLElement>('.summary')];
  const covers = [...section.querySelectorAll<HTMLElement>('.cover')];
  let active = -1;

  function show(index: number) {
    if (active === index) return;
    active = index;
    buttons.forEach((button, i) => {
      button.setAttribute('aria-expanded', String(i === index));
      summaries[i].hidden = i !== index;
      covers[i].classList.toggle('current', i === index);
    });
  }

  const sync = () => {
    if (!desktop.matches || section.querySelector('.summary :focus')) return;
    const middle = (innerHeight + 76) / 2;
    const index = covers.findIndex(cover => cover.getBoundingClientRect().bottom >= middle);
    show(index < 0 ? covers.length - 1 : index);
  };

  function layout() {
    covers.forEach((cover, i) => (desktop.matches ? stack : summaries[i]).append(cover));
    sync();
  }

  section.classList.add('interactive');
  show(0);
  layout();
  desktop.addEventListener('change', layout);
  addEventListener('scroll', sync, { passive: true });
  addEventListener('resize', sync);
  buttons.forEach((button, index) => {
    button.onclick = () => {
      show(!desktop.matches && active === index ? -1 : index);
      if (desktop.matches) covers[index].scrollIntoView({ block: 'center' });
    };
  });
}
export {};
