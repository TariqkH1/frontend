document.addEventListener('DOMContentLoaded', () => {
    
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

    const populateCarousel = (containerId, data, isCircular = false) => {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        container.innerHTML = '';
        
        if (isCircular) {
            const itemsToCloneAtStart = data.slice(-3);
            itemsToCloneAtStart.forEach(item => {
                const card = document.createElement('div');
                card.className = 'carousel-item';
                card.innerHTML = `<img src="${item.image}" alt="${item.title}"><h4>${item.title}</h4>`;
                container.appendChild(card);
            });
        }

        data.forEach(item => {
            const card = document.createElement('div');
            card.className = 'carousel-item';
            card.innerHTML = `<img src="${item.image}" alt="${item.title}"><h4>${item.title}</h4>`;
            container.appendChild(card);
        });

        if (isCircular) {
            const itemsToCloneAtEnd = data.slice(0, 3);
            itemsToCloneAtEnd.forEach(item => {
                const card = document.createElement('div');
                card.className = 'carousel-item';
                card.innerHTML = `<img src="${item.image}" alt="${item.title}"><h4>${item.title}</h4>`;
                container.appendChild(card);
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

    const setupCarousel = (containerId, prevBtnSelector, nextBtnSelector, autoScroll = true, isCircular = false, withActiveEffect = false) => {
        const container = document.getElementById(containerId);
        const prevBtn = document.querySelector(prevBtnSelector);
        const nextBtn = document.querySelector(nextBtnSelector);
        
        if (!container || !prevBtn || !nextBtn || !container.firstElementChild) {
            console.error(`Carousel setup failed for container with id ${containerId}.`);
            return;
        }
        
        const itemWidth = container.firstElementChild.offsetWidth + 24; // 24px is the gap
        const originalItemsCount = articles[containerId.split('-')[0]].length;
        const clonedCount = 3;
        const firstOriginalPos = clonedCount * itemWidth;
        const lastOriginalPos = firstOriginalPos + (originalItemsCount  * itemWidth);

        let isAnimating = false;

        if (isCircular) {
            container.addEventListener('scroll', () => {
                const scrollLeft = container.scrollLeft;
        
                if (scrollLeft <= 0) {
                    container.scrollTo({ left: lastOriginalPos - itemWidth, behavior: 'auto' });
                } else if (scrollLeft >= lastOriginalPos) {
                    container.scrollTo({ left: firstOriginalPos, behavior: 'auto' });
                }
        
                setActiveItem();
            });
        }
        
        let autoScrollInterval;
        if (autoScroll) {
            autoScrollInterval = setInterval(() => {
                container.scrollBy({ left: itemWidth, behavior: 'smooth' });
            }, 4000);
        }

        const stopAutoScroll = () => {
            if (autoScrollInterval) {
                clearInterval(autoScrollInterval);
                autoScrollInterval = null;
            }
        };

        const setActiveItem = () => {
            if (!withActiveEffect) return;
            const center = container.scrollLeft + container.clientWidth / 2;
            const items = container.querySelectorAll('.carousel-item');
            items.forEach(item => {
                const itemCenter = item.offsetLeft + item.offsetWidth / 2;
                if (Math.abs(center - itemCenter) < item.offsetWidth / 2) {
                    item.classList.add('active');
                } else {
                    item.classList.remove('active');
                }
            });
        };
        
        nextBtn.addEventListener('click', () => {
            stopAutoScroll();
            isAnimating = true;
            if (container.scrollLeft >= lastOriginalPos) {
                container.scrollTo({ left: firstOriginalPos, behavior: 'auto' });
                setTimeout(() => {
                    container.scrollBy({ left: itemWidth, behavior: 'smooth' });
                }, 50);
            } else {
                container.scrollBy({ left: itemWidth, behavior: 'smooth' });
            }
        });

        prevBtn.addEventListener('click', () => {
            stopAutoScroll();
            isAnimating = true;
            if (container.scrollLeft <= firstOriginalPos) {
                container.scrollTo({ left: lastOriginalPos, behavior: 'auto' });
                setTimeout(() => {
                    container.scrollBy({ left: -itemWidth, behavior: 'smooth' });
                }, 50);
            } else {
                container.scrollBy({ left: -itemWidth, behavior: 'smooth' });
            }
        });

        if (isCircular) {
            container.addEventListener('scroll', () => {
                const scrollLeft = container.scrollLeft;

                if (scrollLeft <= itemWidth) {
                    container.scrollTo({ left: lastOriginalPos, behavior: 'auto' });
                } else if (scrollLeft >= lastOriginalPos + itemWidth) {
                    container.scrollTo({ left: firstOriginalPos, behavior: 'auto' });
                }

                setActiveItem();
            });
        }
        
        container.addEventListener('scroll', () => {
            clearTimeout(container.scrollTimeout);
            container.scrollTimeout = setTimeout(() => {
                isAnimating = false;
            }, 150); // fires after scrolling stops
        });

        setActiveItem();
    };

    // Populate all sections on page load
    populateFeatured();
    populateCarousel('magazines-carousel', articles.magazines, true);
    populateCarousel('stories-carousel', articles.stories, true);
    populateRecent();
    populatePopular();
    populateCarousel('insights-carousel', articles.insights, true);

    // Set up carousel controls
    setupCarousel('magazines-carousel', '.magazines-section .prev-btn', '.magazines-section .next-btn', true, true, true);
    setupCarousel('stories-carousel', '.stories-section .prev-btn', '.stories-section .next-btn', true, true, false);
    setupCarousel('insights-carousel', '.insights-section .prev-btn', '.insights-section .next-btn', true, true, false);
    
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

});