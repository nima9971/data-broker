// Wait for the DOM to be fully loaded before running scripts
document.addEventListener('DOMContentLoaded', () => {

    /**
     * ------------------------------------------
     * 1. Mobile Navigation Toggle
     * ------------------------------------------
     * Handles the opening and closing of the mobile navigation menu.
     */
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (mobileNavToggle && mainNav) {
        mobileNavToggle.addEventListener('click', () => {
            const isVisible = mainNav.getAttribute('data-visible');
            if (isVisible === 'false') {
                mainNav.setAttribute('data-visible', 'true');
            } else {
                mainNav.setAttribute('data-visible', 'false');
            }
        });
    }


    /**
     * ------------------------------------------
     * 2. Smooth Scrolling for Anchor Links
     * ------------------------------------------
     * Intercepts clicks on links starting with '#' for smooth scrolling.
     */
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');

    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });


    /**
     * ------------------------------------------
     * 3. Animate Elements on Scroll
     * ------------------------------------------
     * Uses Intersection Observer to add a '.is-visible' class to elements
     * when they enter the viewport. This triggers CSS animations.
     */
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Stop observing the element once it's visible
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the element is visible
    });

    animatedElements.forEach(el => {
        scrollObserver.observe(el);
    });
    
    // Specifically observe the process timeline wrapper for its line animation
    const timeline = document.querySelector('.process-timeline');
    if(timeline) {
         scrollObserver.observe(timeline);
    }


    /**
     * ------------------------------------------
     * 4. Active Navigation Link Highlighting on Scroll
     * ------------------------------------------
     * Uses Intersection Observer to highlight the nav link corresponding
     * to the section currently in the middle of the viewport.
     */
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.main-nav a:not(.btn)');

    const highlightObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href').substring(1) === entry.target.id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        rootMargin: '-50% 0px -50% 0px' // Triggers when the section is in the vertical center
    });

    sections.forEach(section => {
        highlightObserver.observe(section);
    });

});


