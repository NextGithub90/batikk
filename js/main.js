/* ============================================
   BATIK NUSANTARA - JavaScript
   ============================================ */

(function () {
    'use strict';

    // ---- HEADER SCROLL EFFECT ----
    const header = document.getElementById('header');
    function handleScroll() {
        if (window.scrollY > 60) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', handleScroll, { passive: true });

    // ---- MOBILE MENU ----
    const hamburger = document.getElementById('hamburger');
    const mainNav = document.getElementById('mainNav');

    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);

    function openMenu() {
        mainNav.classList.add('open');
        overlay.classList.add('open');
        hamburger.classList.add('open');
        document.body.style.overflow = 'hidden';
        // Hamburger animation
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    }

    function closeMenu() {
        mainNav.classList.remove('open');
        overlay.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.style.overflow = '';
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
    }

    hamburger.addEventListener('click', function () {
        if (mainNav.classList.contains('open')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    overlay.addEventListener('click', closeMenu);

    // Close nav when nav link is clicked
    const navLinks = mainNav.querySelectorAll('.nav-link:not(.nav-dropdown > .nav-link)');
    navLinks.forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });

    // ---- ACTIVE NAV LINK ON SCROLL ----
    const sections = document.querySelectorAll('section[id]');
    const allNavLinks = document.querySelectorAll('.nav-link');

    function updateActiveNav() {
        const scrollY = window.scrollY + 120;
        sections.forEach(function (section) {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollY >= top && scrollY < bottom) {
                allNavLinks.forEach(function (link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });

    // ---- SCROLL REVEAL ANIMATIONS ----
    const revealElements = document.querySelectorAll('.layanan-card, .testimonial-card, .blog-card, .proses-item, .harga-item, .about-content, .about-images, .factory-text, .factory-image, .gallery-text-side');

    revealElements.forEach(function (el, index) {
        el.classList.add('reveal');
        el.classList.add('reveal-delay-' + ((index % 4) + 1));
    });

    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(function (el) {
        revealObserver.observe(el);
    });

    // ---- COUNTER ANIMATION ----
    function animateCounter(el, target, duration) {
        let start = 0;
        const step = target / (duration / 16);
        function update() {
            start = Math.min(start + step, target);
            el.textContent = Math.floor(start) + '+';
            if (start < target) {
                requestAnimationFrame(update);
            } else {
                el.textContent = target + '+';
            }
        }
        requestAnimationFrame(update);
    }

    const counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                const el = entry.target;
                const text = el.textContent;
                const num = parseInt(text.replace(/\D/g, ''));
                if (!isNaN(num) && num > 0) {
                    animateCounter(el, num, 1500);
                }
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-number, .fstat-number, .exp-number').forEach(function (el) {
        counterObserver.observe(el);
    });

    // ---- SMOOTH SCROLL FOR ANCHOR LINKS ----
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const href = anchor.getAttribute('href');
            if (href === '#' || href.length < 2) return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerH = header.offsetHeight;
                const targetTop = target.getBoundingClientRect().top + window.scrollY - headerH - 20;
                window.scrollTo({ top: targetTop, behavior: 'smooth' });
            }
        });
    });

    // ---- DROPDOWN TOGGLE (Mobile) ----
    document.querySelectorAll('.nav-dropdown').forEach(function (dropdown) {
        const toggle = dropdown.querySelector('.nav-link');
        toggle.addEventListener('click', function (e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdown.classList.toggle('open');
            }
        });
    });

    // ---- GALLERY HOVER TILT ----
    document.querySelectorAll('.gallery-item').forEach(function (item) {
        item.addEventListener('mousemove', function (e) {
            const rect = item.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            item.style.transform = 'perspective(600px) rotateY(' + (x * 6) + 'deg) rotateX(' + (-y * 6) + 'deg) scale(1.02)';
        });
        item.addEventListener('mouseleave', function () {
            item.style.transform = '';
        });
    });

    // ---- HERO PARALLAX ----
    const heroImg = document.querySelector('.hero-bg-img');
    if (heroImg) {
        window.addEventListener('scroll', function () {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                heroImg.style.transform = 'translateY(' + (scrolled * 0.25) + 'px)';
            }
        }, { passive: true });
    }

    console.log('%c🎨 Batik Nusantara Website Loaded', 'color:#6B3A1F; font-weight:bold; font-size:14px;');
})();
