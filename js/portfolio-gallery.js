/**
 * Portfolio gallery with filtering and modal functionality
 */

(function() {
    'use strict';

    const PortfolioGallery = {
        
        currentIndex: 0,
        items: [],
        filteredItems: [],
        
        /**
         * Initialize portfolio gallery
         */
        init() {
            this.setupGallery();
            this.setupFiltering();
            this.setupModal();
            this.setupKeyboardNavigation();
            this.setupTouchGestures();
        },

        /**
         * Setup gallery structure
         */
        setupGallery() {
            const gallery = document.querySelector('.portfolio-grid');
            if (!gallery) return;

            // Collect portfolio items
            this.items = Array.from(gallery.querySelectorAll('.portfolio-item'));
            this.filteredItems = [...this.items];

            // Setup item interactions
            this.items.forEach((item, index) => {
                item.dataset.index = index;
                this.setupItemEvents(item);
            });

            // Initialize AOS animations
            this.initAnimations();
        },

        /**
         * Setup filtering functionality
         */
        setupFiltering() {
            const filterButtons = document.querySelectorAll('.filter-btn');
            if (!filterButtons.length) return;

            filterButtons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const filter = btn.dataset.filter;
                    this.filterItems(filter);
                    this.setActiveFilter(btn);
                });
            });
        },

        /**
         * Filter portfolio items
         */
        filterItems(filter) {
            const gallery = document.querySelector('.portfolio-grid');
            
            // Hide all items
            this.items.forEach(item => {
                item.style.display = 'none';
                item.classList.remove('show');
            });

            // Filter items
            if (filter === 'all') {
                this.filteredItems = [...this.items];
            } else {
                this.filteredItems = this.items.filter(item => 
                    item.dataset.category === filter
                );
            }

            // Show filtered items with animation
            this.animateItems();
            
            // Update counter
            this.updateCounter();
        },

        /**
         * Animate filtered items
         */
        animateItems() {
            this.filteredItems.forEach((item, index) => {
                setTimeout(() => {
                    item.style.display = 'block';
                    item.classList.add('show');
                    
                    // Trigger AOS refresh
                    if (typeof AOS !== 'undefined') {
                        AOS.refresh();
                    }
                }, index * 100);
            });
        },

        /**
         * Set active filter button
         */
        setActiveFilter(activeBtn) {
            const filterButtons = document.querySelectorAll('.filter-btn');
            filterButtons.forEach(btn => btn.classList.remove('active'));
            activeBtn.classList.add('active');
        },

        /**
         * Update items counter
         */
        updateCounter() {
            const counter = document.querySelector('.portfolio-counter');
            if (counter) {
                counter.textContent = `Показано ${this.filteredItems.length} из ${this.items.length} работ`;
            }
        },

        /**
         * Setup item events
         */
        setupItemEvents(item) {
            // Click to open modal
            item.addEventListener('click', () => {
                const index = parseInt(item.dataset.index);
                this.openModal(index);
            });

            // Hover effects
            item.addEventListener('mouseenter', () => {
                this.showItemOverlay(item);
            });

            item.addEventListener('mouseleave', () => {
                this.hideItemOverlay(item);
            });
        },

        /**
         * Show item overlay
         */
        showItemOverlay(item) {
            const overlay = item.querySelector('.portfolio-overlay');
            if (overlay) {
                overlay.style.opacity = '1';
                overlay.style.transform = 'translateY(0)';
            }
        },

        /**
         * Hide item overlay
         */
        hideItemOverlay(item) {
            const overlay = item.querySelector('.portfolio-overlay');
            if (overlay) {
                overlay.style.opacity = '0';
                overlay.style.transform = 'translateY(20px)';
            }
        },

        /**
         * Setup modal functionality
         */
        setupModal() {
            this.createModal();
            this.setupModalEvents();
        },

        /**
         * Create modal structure
         */
        createModal() {
            const modalHTML = `
                <div id="portfolioModal" class="portfolio-modal">
                    <div class="modal-backdrop"></div>
                    <div class="modal-content">
                        <button class="modal-close" aria-label="Закрыть">&times;</button>
                        <div class="modal-image-container">
                            <img class="modal-image" src="" alt="">
                        </div>
                        <div class="modal-info">
                            <h3 class="modal-title"></h3>
                            <p class="modal-description"></p>
                            <div class="modal-details">
                                <span class="modal-category"></span>
                                <span class="modal-date"></span>
                            </div>
                        </div>
                        <div class="modal-navigation">
                            <button class="modal-prev" aria-label="Предыдущая">&larr;</button>
                            <span class="modal-counter"></span>
                            <button class="modal-next" aria-label="Следующая">&rarr;</button>
                        </div>
                    </div>
                </div>
            `;

            document.body.insertAdjacentHTML('beforeend', modalHTML);
            this.modal = document.getElementById('portfolioModal');
        },

        /**
         * Setup modal events
         */
        setupModalEvents() {
            // Close events
            this.modal.querySelector('.modal-close').addEventListener('click', () => {
                this.closeModal();
            });

            this.modal.querySelector('.modal-backdrop').addEventListener('click', () => {
                this.closeModal();
            });

            // Navigation events
            this.modal.querySelector('.modal-prev').addEventListener('click', () => {
                this.navigatePrev();
            });

            this.modal.querySelector('.modal-next').addEventListener('click', () => {
                this.navigateNext();
            });
        },

        /**
         * Open modal with item
         */
        openModal(index) {
            this.currentIndex = index;
            this.updateModalContent();
            this.modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Trigger animation
            setTimeout(() => {
                this.modal.querySelector('.modal-content').classList.add('active');
            }, 10);
        },

        /**
         * Close modal
         */
        closeModal() {
            this.modal.classList.remove('active');
            this.modal.querySelector('.modal-content').classList.remove('active');
            document.body.style.overflow = '';
        },

        /**
         * Update modal content
         */
        updateModalContent() {
            const item = this.filteredItems[this.currentIndex];
            if (!item) return;

            const img = item.querySelector('img');
            const title = item.dataset.title || '';
            const description = item.dataset.description || '';
            const category = item.dataset.category || '';
            const date = item.dataset.date || '';

            this.modal.querySelector('.modal-image').src = img.dataset.large || img.src;
            this.modal.querySelector('.modal-image').alt = img.alt;
            this.modal.querySelector('.modal-title').textContent = title;
            this.modal.querySelector('.modal-description').textContent = description;
            this.modal.querySelector('.modal-category').textContent = this.getCategoryName(category);
            this.modal.querySelector('.modal-date').textContent = date;
            
            this.updateModalCounter();
        },

        /**
         * Update modal counter
         */
        updateModalCounter() {
            const counter = this.modal.querySelector('.modal-counter');
            counter.textContent = `${this.currentIndex + 1} / ${this.filteredItems.length}`;
        },

        /**
         * Navigate to previous item
         */
        navigatePrev() {
            this.currentIndex = (this.currentIndex - 1 + this.filteredItems.length) % this.filteredItems.length;
            this.updateModalContent();
        },

        /**
         * Navigate to next item
         */
        navigateNext() {
            this.currentIndex = (this.currentIndex + 1) % this.filteredItems.length;
            this.updateModalContent();
        },

        /**
         * Setup keyboard navigation
         */
        setupKeyboardNavigation() {
            document.addEventListener('keydown', (e) => {
                if (!this.modal.classList.contains('active')) return;

                switch (e.key) {
                    case 'Escape':
                        this.closeModal();
                        break;
                    case 'ArrowLeft':
                        this.navigatePrev();
                        break;
                    case 'ArrowRight':
                        this.navigateNext();
                        break;
                }
            });
        },

        /**
         * Setup touch gestures
         */
        setupTouchGestures() {
            let touchStartX = 0;
            let touchEndX = 0;

            this.modal.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            });

            this.modal.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                this.handleSwipe();
            });

            function handleSwipe() {
                const swipeThreshold = 50;
                const diff = touchStartX - touchEndX;

                if (Math.abs(diff) > swipeThreshold) {
                    if (diff > 0) {
                        this.navigateNext();
                    } else {
                        this.navigatePrev();
                    }
                }
            }
        },

        /**
         * Initialize animations
         */
        initAnimations() {
            // Custom AOS settings for portfolio
            const portfolioItems = document.querySelectorAll('.portfolio-item');
            portfolioItems.forEach((item, index) => {
                item.setAttribute('data-aos', 'fade-up');
                item.setAttribute('data-aos-delay', (index % 3) * 100);
            });
        },

        /**
         * Get category display name
         */
        getCategoryName(category) {
            const categories = {
                'repair-tech': 'Ремонт техники',
                'repair-apartment': 'Ремонт квартир',
                'plumbing': 'Сантехника',
                'electric': 'Электрика',
                'furniture': 'Сборка мебели',
                'other': 'Другие работы'
            };
            return categories[category] || category;
        },

        /**
         * Load more items
         */
        loadMore() {
            const hiddenItems = this.filteredItems.filter(item => 
                item.style.display === 'none'
            );

            hiddenItems.slice(0, 6).forEach(item => {
                item.style.display = 'block';
                item.classList.add('show');
            });

            // Hide load more button if no more items
            if (hiddenItems.length <= 6) {
                const loadMoreBtn = document.querySelector('.load-more-btn');
                if (loadMoreBtn) {
                    loadMoreBtn.style.display = 'none';
                }
            }
        }
    };

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => PortfolioGallery.init());
    } else {
        PortfolioGallery.init();
    }

    // Expose globally
    window.PortfolioGallery = PortfolioGallery;

})();