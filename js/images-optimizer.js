/**
 * Image optimization and lazy loading utilities
 */

(function() {
    'use strict';

    const ImageOptimizer = {
        
        /**
         * Initialize image optimization
         */
        init() {
            this.setupLazyLoading();
            this.setupImagePreloading();
            this.setupImageFormats();
            this.setupResponsiveImages();
        },

        /**
         * Setup lazy loading for images
         */
        setupLazyLoading() {
            // Use native lazy loading when available
            if ('loading' in HTMLImageElement.prototype) {
                const images = document.querySelectorAll('img[data-src]');
                images.forEach(img => {
                    img.src = img.dataset.src;
                    img.classList.add('lazy-loaded');
                });
            } else {
                // Fallback for older browsers
                this.setupIntersectionObserver();
            }
        },

        /**
         * Setup Intersection Observer for lazy loading
         */
        setupIntersectionObserver() {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        this.loadImage(img);
                        observer.unobserve(img);
                    }
                });
            }, {
                rootMargin: '50px 0px',
                threshold: 0.01
            });

            const lazyImages = document.querySelectorAll('img[data-src]');
            lazyImages.forEach(img => {
                imageObserver.observe(img);
            });
        },

        /**
         * Load image with fade-in effect
         */
        loadImage(img) {
            const src = img.dataset.src;
            const srcset = img.dataset.srcset;
            
            if (!src) return;

            const newImg = new Image();
            newImg.src = src;
            
            if (srcset) {
                newImg.srcset = srcset;
            }

            newImg.onload = () => {
                img.src = src;
                if (srcset) {
                    img.srcset = srcset;
                }
                img.classList.add('lazy-loaded');
                img.classList.remove('lazy');
                
                // Trigger fade-in animation
                img.style.opacity = '0';
                setTimeout(() => {
                    img.style.transition = 'opacity 0.3s ease-in-out';
                    img.style.opacity = '1';
                }, 100);
            };

            newImg.onerror = () => {
                img.src = img.dataset.fallback || '/images/placeholder.jpg';
                img.classList.add('error');
            };
        },

        /**
         * Preload critical images
         */
        setupImagePreloading() {
            const criticalImages = [
                '/images/hero-bg.jpg',
                '/images/master-photo.jpg',
                '/images/logo.png'
            ];

            criticalImages.forEach(src => {
                const img = new Image();
                img.src = src;
            });
        },

        /**
         * Setup responsive images with srcset
         */
        setupResponsiveImages() {
            const responsiveImages = document.querySelectorAll('img[data-responsive]');
            
            responsiveImages.forEach(img => {
                const sizes = img.dataset.sizes;
                const srcset = img.dataset.srcset;
                
                if (sizes) img.sizes = sizes;
                if (srcset) img.srcset = srcset;
            });
        },

        /**
         * Setup modern image formats (WebP, AVIF)
         */
        setupImageFormats() {
            this.checkWebPSupport().then(supported => {
                if (supported) {
                    document.documentElement.classList.add('webp');
                }
            });

            this.checkAVIFSupport().then(supported => {
                if (supported) {
                    document.documentElement.classList.add('avif');
                }
            });
        },

        /**
         * Check WebP support
         */
        checkWebPSupport() {
            return new Promise(resolve => {
                const webP = new Image();
                webP.onload = webP.onerror = () => {
                    resolve(webP.height === 2);
                };
                webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
            });
        },

        /**
         * Check AVIF support
         */
        checkAVIFSupport() {
            return new Promise(resolve => {
                const avif = new Image();
                avif.onload = avif.onerror = () => {
                    resolve(avif.height === 2);
                };
                avif.src = 'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUEAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgABogQEAwgMg8f8D///8WfhwB8+ErK42A=';
            });
        },

        /**
         * Optimize image for performance
         */
        optimizeImage(img, options = {}) {
            const defaults = {
                quality: 0.8,
                maxWidth: 1920,
                maxHeight: 1080
            };

            const config = { ...defaults, ...options };

            // Create canvas for resizing
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            
            let { width, height } = img;
            
            // Calculate new dimensions
            if (width > config.maxWidth || height > config.maxHeight) {
                const ratio = Math.min(config.maxWidth / width, config.maxHeight / height);
                width *= ratio;
                height *= ratio;
            }

            canvas.width = width;
            canvas.height = height;

            // Draw resized image
            ctx.drawImage(img, 0, 0, width, height);

            // Convert to blob
            return new Promise(resolve => {
                canvas.toBlob(resolve, 'image/jpeg', config.quality);
            });
        },

        /**
         * Create image placeholder
         */
        createPlaceholder(width, height) {
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            
            const ctx = canvas.getContext('2d');
            
            // Create gradient placeholder
            const gradient = ctx.createLinearGradient(0, 0, width, height);
            gradient.addColorStop(0, '#f3f4f6');
            gradient.addColorStop(1, '#e5e7eb');
            
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, width, height);
            
            return canvas.toDataURL();
        },

        /**
         * Get image dimensions
         */
        getImageDimensions(src) {
            return new Promise((resolve, reject) => {
                const img = new Image();
                img.onload = () => {
                    resolve({
                        width: img.naturalWidth,
                        height: img.naturalHeight,
                        aspectRatio: img.naturalWidth / img.naturalHeight
                    });
                };
                img.onerror = reject;
                img.src = src;
            });
        },

        /**
         * Setup image zoom functionality
         */
        setupImageZoom() {
            const zoomableImages = document.querySelectorAll('.zoomable');
            
            zoomableImages.forEach(img => {
                img.addEventListener('click', () => {
                    this.openImageModal(img.src, img.alt);
                });
            });
        },

        /**
         * Open image modal
         */
        openImageModal(src, alt) {
            const modal = document.createElement('div');
            modal.className = 'image-modal';
            modal.innerHTML = `
                <div class="modal-backdrop"></div>
                <div class="modal-content">
                    <img src="${src}" alt="${alt}" class="modal-image">
                    <button class="modal-close" aria-label="Закрыть">&times;</button>
                </div>
            `;

            document.body.appendChild(modal);

            // Close modal
            const closeModal = () => {
                modal.remove();
            };

            modal.querySelector('.modal-close').addEventListener('click', closeModal);
            modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);
            
            // Close on escape
            const escapeHandler = (e) => {
                if (e.key === 'Escape') {
                    closeModal();
                    document.removeEventListener('keydown', escapeHandler);
                }
            };
            document.addEventListener('keydown', escapeHandler);
        }
    };

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => ImageOptimizer.init());
    } else {
        ImageOptimizer.init();
    }

    // Expose globally
    window.ImageOptimizer = ImageOptimizer;

})();