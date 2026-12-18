const form = document.querySelector('form');
form?.addEventListener('submit', () =>
  document.querySelector('.profiles')?.classList.add('filtering'),
);
addEventListener('pageshow', () =>
  document.querySelector('.filtering')?.classList.remove('filtering'),
);
export {};
