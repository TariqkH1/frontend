// Enhanced Carousel Functionality
class EnhancedCarousel {
    constructor(carouselElement, options = {}) {
        this.carousel = carouselElement;
        this.container = this.carousel.querySelector('.carousel-container');
        this.items = this.carousel.querySelectorAll('.carousel-item');
        this.dots = this.carousel.querySelectorAll('.carousel-dot');
        
        // Options
        this.options = {
            itemsPerView: options.itemsPerView || this.getItemsPerView(),
            autoPlay: options.autoPlay !== false,
            autoPlayDelay: options.autoPlayDelay || 3000, // Faster auto-scroll (3 seconds)
            enableTouch: options.enableTouch !== false,
            enableMouseDrag: options.enableMouseDrag !== false,
            pauseOnHover: options.pauseOnHover !== false,
            infiniteLoop: options.infiniteLoop !== false,
            ...options
        };
        
        this.currentIndex = 0;
        this.maxIndex = Math.max(0, this.items.length - this.options.itemsPerView);
        this.isAnimating = false;
        this.autoPlayInterval = null;
        
        this.init();
    }
    
    getItemsPerView() {
        const width = window.innerWidth;
        if (width <= 480) return 1;
        if (width <= 768) return 2;
        return 3;
    }
    
    init() {
        this.setupNavigationButtons();
        this.setupDotNavigation();
        this.setupTouchEvents();
        this.setupMouseEvents();
        this.setupResizeHandler();
        this.updateCarousel();
        
        if (this.options.autoPlay) {
            this.startAutoPlay();
        }
        
        // Pause autoplay on hover if enabled
        if (this.options.pauseOnHover) {
            this.carousel.addEventListener('mouseenter', () => this.stopAutoPlay());
            this.carousel.addEventListener('mouseleave', () => {
                if (this.options.autoPlay) this.startAutoPlay();
            });
        }
        
        // Add visual indicator for auto-play
        this.addAutoPlayIndicator();
    }
    
    setupNavigationButtons() {
        const prevBtn = this.carousel.querySelector('.carousel-nav-arrow.prev');
        const nextBtn = this.carousel.querySelector('.carousel-nav-arrow.next');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.previousSlide());
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextSlide());
        }
    }
    
    setupDotNavigation() {
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });
    }
    
    setupTouchEvents() {
        if (!this.options.enableTouch) return;
        
        let startX = 0;
        let isDragging = false;
        
        this.container.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
            this.stopAutoPlay();
        });
        
        this.container.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
        });
        
        this.container.addEventListener('touchend', (e) => {
            if (!isDragging) return;
            isDragging = false;
            
            const endX = e.changedTouches[0].clientX;
            const diff = startX - endX;
            const threshold = 50;
            
            if (Math.abs(diff) > threshold) {
                if (diff > 0) {
                    this.nextSlide();
                } else {
                    this.previousSlide();
                }
            }
            
            if (this.options.autoPlay) {
                this.startAutoPlay();
            }
        });
    }
    
    setupMouseEvents() {
        if (!this.options.enableMouseDrag) return;
        
        let startX = 0;
        let isMouseDown = false;
        
        this.container.addEventListener('mousedown', (e) => {
            startX = e.clientX;
            isMouseDown = true;
            this.container.style.cursor = 'grabbing';
            this.stopAutoPlay();
            e.preventDefault();
        });
        
        this.container.addEventListener('mousemove', (e) => {
            if (!isMouseDown) return;
            e.preventDefault();
        });
        
        this.container.addEventListener('mouseup', (e) => {
            if (!isMouseDown) return;
            isMouseDown = false;
            this.container.style.cursor = 'grab';
            
            const endX = e.clientX;
            const diff = startX - endX;
            const threshold = 50;
            
            if (Math.abs(diff) > threshold) {
                if (diff > 0) {
                    this.nextSlide();
                } else {
                    this.previousSlide();
                }
            }
            
            if (this.options.autoPlay) {
                this.startAutoPlay();
            }
        });
        
        this.container.addEventListener('mouseleave', () => {
            if (isMouseDown) {
                isMouseDown = false;
                this.container.style.cursor = 'grab';
            }
        });
    }
    
    setupResizeHandler() {
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                const newItemsPerView = this.getItemsPerView();
                if (newItemsPerView !== this.options.itemsPerView) {
                    this.options.itemsPerView = newItemsPerView;
                    this.maxIndex = Math.max(0, this.items.length - this.options.itemsPerView);
                    this.currentIndex = Math.min(this.currentIndex, this.maxIndex);
                    this.updateCarousel();
                }
            }, 300);
        });
    }
    
    updateCarousel() {
        if (this.isAnimating) return;
        
        const itemWidth = this.items[0]?.offsetWidth || 350;
        const gap = 32; // 2rem gap
        const translateX = -(this.currentIndex * (itemWidth + gap));
        
        this.container.style.transform = `translateX(${translateX}px)`;
        
        // Update active states
        this.items.forEach((item, index) => {
            item.classList.remove('active');
            if (index >= this.currentIndex && index < this.currentIndex + this.options.itemsPerView) {
                item.classList.add('active');
            }
        });
        
        // Update dots
        this.dots.forEach((dot, index) => {
            dot.classList.remove('active');
            if (index === this.currentIndex) {
                dot.classList.add('active');
            }
        });
        
        // Update progress indicators for auto-play
        if (this.options.autoPlay && this.autoPlayInterval) {
            this.clearDotProgress();
            setTimeout(() => this.updateDotProgress(), 100);
        }
    }
    
    nextSlide() {
        if (this.isAnimating) return;
        
        if (this.options.infiniteLoop) {
            this.currentIndex = this.currentIndex >= this.maxIndex ? 0 : this.currentIndex + 1;
        } else {
            this.currentIndex = this.currentIndex >= this.maxIndex ? 0 : this.currentIndex + 1;
        }
        this.updateCarousel();
    }
    
    previousSlide() {
        if (this.isAnimating) return;
        
        if (this.options.infiniteLoop) {
            this.currentIndex = this.currentIndex <= 0 ? this.maxIndex : this.currentIndex - 1;
        } else {
            this.currentIndex = this.currentIndex <= 0 ? this.maxIndex : this.currentIndex - 1;
        }
        this.updateCarousel();
    }
    
    addAutoPlayIndicator() {
        if (!this.options.autoPlay) return;
        
        // Add a subtle indicator showing auto-play is active
        const indicator = document.createElement('div');
        indicator.className = 'auto-play-indicator';
        indicator.innerHTML = '⏯️ Auto-scroll: ON';
        indicator.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            background: rgba(0, 0, 0, 0.7);
            color: white;
            padding: 5px 10px;
            border-radius: 15px;
            font-size: 12px;
            z-index: 20;
            opacity: 0.8;
            transition: opacity 0.3s ease;
        `;
        
        this.carousel.style.position = 'relative';
        this.carousel.appendChild(indicator);
        
        // Hide indicator after 3 seconds
        setTimeout(() => {
            if (indicator.parentNode) {
                indicator.style.opacity = '0';
                setTimeout(() => {
                    if (indicator.parentNode) {
                        indicator.parentNode.removeChild(indicator);
                    }
                }, 300);
            }
        }, 3000);
    }
    
    goToSlide(index) {
        if (this.isAnimating || index === this.currentIndex) return;
        
        this.currentIndex = Math.min(Math.max(0, index), this.maxIndex);
        this.updateCarousel();
    }
    
    startAutoPlay() {
        this.stopAutoPlay();
        if (!this.options.autoPlay) return;
        
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, this.options.autoPlayDelay);
        
        // Add progress indicator to active dot
        this.updateDotProgress();
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
        
        // Clear any progress indicators
        this.clearDotProgress();
    }
    
    updateDotProgress() {
        if (!this.options.autoPlay) return;
        
        const activeDot = this.carousel.querySelector('.carousel-dot.active');
        if (activeDot) {
            // Add progress ring around active dot
            activeDot.style.position = 'relative';
            activeDot.style.background = `conic-gradient(from 0deg, #007bff 0deg, rgba(255,255,255,0.5) 0deg)`;
            
            let progress = 0;
            const progressInterval = setInterval(() => {
                progress += (100 / (this.options.autoPlayDelay / 50));
                if (progress >= 100) {
                    clearInterval(progressInterval);
                    return;
                }
                
                const angle = (progress * 360) / 100;
                activeDot.style.background = `conic-gradient(from 0deg, #007bff ${angle}deg, rgba(255,255,255,0.5) ${angle}deg)`;
            }, 50);
            
            // Store interval to clear it later
            activeDot._progressInterval = progressInterval;
        }
    }
    
    clearDotProgress() {
        const dots = this.carousel.querySelectorAll('.carousel-dot');
        dots.forEach(dot => {
            if (dot._progressInterval) {
                clearInterval(dot._progressInterval);
                dot._progressInterval = null;
            }
            // Reset dot appearance
            dot.style.background = '';
        });
    }
    
    destroy() {
        this.stopAutoPlay();
        // Remove event listeners would go here
    }
}

// Data for all sections with 10 items each
const articles = {
    featured: [
        { id: 1, type: 'video', title: 'Midas Rexon - E80M Funding to Build R-Robot', image: 'https://images.pexels.com/photos/8438980/pexels-photo-8438980.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' },
        { id: 2, type: 'article', title: 'Forbes: A Million-Dollar Mistake to Avoid', image: 'https://images.pexels.com/photos/3182755/pexels-photo-3182755.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' },
        { id: 3, title: 'Top 5 FinTech Trends for 2025', image: 'https://images.pexels.com/photos/6770610/pexels-photo-6770610.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=fit' },
        { id: 4, title: 'How to build your startup team', image: 'https://images.pexels.com/photos/3182765/pexels-photo-3182765.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' }
    ],
    magazines: [
        { id: 1, title: 'Magazine 1', image: 'https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/589562c6-a49a-4ca4-8e76-6a486e4742ae.png' },
        { id: 2, title: 'Magazine 2', image: 'https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/589562c6-a49a-4ca4-8e76-6a486e4742ae.png' },
        { id: 3, title: 'Magazine 3', image: 'https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/589562c6-a49a-4ca4-8e76-6a486e4742ae.png' },
        { id: 4, title: 'Magazine 4', image: 'https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/589562c6-a49a-4ca4-8e76-6a486e4742ae.png' },
        { id: 5, title: 'Magazine 5', image: 'https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/589562c6-a49a-4ca4-8e76-6a486e4742ae.png' },
        { id: 6, title: 'Magazine 6', image: 'https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/589562c6-a49a-4ca4-8e76-6a486e4742ae.png' },
        { id: 7, title: 'Magazine 7', image: 'https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/589562c6-a49a-4ca4-8e76-6a486e4742ae.png' },
        { id: 8, title: 'Magazine 8', image: 'https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/589562c6-a49a-4ca4-8e76-6a486e4742ae.png' },
        { id: 9, title: 'Magazine 9', image: 'https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/589562c6-a49a-4ca4-8e76-6a486e4742ae.png' },
        { id: 10, title: 'Magazine 10', image: 'https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/589562c6-a49a-4ca4-8e76-6a486e4742ae.png' }
    ],
    stories: [
        { id: 1, title: 'The Future of AI is here', image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' },
        { id: 2, title: 'Q ALAR: StartUp insights', image: 'https://images.pexels.com/photos/3184301/pexels-photo-3184301.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' },
        { id: 3, title: 'The new money ecosystem', image: 'https://images.pexels.com/photos/6693661/pexels-photo-6693661.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' },
        { id: 4, title: 'European startup trends', image: 'https://th.bing.com/th/id/OIP.dndcZuG1U2ngAhqFH_ujqQHaE8?w=239&h=182&c=7&r=0&o=5&dpr=1.1&pid=1.7' },
        { id: 5, title: 'Tech for good', image: 'https://th.bing.com/th/id/OIP.dndcZuG1U2ngAhqFH_ujqQHaE8?w=239&h=182&c=7&r=0&o=5&dpr=1.1&pid=1.7' },
        { id: 6, title: 'The rise of European unicorns', image: 'https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' },
        { id: 7, title: 'Sustainable business models', image: 'https://images.pexels.com/photos/3184300/pexels-photo-3184300.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' },
        { id: 8, title: 'Navigating post-brexit funding', image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' },
        { id: 9, title: 'Remote work innovations', image: 'https://images.pexels.com/photos/7638419/pexels-photo-7638419.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' },
        { id: 10, title: 'The future of e-commerce', image: 'https://images.pexels.com/photos/7946261/pexels-photo-7946261.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' }
    ],
    recent: [
        { id: 1, title: 'Startup Capital Funding', summary: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio.', date: 'August 20, 2025', image: 'https://images.pexels.com/photos/4968633/pexels-photo-4968633.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' },
        { id: 2, title: 'Investment in FinTech', summary: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem.', date: 'August 19, 2025', image: 'https://images.pexels.com/photos/6802048/pexels-photo-6802048.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' },
        { id: 3, title: 'How to Scale Your Business', summary: 'Nam libero tempore, cum soluta nobis est eligendi optio cumque.', date: 'August 18, 2025', image: 'https://images.pexels.com/photos/3183183/pexels-photo-3183183.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' },
        { id: 4, title: 'Digital Transformation', summary: 'At vero eos et accusamus et iusto odio dignissimos ducimus.', date: 'August 17, 2025', image: 'https://images.pexels.com/photos/3861972/pexels-photo-3861972.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' }
    ],
    popular: [
        { id: 1, title: 'How to write a business plan', image: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' },
        { id: 2, title: '10 lessons from top CEOs', image: 'https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' },
        { id: 3, title: 'Navigating Venture Capital', image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' }
    ],
    insights: [
        { id: 1, title: 'Top 10 Smart Tech Solutions', image: 'https://images.pexels.com/photos/1438761/pexels-photo-1438761.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' },
        { id: 2, title: 'The Future of Green Tech', image: 'https://th.bing.com/th/id/OIP.cjwlYxZmXULBl1Rd7eV3igHaEK?w=298&h=180&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3' },
        { id: 3, title: 'AI Ethics in Business', image: 'https://images.pexels.com/photos/8386447/pexels-photo-8386447.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' },
        { id: 4, title: 'Data Security for Startups', image: 'https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' },
        { id: 5, title: 'Future of Cybersecurity', image: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' },
        { id: 6, title: 'Biotech innovations in Europe', image: 'https://th.bing.com/th/id/OIP.cjwlYxZmXULBl1Rd7eV3igHaEK?w=298&h=180&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3' },
        { id: 7, title: 'SaaS trends for 2026', image: 'https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' },
        { id: 8, title: 'The role of drones in business', image: 'https://images.pexels.com/photos/1126343/pexels-photo-1126343.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&fit=crop' },
        { id: 9, title: 'Impact of 5G on startups', image: 'https://th.bing.com/th/id/OIP.cjwlYxZmXULBl1Rd7eV3igHaEK?w=298&h=180&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3' },
        { id: 10, title: 'Robotics in manufacturing', image: 'https://th.bing.com/th/id/OIP.cjwlYxZmXULBl1Rd7eV3igHaEK?w=298&h=180&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3' }
    ]
};

// Populate carousels
const populateCarousel = (containerId, data) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    data.forEach(item => {
        const card = document.createElement('div');
        card.className = 'carousel-item';
        card.innerHTML = `<img src="${item.image}" alt="${item.title}"><h4>${item.title}</h4>`;
        container.appendChild(card);
    });
};

const populateFeatured = () => {
    const main = document.getElementById('featured-main-article');
    const small = document.getElementById('featured-small-articles');

    const mainArticle = articles.featured[0];
    if (main) {
        main.innerHTML = `
            <img src="${mainArticle.image}" alt="${mainArticle.title}">
            <h3>${mainArticle.title}</h3>
            <p>...</p>
        `;
    }

    if (small) {
        small.innerHTML = '';
        articles.featured.slice(1).forEach(article => {
            const card = document.createElement('div');
            card.className = 'featured-small-card';
            card.innerHTML = `
                <img src="${article.image}" alt="${article.title}">
                <div>
                    <h4>${article.title}</h4>
                </div>
            `;
            small.appendChild(card);
        });
    }
};

const populateRecent = () => {
    const list = document.getElementById('recent-articles-list');
    if (list) {
        list.innerHTML = '';
        articles.recent.forEach(article => {
            const card = document.createElement('div');
            card.className = 'recent-article-card';
            card.innerHTML = `
                <img src="${article.image}" alt="${article.title}">
                <div class="recent-article-content">
                    <h3>${article.title}</h3>
                    <p>${article.summary}</p>
                    <p class="date">${article.date}</p>
                </div>
            `;
            list.appendChild(card);
        });
    }
};

const populatePopular = () => {
    const list = document.getElementById('popular-stories-list');
    if (list) {
        list.innerHTML = '';
        articles.popular.forEach(story => {
            const card = document.createElement('div');
            card.className = 'popular-story-card';
            card.innerHTML = `
                <img src="${story.image}" alt="${story.title}">
                <div class="popular-story-content">
                    <h4>${story.title}</h4>
                </div>
            `;
            list.appendChild(card);
        });
    }
};

// Initialize carousels when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Populate content first
    populateFeatured();
    populateCarousel('magazines-carousel', articles.magazines);
    populateCarousel('stories-carousel', articles.stories);
    populateCarousel('insights-carousel', articles.insights);
    populateRecent();
    populatePopular();
    
    // Initialize all carousels
    const carousels = document.querySelectorAll('[data-carousel]');
    
    carousels.forEach(carouselElement => {
        const options = {};
        
        // Read options from data attributes
        if (carouselElement.dataset.autoplay === 'false') {
            options.autoPlay = false;
        }
        
        if (carouselElement.dataset.delay) {
            options.autoPlayDelay = parseInt(carouselElement.dataset.delay);
        }
        
        // Special handling for different carousel types
        const container = carouselElement.querySelector('.magazines-carousel, .stories-carousel, .insights-carousel');
        if (container && container.classList.contains('magazines-carousel')) {
            options.itemsPerView = window.innerWidth > 768 ? 4 : (window.innerWidth > 480 ? 3 : 2);
            options.autoPlayDelay = 4000; // Slower for magazines
        } else if (container && container.classList.contains('stories-carousel')) {
            options.autoPlayDelay = 3500; // Medium speed for stories
        } else if (container && container.classList.contains('insights-carousel')) {
            options.autoPlayDelay = 3000; // Faster for insights
        }
        
        new EnhancedCarousel(carouselElement, options);
    });
    
    // Off-canvas menu logic
    const menuButton = document.querySelector('.menu-btn');
    const closeButton = document.querySelector('.close-btn');
    const offCanvasMenu = document.querySelector('.off-canvas-menu');
    const overlay = document.querySelector('.menu-overlay');

    if (menuButton && closeButton && offCanvasMenu && overlay) {
        menuButton.addEventListener('click', () => {
            offCanvasMenu.classList.add('is-open');
            overlay.style.display = 'block';
        });

        closeButton.addEventListener('click', () => {
            offCanvasMenu.classList.remove('is-open');
            overlay.style.display = 'none';
        });

        overlay.addEventListener('click', () => {
            offCanvasMenu.classList.remove('is-open');
            overlay.style.display = 'none';
        });
    }
    
    // Legacy support for existing carousel nav buttons
    const legacyNavButtons = document.querySelectorAll('.carousel-nav button');
    
    legacyNavButtons.forEach(button => {
        button.addEventListener('click', function() {
            const section = this.closest('section');
            const carousel = section.querySelector('[data-carousel]');
            const carouselInstance = carousel._carouselInstance;
            
            if (carouselInstance) {
                if (this.classList.contains('prev-btn') || this.textContent.includes('‹')) {
                    carouselInstance.previousSlide();
                } else {
                    carouselInstance.nextSlide();
                }
            }
        });
    });
});
