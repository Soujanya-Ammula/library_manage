// Navigation script for smooth transitions and active state management
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu functionality
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Enforce landing-first flow (automatically redirect to landing once per session)
    const currentPath = window.location.pathname.split('/').pop();
    const flowVisited = sessionStorage.getItem('dlLandingVisited') === 'true';

    if (currentPath.toLowerCase() === 'landing.html' || currentPath === '' || currentPath === 'index.html') {
        sessionStorage.setItem('dlLandingVisited', 'true');
    }

    if (!flowVisited && currentPath.toLowerCase() !== 'landing.html') {
        // avoid redirect loop on landing
        window.location.replace('landing.html');
        return;
    }

    // Set active navigation link based on current page
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');

        if ((href === currentPath) ||
            (href === 'landing.html' && (currentPath === '' || currentPath.toLowerCase() === 'landing.html')) ||
            (href === 'index.html' && currentPath.toLowerCase() === 'index.html') ||
            (href === 'books.html' && currentPath.toLowerCase() === 'books.html')) {
            link.classList.add('active');
        }
    });

    // Show/hide back button based on navigation history
    const backBtn = document.querySelector('.back-btn');
    if (backBtn && window.history.length > 1) {
        backBtn.style.display = 'inline-flex';
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add page transition effects
    const links = document.querySelectorAll('a[href$=".html"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            // Skip if it's the same page or external link
            if (this.getAttribute('href') === currentPath || this.getAttribute('href').startsWith('http')) {
                return;
            }
            
            // Add fade out effect
            document.body.style.transition = 'opacity 0.3s ease';
            document.body.style.opacity = '0.8';
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });

    // Close mobile menu when clicking on a link
    const mobileLinks = document.querySelectorAll('.nav-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // Enhanced back button functionality
    const backButtons = document.querySelectorAll('.back-btn');
    backButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add click effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
            
            // Go back in history
            if (window.history.length > 1) {
                window.history.back();
            } else {
                // If no history, go to home
                window.location.href = 'landing.html';
            }
        });
    });
});
