document.addEventListener('DOMContentLoaded', () => {
    
    // Check for course parameter in URL
    const urlParams = new URLSearchParams(window.location.search);
    const courseParam = urlParams.get('course');
    if (courseParam) {
        const courseSelect = document.getElementById('course');
        if (courseSelect) {
            courseSelect.value = courseParam;
        }
    }

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    const icon = mobileMenuBtn.querySelector('i');

    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        if(navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-link, .nav-btn').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Form Submission (Prevent default for demo)
    const form = document.getElementById('registration-form');
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            
            btn.textContent = 'Enrolling...';
            btn.disabled = true;
            
            // Processing form data
            setTimeout(() => {
                btn.textContent = 'Successfully Enrolled!';
                btn.style.backgroundColor = '#10B981'; // Success green
                btn.style.borderColor = '#10B981';
                
                // Get form data
                const name = document.getElementById('name').value;
                const phone = document.getElementById('phone').value;
                const courseSelect = document.getElementById('course');
                const course = courseSelect.options[courseSelect.selectedIndex].text;
                
                // Format WhatsApp message
                const message = `Hello! I would like to enroll in Invest in Kids.\n\nName: ${name}\nPhone: ${phone}\nCourse: ${course}`;
                const encodedMessage = encodeURIComponent(message);
                const whatsappUrl = `https://wa.me/77081486845?text=${encodedMessage}`;
                
                // Redirect user
                window.open(whatsappUrl, '_blank');
                
                form.reset();
                
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.disabled = false;
                    btn.style.backgroundColor = '';
                    btn.style.borderColor = '';
                }, 3000);
            }, 500);
        });
    }

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to observe
    const animationElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right');
    animationElements.forEach(el => {
        observer.observe(el);
    });

});
