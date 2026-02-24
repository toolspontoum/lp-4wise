document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       1. Intersection Observer for Scroll Animations
       ========================================= */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once visible if you only want it to fade in once
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach(el => observer.observe(el));


    /* =========================================
       2. FAQ Accordion Logic
       ========================================= */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        
        questionBtn.addEventListener('click', () => {
            // Close all other open items (optional, makes it an accordion)
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
        });
    });


    /* =========================================
       3. Form Submission Simulation
       ========================================= */
    const heroForm = document.getElementById('hero-form');
    const formMessage = document.getElementById('form-message');

    if (heroForm) {
        heroForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent standard page reload

            // Basic validation check (HTML5 does most of this, but just a safety hook)
            const emailInput = document.getElementById('email').value;
            if (!emailInput) return;

            // In a real scenario, you'd send fetch() request to your backend here.
            
            // Show Success Message
            heroForm.style.display = 'none';
            formMessage.style.display = 'block';

            // Log for dev
            console.log('Registration info ready to be sent to CRM/Backend.');
        });
    }


    /* =========================================
       4. Offset fix for Smooth Anchors due to Sticky Header
       ========================================= */
    // Note: scroll-behavior: smooth in CSS handles the smooth scroll natively, 
    // but the fixed header might overlap the title. This script offsets the landing point.
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const t = document.querySelector(this.getAttribute('href'));
            if(t) {
                e.preventDefault();
                const offset = 80; // height of your sticky header roughly
                const bodyRect = document.body.getBoundingClientRect().top;
                const elementRect = t.getBoundingClientRect().top;
                const elementPosition = elementRect - bodyRect;
                const offsetPosition = elementPosition - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

});
