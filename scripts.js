class WebWorthApp {
    constructor() {
        this.currentPage = 'home';
        this.isTransitioning = false;
        this.init();
    }

    init() {
        // Wait for DOM to be fully loaded before binding events
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.initializeApp();
            });
        } else {
            this.initializeApp();
        }
    }

    // Enhanced initialization method
    initializeApp() {
        // Set initial body class for home page
        this.updateScrollbarVisibility(this.currentPage);
        
        // Force immediate scroll reset with multiple attempts
        this.forceScrollReset();
        
        // Wait for any potential layout shifts before binding events
        setTimeout(() => {
            this.bindEvents();
            this.setupNeuralNetwork();
            this.setupScrollAnimations();
            this.setupFormHandlers();
            
            // Final scroll reset after everything is initialized
            this.forceScrollReset();
        }, 50);
        
        // Also reset on window load to catch any late-loading resources
        window.addEventListener('load', () => {
            this.forceScrollReset();
        });
    }

    // New method for aggressive scroll reset
    forceScrollReset() {
        // Multiple immediate resets
        window.scrollTo(0, 0);
        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;
        
        // Reset any potential page element scrolling
        const homeSection = document.getElementById('home');
        if (homeSection) {
            homeSection.scrollTop = 0;
        }
        
        // Use requestAnimationFrame for next frame reset
        requestAnimationFrame(() => {
            window.scrollTo(0, 0);
            document.body.scrollTop = 0;
            document.documentElement.scrollTop = 0;
        });
        
        // Additional reset after a short delay
        setTimeout(() => {
            window.scrollTo(0, 0);
            document.body.scrollTop = 0;
            document.documentElement.scrollTop = 0;
        }, 100);
    }

    bindEvents() {
        // Navigation clicks
        const navElements = document.querySelectorAll('[data-page]');
        console.log('Found navigation elements:', navElements.length); // Debug log
        
        navElements.forEach(element => {
            element.addEventListener('click', (e) => {
                e.preventDefault();
                const targetPage = element.getAttribute('data-page');
                console.log('Navigating to:', targetPage); // Debug log
                this.navigateToPage(targetPage);
            });
        });

        // Mobile menu toggle
        const navToggle = document.querySelector('.nav-toggle');
        if (navToggle) {
            navToggle.addEventListener('click', () => {
                this.toggleMobileMenu();
            });
        }

        // Smooth scrolling for internal links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href').substring(1);
                this.navigateToPage(targetId);
            });
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeMobileMenu();
            }
        });

        // Add scroll prevention for home page
        window.addEventListener('scroll', () => {
            if (this.currentPage === 'home') {
                window.scrollTo(0, 0);
            }
        });
    }

    navigateToPage(targetPage) {
        console.log('Navigate to page called:', targetPage); // Debug log
        
        if (this.isTransitioning || targetPage === this.currentPage) {
            console.log('Navigation blocked - transitioning or same page'); // Debug log
            return;
        }

        this.isTransitioning = true;
        
        // Update active navigation
        this.updateActiveNav(targetPage);
        
        // Start transition
        this.startPageTransition(targetPage);
    }

    updateActiveNav(targetPage) {
        // Remove active class from all nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        // Add active class to target nav link
        const targetNavLink = document.querySelector(`[data-page="${targetPage}"].nav-link`);
        if (targetNavLink) {
            targetNavLink.classList.add('active');
        }
    }

    startPageTransition(targetPage) {
        const overlay = document.querySelector('.page-transition-overlay');
        const currentPageEl = document.querySelector('.page.active');
        const targetPageEl = document.querySelector(`#${targetPage}`);

        console.log('Transition elements:', { overlay, currentPageEl, targetPageEl }); // Debug log

        if (!overlay || !targetPageEl) {
            console.error('Missing required elements for transition');
            this.isTransitioning = false;
            return;
        }

        // Phase 1: Show overlay
        overlay.classList.add('active');

        setTimeout(() => {
            // Phase 2: Switch pages
            if (currentPageEl) {
                currentPageEl.classList.remove('active');
            }
            
            targetPageEl.classList.add('active');
            this.currentPage = targetPage;

            // Control scrollbar based on page
            this.updateScrollbarVisibility(targetPage);

            // Reset scroll position to top for new page
            this.resetPageScroll(targetPageEl);

            // Phase 3: Hide overlay
            setTimeout(() => {
                overlay.classList.remove('active');
                this.isTransitioning = false;
                
                // Trigger page-specific animations
                this.triggerPageAnimations(targetPage);
            }, 400);
        }, 400);
    }

    // Enhanced scroll reset method
    resetPageScroll(pageElement) {
        // Force scroll to top immediately
        window.scrollTo(0, 0);
        
        // Reset page element scroll if it has internal scrolling
        if (pageElement && pageElement.scrollTop > 0) {
            pageElement.scrollTo(0, 0);
        }
        
        // Also reset body scroll position
        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;
        
        // For home page, ensure it's properly centered with extra measures
        if (this.currentPage === 'home') {
            // Use the force reset method
            this.forceScrollReset();
        }
    }

    updateScrollbarVisibility(page) {
        const body = document.body;
        
        // Remove all page-specific classes
        body.classList.remove('home-active', 'value-active', 'why-us-active', 'quote-active', 'contact-active');
        
        // Add class for current page
        body.classList.add(`${page}-active`);
        
        console.log(`Set body class: ${page}-active`); // Debug log
    }

    triggerPageAnimations(page) {
        console.log('Triggering animations for:', page); // Debug log
        
        switch(page) {
            case 'value':
                this.animateValueCards();
                break;
            case 'why-us':
                this.animateFeatures();
                break;
            case 'quote':
                this.animateForm();
                break;
            case 'contact':
                this.animateContactCards();
                break;
        }
    }

    animateValueCards() {
        const cards = document.querySelectorAll('.value-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.6s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 150);
        });
    }

    animateFeatures() {
        const features = document.querySelectorAll('.feature-item');
        features.forEach((feature, index) => {
            feature.style.opacity = '0';
            feature.style.transform = 'translateX(-30px)';
            
            setTimeout(() => {
                feature.style.transition = 'all 0.6s ease';
                feature.style.opacity = '1';
                feature.style.transform = 'translateX(0)';
            }, index * 200);
        });
    }

    animateForm() {
        const formGroups = document.querySelectorAll('.quote-form .form-group');
        formGroups.forEach((group, index) => {
            group.style.opacity = '0';
            group.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                group.style.transition = 'all 0.4s ease';
                group.style.opacity = '1';
                group.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    animateContactCards() {
        const cards = document.querySelectorAll('.contact-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.9)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
            }, index * 150);
        });
    }

    setupNeuralNetwork() {
        // Remove all the particle creation code and just keep the title animation
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            let mouseX = 0;
            let mouseY = 0;
            let titleX = 0;
            let titleY = 0;

            document.addEventListener('mousemove', (e) => {
                if (this.currentPage === 'home') {
                    mouseX = (e.clientX - window.innerWidth / 2) * 0.02;
                    mouseY = (e.clientY - window.innerHeight / 2) * 0.02;
                }
            });

            // Smooth animation loop
            const animateTitle = () => {
                titleX += (mouseX - titleX) * 0.1;
                titleY += (mouseY - titleY) * 0.1;
                
                if (this.currentPage === 'home') {
                    heroTitle.style.transform = `translate(${titleX}px, ${titleY}px)`;
                }
                
                requestAnimationFrame(animateTitle);
            };
            
            animateTitle();
        }
    }

    setupScrollAnimations() {
        // Parallax effect for hero background (only when NOT on home page)
        window.addEventListener('scroll', () => {
            if (this.currentPage !== 'home') {
                const scrolled = window.pageYOffset;
                const neuralNetwork = document.querySelector('.neural-network');
                
                if (neuralNetwork) {
                    neuralNetwork.style.transform = `translateY(${scrolled * 0.5}px)`;
                }
            }
        });

        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        document.querySelectorAll('.value-card, .feature-item, .contact-card').forEach(el => {
            observer.observe(el);
        });
    }

    setupFormHandlers() {
        // Quote form submission
        const quoteForm = document.querySelector('.quote-form');
        if (quoteForm) {
            quoteForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleQuoteSubmission(e.target);
            });
        }

        // Contact form submission
        const contactForm = document.querySelector('.contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleContactSubmission(e.target);
            });
        }

        // Form field animations
        document.querySelectorAll('input, select, textarea').forEach(field => {
            field.addEventListener('focus', (e) => {
                e.target.parentElement.classList.add('focused');
            });

            field.addEventListener('blur', (e) => {
                e.target.parentElement.classList.remove('focused');
            });
        });
    }

    handleQuoteSubmission(form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        // Show success animation
        this.showSuccessMessage('Quote request sent! We\'ll get back to you within 24 hours.');
        
        // Reset form
        form.reset();
        
        console.log('Quote submission:', data);
    }

    handleContactSubmission(form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        // Show success animation
        this.showSuccessMessage('Message sent successfully! We\'ll respond soon.');
        
        // Reset form
        form.reset();
        
        console.log('Contact submission:', data);
    }

    showSuccessMessage(message) {
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.textContent = message;
        successDiv.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #00f5ff, #7209b7);
            color: white;
            padding: 2rem 3rem;
            border-radius: 20px;
            font-weight: 600;
            z-index: 10000;
            opacity: 0;
            animation: successSlide 3s ease forwards;
        `;

        document.body.appendChild(successDiv);

        setTimeout(() => {
            successDiv.remove();
        }, 3000);

        // Add success animation CSS
        const style = document.createElement('style');
        style.textContent = `
            @keyframes successSlide {
                0% {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0.8);
                }
                15%, 85% {
                    opacity: 1;
                    transform: translate(-50%, -50%) scale(1);
                }
                100% {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0.8);
                }
            }
        `;
        document.head.appendChild(style);
    }

    toggleMobileMenu() {
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) {
            navMenu.classList.toggle('active');
        }
    }

    closeMobileMenu() {
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    }
}

// Initialize the application when DOM is ready with enhanced timing
let webWorthApp;
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        webWorthApp = new WebWorthApp();
    });
} else {
    webWorthApp = new WebWorthApp();
}

// Add mobile menu styles
const mobileStyles = document.createElement('style');
mobileStyles.textContent = `
    @media (max-width: 768px) {
        .nav-menu {
            position: fixed;
            top: 80px;
            left: -100%;
            width: 100%;
            height: calc(100vh - 80px);
            background: rgba(10, 10, 10, 0.95);
            backdrop-filter: blur(20px);
            flex-direction: column;
            justify-content: flex-start;
            align-items: center;
            padding: 2rem;
            transition: left 0.3s ease;
        }
        
        .nav-menu.active {
            left: 0;
        }
        
        .nav-menu li {
            margin: 1rem 0;
        }
        
        .nav-link {
            font-size: 1.2rem;
        }
    }
`;
document.head.appendChild(mobileStyles);