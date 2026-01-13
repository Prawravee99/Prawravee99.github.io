// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    navToggle.addEventListener('click', function() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Smooth scroll for navigation links
    navLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const headerOffset = 80;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar scroll effect
    var navbar = document.querySelector('.navbar');
    var lastScroll = 0;

    window.addEventListener('scroll', function() {
        var currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.08)';
        }

        lastScroll = currentScroll;
    });

    // Intersection Observer for scroll animations
    var observeElements = document.querySelectorAll('.observe-section, .timeline-item, .education-card, .skills-category, .contact-item');

    var observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    var observer = new IntersectionObserver(function(entries, observer) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Animate skill bars when skills section is visible
                if (entry.target.classList.contains('skills-category')) {
                    animateSkillBars(entry.target);
                }

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    observeElements.forEach(function(element) {
        element.classList.add('observe-section');
        observer.observe(element);
    });

    // Skill bar animation function
    function animateSkillBars(container) {
        var skillBars = container.querySelectorAll('.skill-progress');
        skillBars.forEach(function(bar) {
            var width = bar.style.width;
            bar.style.width = '0%';
            setTimeout(function() {
                bar.style.width = width;
            }, 100);
        });
    }

    // Contact form handling
    var contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            var formData = new FormData(this);
            var formEntries = {};
            formData.forEach(function(value, key) {
                formEntries[key] = value;
            });

            // Validate form
            var isValid = true;
            var requiredFields = ['name', 'email', 'subject', 'message'];

            requiredFields.forEach(function(field) {
                var input = document.getElementById(field);
                if (!formEntries[field] || formEntries[field].trim() === '') {
                    isValid = false;
                    input.style.borderColor = '#e74c3c';
                } else {
                    input.style.borderColor = '#E0E0E0';
                }
            });

            // Validate email format
            var emailInput = document.getElementById('email');
            var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailInput.value)) {
                isValid = false;
                emailInput.style.borderColor = '#e74c3c';
            }

            if (isValid) {
                // Create mailto link for demonstration
                var subject = encodeURIComponent(formEntries['subject']);
                var body = encodeURIComponent(
                    'ชื่อ-นามสกุล: ' + formEntries['name'] + '\n' +
                    'อีเมล: ' + formEntries['email'] + '\n\n' +
                    'ข้อความ:\n' + formEntries['message']
                );
                var mailtoLink = 'mailto:prawravee123@gmail.com?subject=' + subject + '&body=' + body;

                // Show success message
                var successMessage = document.createElement('div');
                successMessage.className = 'form-success';
                successMessage.style.cssText = 'background-color: #4CAF50; color: white; padding: 15px; border-radius: 8px; margin-bottom: 20px; text-align: center;';
                successMessage.innerHTML = 'ขอบคุณสำหรับข้อความ! ระบบจะส่งข้อความไปยังอีเมลของคุณ';

                contactForm.insertBefore(successMessage, contactForm.firstChild);

                // Open mail client
                window.location.href = mailtoLink;

                // Reset form
                contactForm.reset();

                // Remove success message after 5 seconds
                setTimeout(function() {
                    successMessage.remove();
                }, 5000);
            }
        });
    }

    // Add input event listeners to remove error styling
    var formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
    formInputs.forEach(function(input) {
        input.addEventListener('input', function() {
            this.style.borderColor = '#E0E0E0';
        });
    });

    // Parallax effect for hero section (subtle)
    window.addEventListener('scroll', function() {
        var scrolled = window.pageYOffset;
        var heroSection = document.querySelector('.hero');
        var heroImage = document.querySelector('.profile-card');

        if (heroSection && heroImage && scrolled < heroSection.offsetHeight) {
            heroImage.style.transform = 'translateY(' + (scrolled * 0.1) + 'px)';
        }
    });

    // Counter animation for statistics (if added in future)
    function animateCounter(element, target, duration) {
        var start = 0;
        var increment = target / (duration / 16);

        var timer = setInterval(function() {
            start += increment;
            if (start >= target) {
                element.textContent = target + '+';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start) + '+';
            }
        }, 16);
    }

    // Active navigation link highlighting
    var sections = document.querySelectorAll('section[id]');

    function highlightNavLink() {
        var scrollY = window.pageYOffset;

        sections.forEach(function(section) {
            var sectionHeight = section.offsetHeight;
            var sectionTop = section.offsetTop - 100;
            var sectionId = section.getAttribute('id');
            var navLink = document.querySelector('.nav-link[href*=' + sectionId + ']');

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink);

    // Add CSS for active nav link
    var style = document.createElement('style');
    style.textContent = '.nav-link.active { color: #6A1B9A; } .nav-link.active::after { width: 100%; }';
    document.head.appendChild(style);

    // Lazy loading for images (if added in future)
    var lazyImages = document.querySelectorAll('img[data-src]');

    var imageObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                var img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    lazyImages.forEach(function(img) {
        imageObserver.observe(img);
    });

    // Print functionality for CV
    var printButton = document.createElement('button');
    printButton.className = 'print-btn';
    printButton.innerHTML = 'พิมพ์ CV';
    printButton.style.cssText = 'position: fixed; bottom: 30px; right: 30px; background: #6A1B9A; color: white; border: none; padding: 15px 25px; border-radius: 30px; cursor: pointer; font-family: inherit; font-weight: 500; box-shadow: 0 4px 12px rgba(0,0,0,0.2); z-index: 1000; transition: all 0.3s ease;';

    printButton.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
        this.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)';
    });

    printButton.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
    });

    printButton.addEventListener('click', function() {
        window.print();
    });

    document.body.appendChild(printButton);

    // Add print styles
    var printStyle = document.createElement('style');
    printStyle.media = 'print';
    printStyle.textContent = '.print-btn { display: none !important; } .navbar { display: none !important; } @page { margin: 1cm; } body { font-size: 12pt; } .section-title { font-size: 18pt; } .hero { min-height: auto; padding: 20px 0; } .hero-image { display: none; }';
    document.head.appendChild(printStyle);

    console.log('Portfolio website loaded successfully!');
});
