(function () {
    'use strict';

    /* ---- STICKY HEADER ---- */
    var header = document.getElementById('header');
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
    }, { passive: true });

    /* ---- MOBILE MENU ---- */
    var hamburger = document.getElementById('hamburger');
    var mainNav   = document.getElementById('mainNav');
    var navOverlay = document.getElementById('navOverlay');

    function openMenu() {
        mainNav.classList.add('open');
        navOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        var s = hamburger.querySelectorAll('span');
        s[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        s[1].style.opacity = '0';
        s[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    }
    function closeMenu() {
        mainNav.classList.remove('open');
        navOverlay.classList.remove('open');
        document.body.style.overflow = '';
        var s = hamburger.querySelectorAll('span');
        s[0].style.transform = '';
        s[1].style.opacity = '';
        s[2].style.transform = '';
    }
    if (hamburger) hamburger.addEventListener('click', function () {
        mainNav.classList.contains('open') ? closeMenu() : openMenu();
    });
    if (navOverlay) navOverlay.addEventListener('click', closeMenu);

    document.querySelectorAll('.nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
            closeMenu();
            document.querySelectorAll('.nav-link').forEach(function (l) { l.classList.remove('active'); });
            link.classList.add('active');
        });
    });

    /* ---- ACTIVE NAV ON SCROLL ---- */
    var sections = document.querySelectorAll('section[id]');
    var navLinks = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', function () {
        var scrollY = window.scrollY + (header ? header.offsetHeight : 0) + 40;
        sections.forEach(function (section) {
            var id = section.getAttribute('id');
            if (scrollY >= section.offsetTop && scrollY < section.offsetTop + section.offsetHeight) {
                navLinks.forEach(function (l) {
                    l.classList.remove('active');
                    if (l.getAttribute('href') === '#' + id) l.classList.add('active');
                });
            }
        });
    }, { passive: true });

    /* ---- SMOOTH SCROLL ---- */
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function (e) {
            var href = a.getAttribute('href');
            if (!href || href === '#') return;
            var target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                var offset = header ? header.offsetHeight : 0;
                window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset - 10, behavior: 'smooth' });
            }
        });
    });

    /* ============================================================
       HERO SLIDER
    ============================================================ */
    var slides   = document.querySelectorAll('.hero-slide');
    var dots     = document.querySelectorAll('.hero-dot');
    var btnPrev  = document.getElementById('heroPrev');
    var btnNext  = document.getElementById('heroNext');
    var current  = 0;
    var total    = slides.length;
    var autoplayTimer = null;
    var AUTOPLAY_DELAY = 5000;

    if (total > 0) {

        function goToSlide(index) {
            if (index < 0) index = total - 1;
            if (index >= total) index = 0;

            // Deactivate current
            slides[current].classList.remove('active');
            if (dots[current]) dots[current].classList.remove('active');

            // Activate new
            current = index;
            slides[current].classList.add('active');
            if (dots[current]) dots[current].classList.add('active');
        }

        function nextSlide() { goToSlide(current + 1); }
        function prevSlide() { goToSlide(current - 1); }

        function startAutoplay() {
            stopAutoplay();
            autoplayTimer = setInterval(nextSlide, AUTOPLAY_DELAY);
        }
        function stopAutoplay() {
            if (autoplayTimer) { clearInterval(autoplayTimer); autoplayTimer = null; }
        }

        // Button events
        if (btnNext) btnNext.addEventListener('click', function () { nextSlide(); startAutoplay(); });
        if (btnPrev) btnPrev.addEventListener('click', function () { prevSlide(); startAutoplay(); });

        // Dot events
        dots.forEach(function (dot) {
            dot.addEventListener('click', function () {
                var idx = parseInt(dot.getAttribute('data-index'), 10);
                goToSlide(idx);
                startAutoplay();
            });
        });

        // Touch/Swipe support
        var heroEl = document.querySelector('.hero');
        var touchStartX = 0;
        if (heroEl) {
            heroEl.addEventListener('touchstart', function (e) {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });
            heroEl.addEventListener('touchend', function (e) {
                var diff = touchStartX - e.changedTouches[0].screenX;
                if (Math.abs(diff) > 50) {
                    diff > 0 ? nextSlide() : prevSlide();
                    startAutoplay();
                }
            }, { passive: true });
        }

        // Pause on hover
        if (heroEl) {
            heroEl.addEventListener('mouseenter', stopAutoplay);
            heroEl.addEventListener('mouseleave', startAutoplay);
        }

        // Keyboard support
        document.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowLeft') { prevSlide(); startAutoplay(); }
            if (e.key === 'ArrowRight') { nextSlide(); startAutoplay(); }
        });

        // Start
        startAutoplay();
    }

    /* ---- COUNTER ANIMATION ---- */
    var counterDone = false;
    var counterEls  = document.querySelectorAll('.fstat-num[data-target], .factory-stat-num[data-target]');

    function animateCounter(el, target, duration) {
        var start = 0;
        var step  = Math.ceil(target / (duration / 16));
        var timer = setInterval(function () {
            start += step;
            if (start >= target) { start = target; clearInterval(timer); }
            el.textContent = start + ' +';
        }, 16);
    }

    if (counterEls.length > 0) {
        var cObserver = new IntersectionObserver(function (entries) {
            if (entries[0].isIntersecting && !counterDone) {
                counterDone = true;
                counterEls.forEach(function (el) {
                    animateCounter(el, parseInt(el.getAttribute('data-target'), 10), 1400);
                });
            }
        }, { threshold: 0.5 });
        var statsEl = counterEls[0].closest('.factory-stats') || counterEls[0];
        cObserver.observe(statsEl);
    }

    /* ---- SCROLL REVEAL ---- */
    var revealEls = document.querySelectorAll(
        '.l-card, .lf-card, .testi-card, .blog-card, .proses-item, .harga-item, .about-text, .about-photos, .fstat, .galeri-item'
    );
    revealEls.forEach(function (el, i) {
        el.classList.add('reveal');
        el.classList.add('reveal-d' + ((i % 4) + 1));
    });

    var revealObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    revealEls.forEach(function (el) { revealObs.observe(el); });

})();
