// Shop page specific functionality
document.addEventListener('DOMContentLoaded', function () {
   const searchInput = document.getElementById('searchInput');
   const categoryFilter = document.getElementById('categoryFilter');
   const priceFilter = document.getElementById('priceFilter');
   const sortFilter = document.getElementById('sortFilter');
   const productGrid = document.getElementById('productGrid');
   const products = Array.from(document.querySelectorAll('.product-card'));

   // Search functionality
   searchInput.addEventListener('input', filterProducts);

   // Filter functionality
   categoryFilter.addEventListener('change', filterProducts);
   priceFilter.addEventListener('change', filterProducts);
   sortFilter.addEventListener('change', filterProducts);

   function filterProducts() {
      const searchTerm = searchInput.value.toLowerCase();
      const selectedCategory = categoryFilter.value;
      const selectedPrice = priceFilter.value;
      const selectedSort = sortFilter.value;

      products.forEach(product => {
         const productName = product.querySelector('h3').textContent.toLowerCase();
         const productDescription = product.querySelector('.product-description').textContent.toLowerCase();
         const productCategory = product.dataset.category;
         const productPrice = parseInt(product.dataset.price);

         // Search filter
         const matchesSearch = productName.includes(searchTerm) ||
            productDescription.includes(searchTerm) ||
            searchTerm === '';

         // Category filter
         const matchesCategory = selectedCategory === '' || productCategory === selectedCategory;

         // Price filter
         let matchesPrice = true;
         if (selectedPrice !== '') {
            const [min, max] = selectedPrice.split('-').map(val =>
               val === '+' ? Infinity : parseInt(val)
            );
            matchesPrice = productPrice >= min && (max === Infinity ? true : productPrice <= max);
         }

         // Show/hide product based on filters
         if (matchesSearch && matchesCategory && matchesPrice) {
            product.style.display = 'block';
            product.style.animation = 'fadeIn 0.5s ease-in';
         } else {
            product.style.display = 'none';
         }
      });

      // Sort products
      sortProducts(selectedSort);
   }

   function sortProducts(sortType) {
      const visibleProducts = products.filter(product =>
         product.style.display !== 'none'
      );

      const sortedProducts = [...visibleProducts].sort((a, b) => {
         const priceA = parseInt(a.dataset.price);
         const priceB = parseInt(b.dataset.price);
         const nameA = a.querySelector('h3').textContent;
         const nameB = b.querySelector('h3').textContent;

         switch (sortType) {
            case 'price-low':
               return priceA - priceB;
            case 'price-high':
               return priceB - priceA;
            case 'newest':
               return nameA.localeCompare(nameB);
            default:
               return 0; // Featured - keep original order
         }
      });

      // Reorder products in DOM
      sortedProducts.forEach(product => {
         productGrid.appendChild(product);
      });
   }

   // Add loading animation for products
   const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
   };

   const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
         if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
         }
      });
   }, observerOptions);

   // Observe all product cards
   products.forEach(product => {
      product.style.opacity = '0';
      product.style.transform = 'translateY(30px)';
      product.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(product);
   });

   // Enhanced search with debouncing
   let searchTimeout;
   searchInput.addEventListener('input', () => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
         filterProducts();
      }, 300);
   });

   // Add filter animation
   function animateFilterChange() {
      const filterContainer = document.querySelector('.filter-container');
      filterContainer.style.transform = 'scale(0.98)';
      setTimeout(() => {
         filterContainer.style.transform = 'scale(1)';
      }, 150);
   }

   categoryFilter.addEventListener('change', animateFilterChange);
   priceFilter.addEventListener('change', animateFilterChange);
   sortFilter.addEventListener('change', animateFilterChange);

   // Add keyboard shortcuts
   document.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey) {
         switch (e.key) {
            case 'f':
               e.preventDefault();
               searchInput.focus();
               break;
            case '1':
               e.preventDefault();
               categoryFilter.focus();
               break;
            case '2':
               e.preventDefault();
               priceFilter.focus();
               break;
            case '3':
               e.preventDefault();
               sortFilter.focus();
               break;
         }
      }
   });

   // Add filter count display
   function updateFilterCount() {
      const visibleCount = products.filter(product =>
         product.style.display !== 'none'
      ).length;

      const totalCount = products.length;

      // Create or update filter count display
      let countDisplay = document.querySelector('.filter-count');
      if (!countDisplay) {
         countDisplay = document.createElement('div');
         countDisplay.className = 'filter-count';
         countDisplay.style.cssText = `
                text-align: center;
                margin: 20px 0;
                color: #666;
                font-size: 0.9rem;
            `;
         productGrid.parentNode.insertBefore(countDisplay, productGrid);
      }

      countDisplay.textContent = `Showing ${visibleCount} of ${totalCount} products`;
   }

   // Update count after filtering
   const originalFilterProducts = filterProducts;
   filterProducts = function () {
      originalFilterProducts();
      updateFilterCount();
   };

   // Initialize count
   updateFilterCount();

   // Add "Clear Filters" functionality
   const clearFiltersBtn = document.createElement('button');
   clearFiltersBtn.textContent = 'Clear Filters';
   clearFiltersBtn.className = 'clear-filters-btn';
   clearFiltersBtn.style.cssText = `
        background: #667eea;
        color: white;
        border: none;
        padding: 8px 16px;
        border-radius: 20px;
        cursor: pointer;
        font-size: 0.9rem;
        margin-left: 10px;
        transition: all 0.3s ease;
    `;

   clearFiltersBtn.addEventListener('click', () => {
      searchInput.value = '';
      categoryFilter.value = '';
      priceFilter.value = '';
      sortFilter.value = 'featured';
      filterProducts();

      // Animate button
      clearFiltersBtn.style.transform = 'scale(0.95)';
      setTimeout(() => {
         clearFiltersBtn.style.transform = 'scale(1)';
      }, 150);
   });

   // Add clear filters button to filter container
   const filterOptions = document.querySelector('.filter-options');
   filterOptions.appendChild(clearFiltersBtn);

   // Add hover effects for filter buttons
   clearFiltersBtn.addEventListener('mouseenter', () => {
      clearFiltersBtn.style.background = '#5a6fd8';
      clearFiltersBtn.style.transform = 'translateY(-2px)';
   });

   clearFiltersBtn.addEventListener('mouseleave', () => {
      clearFiltersBtn.style.background = '#667eea';
      clearFiltersBtn.style.transform = 'translateY(0)';
   });
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .filter-container {
        transition: transform 0.3s ease;
    }

    .clear-filters-btn:hover {
        box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
    }
`;
document.head.appendChild(style); 