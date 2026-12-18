const header = document.querySelector<HTMLElement>('.site-header')!;
const toggle = header.querySelector<HTMLButtonElement>('#mobile')!;
const triggers = header.querySelectorAll<HTMLButtonElement>('.trigger');
const narrow = matchMedia('(max-width: 1000px)');
let timer: number;
function panel(active?: HTMLButtonElement) {
  clearTimeout(timer);
  for (const button of triggers) {
    button.setAttribute('aria-expanded', String(button === active));
    document.getElementById(button.getAttribute('aria-controls')!)!.inert =
      button !== active;
  }
}
function close() {
  panel();
  toggle.setAttribute('aria-expanded', 'false');
}
toggle.onclick = () => {
  const open = toggle.ariaExpanded !== 'true';
  close();
  toggle.setAttribute('aria-expanded', String(open));
};
for (const trigger of triggers) {
  const entry = trigger.parentElement!;
  let hover = false;
  entry.onpointerenter = (e) => {
    if (!narrow.matches && e.pointerType === 'mouse') {
      hover = trigger.ariaExpanded !== 'true';
      panel(trigger);
    }
  };
  entry.onpointerleave = () => {
    hover = false;
    if (!narrow.matches && !entry.querySelector('.panel :focus'))
      timer = window.setTimeout(() => panel(), 150);
  };
  trigger.onclick = (e) => {
    panel(
      (hover && e.detail > 0) || trigger.ariaExpanded !== 'true'
        ? trigger
        : undefined,
    );
    hover = false;
  };
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const trigger = header.querySelector<HTMLButtonElement>(
      '.trigger[aria-expanded=true]',
    );
    if (trigger) {
      panel();
      trigger.focus();
    } else if (toggle.ariaExpanded === 'true') {
      close();
      toggle.focus();
    }
  }
});
for (const event of ['focusin', 'click'])
  document.addEventListener(event, (e) => {
    if (
      !header.contains(e.target as Node) ||
      (event === 'click' && (e.target as Element).closest('a'))
    )
      close();
    else if (
      !(e.target as Element).closest('.entry:has(.trigger[aria-expanded=true])')
    )
      panel();
  });
narrow.addEventListener('change', close);
const scrollState = () => header.classList.toggle('scrolled', scrollY > 35);
addEventListener('scroll', scrollState, { passive: true });
scrollState();
header.classList.add('enhanced');
export {};
