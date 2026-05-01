const searchInput = document.querySelector('#searchInput');
const categoryFilter = document.querySelector('#categoryFilter');
const cards = Array.from(document.querySelectorAll('.item'));
const modal = document.querySelector('#productModal');
const modalClose = document.querySelector('.modal-close');
const modalCat = document.querySelector('#modalCat');
const modalName = document.querySelector('#modalName');
const modalDesc = document.querySelector('#modalDesc');

function applyFilters() {
  const query = (searchInput?.value || '').trim().toLowerCase();
  const category = categoryFilter?.value || 'all';

  cards.forEach((card) => {
    const name = (card.dataset.name || '').toLowerCase();
    const cardCategory = card.dataset.category || '';
    const matchesQuery = !query || name.includes(query);
    const matchesCategory = category === 'all' || cardCategory === category;
    card.classList.toggle('hidden', !(matchesQuery && matchesCategory));
  });
}

function openModalFromCard(card) {
  if (!modal || !modalCat || !modalName || !modalDesc) return;
  const cat = card.querySelector('.cat')?.textContent || '';
  modalCat.textContent = cat;
  modalName.textContent = card.dataset.name || '';
  modalDesc.textContent = card.dataset.description || '';
  modal.showModal();
}

if (searchInput) searchInput.addEventListener('input', applyFilters);
if (categoryFilter) categoryFilter.addEventListener('change', applyFilters);

cards.forEach((card) => {
  card.addEventListener('click', (event) => {
    // Keep product page link behavior intact.
    if (event.target.closest('a, button')) return;
    const link = card.querySelector('a[href]');
    if (link) {
      window.open(link.href, '_blank', 'noopener,noreferrer');
    }
  });

  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openModalFromCard(card);
    }
  });

  const quickView = card.querySelector('.quick-view');
  if (quickView) {
    quickView.addEventListener('click', (event) => {
      event.stopPropagation();
      openModalFromCard(card);
    });
  }
});

if (modalClose && modal) {
  modalClose.addEventListener('click', () => {
    modal.close();
  });

  modal.addEventListener('click', (event) => {
    const bounds = modal.getBoundingClientRect();
    const outsideClick =
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom;

    if (outsideClick) {
      modal.close();
    }
  });
}
