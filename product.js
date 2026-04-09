const searchInput = document.getElementById('searchInput');
    const clearSearch = document.getElementById('clearSearch');
    const productGrid = document.getElementById('productGrid');
    const productCards = Array.from(document.querySelectorAll('.product-card'));
    const resultText = document.getElementById('resultText');
    const sortSelect = document.getElementById('sortSelect');
    const gridViewBtn = document.getElementById('gridViewBtn');
    const listViewBtn = document.getElementById('listViewBtn');
    const mobileFilterBtn = document.getElementById('mobileFilterBtn');
    const sidebar = document.getElementById('sidebar');
    const categoryItems = Array.from(document.querySelectorAll('.category-item'));


    function applyFilters() {
      const q = searchInput.value.trim().toLowerCase();
      const activeCategory = document.querySelector('.category-item.active')?.dataset?.category || 'all';

      let visibleCount = 0;
      productCards.forEach(card => {
        const title = (card.dataset.title || '').toLowerCase();
        const cat = (card.dataset.category || '').toLowerCase();
        const desc = (card.querySelector('.desc')?.textContent || '').toLowerCase();

        const matchesQuery = q === '' || title.includes(q) || desc.includes(q) || cat.includes(q);
        const matchesCategory = activeCategory === 'all' || cat === activeCategory;

        if (matchesQuery && matchesCategory) {
          card.style.display = '';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      resultText.textContent = `Showing ${visibleCount} product${visibleCount !== 1 ? 's' : ''}`;
      applySort(); 
    }

    clearSearch.addEventListener('click', () => {
      searchInput.value = '';
      searchInput.focus();
      applyFilters();
    });

    searchInput.addEventListener('input', () => applyFilters());

    categoryItems.forEach(item => {
      item.addEventListener('click', () => {
        categoryItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        if (window.innerWidth < 769) sidebar.classList.remove('visible');
        applyFilters();
      });
    });

    function applySort() {
      const mode = sortSelect.value;
      const visible = productCards.filter(c => c.style.display !== 'none');
      if (mode === 'price_low' || mode === 'price_high') {
        visible.sort((a, b) => {
          const pa = parseFloat(a.dataset.price || '0');
          const pb = parseFloat(b.dataset.price || '0');
          return mode === 'price_low' ? pa - pb : pb - pa;
        });
        visible.forEach(node => productGrid.appendChild(node));
      } 
    }
    sortSelect.addEventListener('change', applySort);
    gridViewBtn.addEventListener('click', () => {
      productGrid.classList.remove('list-view');
      productGrid.classList.add('grid-view');
      gridViewBtn.classList.add('active');
      listViewBtn.classList.remove('active');
    });
    listViewBtn.addEventListener('click', () => {
      productGrid.classList.remove('grid-view');
      productGrid.classList.add('list-view');
      listViewBtn.classList.add('active');
      gridViewBtn.classList.remove('active');
    });

    mobileFilterBtn.addEventListener('click', () => {
      sidebar.classList.toggle('visible');
    });


    document.addEventListener('click', (e) => {
      if (window.innerWidth < 769) {
        if (!sidebar.contains(e.target) && !mobileFilterBtn.contains(e.target)) {
          sidebar.classList.remove('visible');
        }
      }
    });

    // init
    applyFilters();