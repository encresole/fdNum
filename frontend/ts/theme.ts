// Appliquer le thème avant le premier rendu, même si le stockage est bloqué.
const root = document.documentElement;
let savedTheme = 'light';
try {
  if (localStorage.getItem('fdnum-theme') === 'dark') savedTheme = 'dark';
} catch {
  // Le choix restera valable pour cette page.
}
root.dataset.theme = savedTheme;

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector<HTMLButtonElement>('#theme')!;
  function updateTheme() {
    const dark = savedTheme === 'dark';
    root.dataset.theme = savedTheme;
    toggle.setAttribute('aria-pressed', String(dark));
    toggle.title = dark ? 'Passer au mode clair' : 'Passer au mode sombre';
  }
  updateTheme();
  toggle.hidden = false;
  toggle.onclick = () => {
    savedTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    updateTheme();
    try {
      localStorage.setItem('fdnum-theme', savedTheme);
    } catch {
      // Navigation privée ou stockage désactivé.
    }
  };
});
