export {};

const menu = document.querySelector<HTMLDetailsElement>('#mobile-menu');
menu?.addEventListener('click', (event) => {
  if (event.target instanceof Element && event.target.closest('a')) menu.open = false;
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu?.open) {
    menu.open = false;
    menu.querySelector('summary')?.focus();
  }
});
document.addEventListener('click', (event) => {
  if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
});

const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-section]')];
const sections = [...new Set(links.map(link => link.dataset.section ?? ''))]
  .map(id => document.getElementById(id))
  .filter((section): section is HTMLElement => section !== null);
let scheduled = false;
function updateNavigation() {
  scheduled = false;
  const section = sections.filter(item => item.getBoundingClientRect().top <= 140).at(-1);
  for (const link of links) {
    const active = section?.id === link.dataset.section;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', () => {
  if (!scheduled) requestAnimationFrame(updateNavigation);
  scheduled = true;
}, { passive: true });
updateNavigation();

const catalog = document.querySelector('[data-catalog]');
const filters = catalog?.querySelector<HTMLElement>('[data-filters]');
const filterStatus = catalog?.querySelector<HTMLElement>('[data-filter-status]');
const buttons = [...(filters?.querySelectorAll<HTMLButtonElement>('[data-filter]') ?? [])];
const cards = [...(catalog?.querySelectorAll<HTMLDetailsElement>('[data-service]') ?? [])];
const groups = [...(catalog?.querySelectorAll<HTMLElement>('[data-service-group]') ?? [])];
if (filters) filters.hidden = false;
for (const button of buttons) {
  button.addEventListener('click', () => {
    const mode = button.dataset.filter;
    for (const candidate of buttons) candidate.setAttribute('aria-pressed', String(candidate === button));
    for (const card of cards) {
      card.hidden = !(mode === 'all' || mode === card.dataset.service || (mode === 'roadmap' && card.hasAttribute('data-future')));
    }
    for (const group of groups) {
      group.hidden = !group.querySelector('[data-service]:not([hidden])');
      // The collapsed future-services group opens while a filter is active so matches are visible.
      if (group instanceof HTMLDetailsElement && group.hasAttribute('data-collapsible')) group.open = mode !== 'all' || group.hasAttribute('data-open-default');
    }
    if (filterStatus) filterStatus.textContent = filterStatus.dataset.template?.replace('{count}', String(cards.filter(card => !card.hidden).length)) ?? '';
  });
}

function revealService(hash: string) {
  if (!hash.startsWith('#service-')) return;
  const target = document.getElementById(hash.slice(1));
  if (!(target instanceof HTMLDetailsElement) || !catalog?.contains(target)) return;
  if (target.hidden) buttons.find(button => button.dataset.filter === 'all')?.click();
  const group = target.closest('details[data-service-group]');
  if (group instanceof HTMLDetailsElement) group.open = true;
  target.open = true;
}
document.addEventListener('click', event => {
  if (!(event.target instanceof Element) || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest<HTMLAnchorElement>('a[href^="#service-"]');
  if (link) revealService(link.hash);
});
window.addEventListener('hashchange', () => revealService(location.hash));
revealService(location.hash);

const dialog = document.querySelector<HTMLDialogElement>('#screenshot-viewer');
const image = dialog?.querySelector('img');
const title = dialog?.querySelector('h3');
let opener: HTMLAnchorElement | null = null;
for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-screenshot]')) {
  const thumbnail = link.querySelector('img');
  const fallback = () => { link.closest('figure')?.setAttribute('hidden', ''); };
  thumbnail?.addEventListener('error', fallback);
  if (thumbnail?.complete && !thumbnail.naturalWidth) fallback();
  link.addEventListener('click', (event) => {
    if (!dialog || !image || !title || !thumbnail || !dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    image.src = link.href;
    image.alt = thumbnail.alt;
    title.textContent = link.dataset.title ?? '';
    dialog.showModal();
  });
}
dialog?.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog?.addEventListener('close', () => opener?.focus());
