document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sticky Navbar & Scroll To Top Visibility
    const navbar = document.querySelector('.navbar');
    const topBtn = document.getElementById('topBtn');

    window.addEventListener('scroll', () => {
        // Handle Navbar
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Handle Scroll to Top Button
        if (window.scrollY > 500) {
            topBtn.style.display = 'flex';
        } else {
            topBtn.style.display = 'none';
        }
    });

    // 2. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if(menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if(navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // 3. Smooth Scroll for Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            if(navLinks.classList.contains('active')) {
                navLinks.classList.remove('active'); // Auto-close menu on mobile
                menuToggle.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
            }
            document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
        });
    });

    // 4. Before & After Slider Logic
    const baContainer = document.getElementById('ba-container');
    if(baContainer) {
        const overlay = document.getElementById('ba-overlay');
        const slider = document.getElementById('ba-slider');
        let isDragging = false;

        // Mouse Events
        slider.addEventListener('mousedown', () => isDragging = true);
        window.addEventListener('mouseup', () => isDragging = false);
        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            moveSlider(e.pageX);
        });

        // Touch Events for Mobile
        slider.addEventListener('touchstart', () => isDragging = true);
        window.addEventListener('touchend', () => isDragging = false);
        window.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            moveSlider(e.touches[0].pageX);
        });

        function moveSlider(pageX) {
            let rect = baContainer.getBoundingClientRect();
            let x = pageX - rect.left;
            let width = rect.width;
            
            if (x < 0) x = 0;
            if (x > width) x = width;
            
            let percentage = (x / width) * 100;
            overlay.style.width = percentage + '%';
            slider.style.left = percentage + '%';
        }
    }

    // 5. FAQ Accordion Logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('i').style.transform = 'rotate(0deg)';
                }
            });
            // Toggle current item
            item.classList.toggle('active');
            const icon = question.querySelector('i');
            if(item.classList.contains('active')) {
                icon.style.transform = 'rotate(180deg)';
            } else {
                icon.style.transform = 'rotate(0deg)';
            }
        });
    });
});