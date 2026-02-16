/* ================================================
   BLACK ROCKS International — Main JavaScript
   GSAP, ScrollTrigger, Lenis, Interactions
   ================================================ */

// ========== REGISTER GSAP PLUGINS ==========
gsap.registerPlugin(ScrollTrigger);

// ========== GLOBAL REFERENCES ==========
const DOM = {
    preloader: document.getElementById('preloader'),
    preloaderBar: document.querySelector('.preloader__progress-bar'),
    preloaderLogo: document.querySelector('.preloader__logo'),
    preloaderCounter: document.querySelector('.preloader__counter'),
    preloaderNumber: document.querySelector('.preloader__counter-number'),
    header: document.getElementById('header'),
    burgerBtn: document.getElementById('burgerBtn'),
    mobileMenu: document.getElementById('mobileMenu'),
    scrollProgressBar: document.querySelector('.scroll-progress__bar'),
    heroWords: document.querySelectorAll('.hero__title-line .word'),
    heroBadge: document.querySelector('.hero__badge'),
    heroSubtitle: document.querySelector('.hero__subtitle'),
    heroActions: document.querySelector('.hero__actions'),
    heroStats: document.querySelector('.hero__stats'),
    heroScrollIndicator: document.querySelector('.hero__scroll-indicator'),
    statNumbers: document.querySelectorAll('.hero__stat-number'),
    serviceCards: document.querySelectorAll('.service-card'),
    valueCards: document.querySelectorAll('.value-card'),
    magneticBtns: document.querySelectorAll('.magnetic-btn'),
    navLinks: document.querySelectorAll('.header__nav-link'),
    mobileLinks: document.querySelectorAll('.mobile-menu__link'),
    parallaxElements: document.querySelectorAll('[data-parallax]'),
    animateElements: document.querySelectorAll('[data-animate]'),
};

let lenis = null;

// ========== 1. PRELOADER ==========
function initPreloader() {
    const tl = gsap.timeline({
        onComplete: () => {
            // Fade out preloader
            gsap.to(DOM.preloader, {
                opacity: 0,
                duration: 0.8,
                ease: 'power2.inOut',
                onComplete: () => {
                    DOM.preloader.style.display = 'none';
                    document.body.classList.remove('is-loading');
                    // Start page animations
                    initHeroAnimation();
                    initScrollAnimations();
                },
            });
        },
    });

    // Animate logo in
    tl.to(DOM.preloaderLogo, {
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out',
    });

    // Animate counter in
    tl.to(DOM.preloaderCounter, {
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out',
    }, '-=0.3');

    // Animate progress 0 → 100
    const counter = { val: 0 };
    tl.to(counter, {
        val: 100,
        duration: 2.2,
        ease: 'power1.inOut',
        onUpdate: () => {
            const v = Math.round(counter.val);
            DOM.preloaderNumber.textContent = v;
            DOM.preloaderBar.style.width = v + '%';
        },
    }, '-=0.1');

    // Slight pause then exit
    tl.to({}, { duration: 0.3 });

    return tl;
}

// ========== 2. LENIS SMOOTH SCROLL ==========
function initLenis() {
    // Guard: Lenis may not be loaded from CDN
    if (typeof Lenis === 'undefined') {
        console.warn('Lenis not loaded, skipping smooth scroll.');
        return;
    }

    lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
    });

    // Connect Lenis to GSAP ticker
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);
}

// ========== 3. HERO ANIMATION ==========
function initHeroAnimation() {
    const tl = gsap.timeline({ delay: 0.2 });

    // Badge fade in
    tl.to(DOM.heroBadge, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
    });

    // Words reveal (word by word)
    tl.to(DOM.heroWords, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
    }, '-=0.3');

    // Subtitle
    tl.to(DOM.heroSubtitle, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
    }, '-=0.3');

    // Buttons
    tl.to(DOM.heroActions, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
    }, '-=0.3');

    // Stats
    tl.to(DOM.heroStats, {
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out',
    }, '-=0.2');

    // Scroll indicator
    tl.to(DOM.heroScrollIndicator, {
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out',
    }, '-=0.3');

    // Animate stat numbers
    DOM.statNumbers.forEach((el) => {
        const target = parseInt(el.getAttribute('data-count'));
        const counter = { val: 0 };
        tl.to(counter, {
            val: target,
            duration: 1.5,
            ease: 'power1.out',
            onUpdate: () => {
                el.textContent = Math.round(counter.val);
            },
        }, '-=1.2');
    });
}

// ========== 4. SCROLL ANIMATIONS (GSAP ScrollTrigger) ==========
function initScrollAnimations() {
    // Generic [data-animate] elements
    DOM.animateElements.forEach((el) => {
        const animType = el.getAttribute('data-animate');
        const fromVars = { opacity: 0 };
        const toVars = {
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none',
            },
        };

        switch (animType) {
            case 'fade-up':
                fromVars.y = 40;
                toVars.y = 0;
                break;
            case 'fade-down':
                fromVars.y = -40;
                toVars.y = 0;
                break;
            case 'fade-right':
                fromVars.x = -40;
                toVars.x = 0;
                break;
            case 'fade-left':
                fromVars.x = 40;
                toVars.x = 0;
                break;
            case 'scale-up':
                fromVars.scale = 0.9;
                toVars.scale = 1;
                break;
        }

        gsap.fromTo(el, fromVars, toVars);
    });

    // Service cards stagger
    gsap.fromTo(
        DOM.serviceCards,
        { opacity: 0, y: 50 },
        {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.services__grid',
                start: 'top 80%',
                toggleActions: 'play none none none',
            },
        }
    );

    // Value cards stagger
    gsap.fromTo(
        DOM.valueCards,
        { opacity: 0, y: 40 },
        {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.values__grid',
                start: 'top 80%',
                toggleActions: 'play none none none',
            },
        }
    );

    // Section headers
    document.querySelectorAll('.section__header').forEach((header) => {
        gsap.fromTo(
            header,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.7,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: header,
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                },
            }
        );
    });

    // Clients country blocks
    document.querySelectorAll('.clients__country').forEach((block) => {
        gsap.fromTo(
            block,
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.7,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: block,
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                },
            }
        );
    });

    // Contact section items
    document.querySelectorAll('.contact__info-item').forEach((item, i) => {
        gsap.fromTo(
            item,
            { opacity: 0, x: -30 },
            {
                opacity: 1,
                x: 0,
                duration: 0.5,
                delay: i * 0.1,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: item,
                    start: 'top 90%',
                    toggleActions: 'play none none none',
                },
            }
        );
    });

    // Footer fade in
    gsap.fromTo(
        '.footer__top',
        { opacity: 0, y: 30 },
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.footer',
                start: 'top 85%',
                toggleActions: 'play none none none',
            },
        }
    );
}

// ========== 5. PARALLAX EFFECTS ==========
function initParallax() {
    DOM.parallaxElements.forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-speed')) || 0.2;

        gsap.to(el, {
            y: () => window.innerHeight * speed * -1,
            ease: 'none',
            scrollTrigger: {
                trigger: el.closest('section') || el.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1,
            },
        });
    });
}

// ========== 6. SCROLL PROGRESS BAR ==========
function initScrollProgress() {
    gsap.to(DOM.scrollProgressBar, {
        width: '100%',
        ease: 'none',
        scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.3,
        },
    });
}

// ========== 7. HEADER SCROLL STATE ==========
function initHeaderScroll() {
    ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        onUpdate: (self) => {
            if (self.direction === 1 && self.scroll() > 80) {
                DOM.header.classList.add('is-scrolled');
            }
            if (self.scroll() < 80) {
                DOM.header.classList.remove('is-scrolled');
            }
        },
    });

    // Active nav link on scroll
    document.querySelectorAll('section[id]').forEach((section) => {
        ScrollTrigger.create({
            trigger: section,
            start: 'top center',
            end: 'bottom center',
            onEnter: () => updateActiveNav(section.id),
            onEnterBack: () => updateActiveNav(section.id),
        });
    });
}

function updateActiveNav(id) {
    DOM.navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
    });
}

// ========== 8. MOBILE MENU ==========
function initMobileMenu() {
    DOM.burgerBtn.addEventListener('click', toggleMenu);

    // Close on link click
    DOM.mobileLinks.forEach((link) => {
        link.addEventListener('click', () => {
            closeMenu();
            // Smooth scroll to section
            const target = link.getAttribute('href');
            if (target.startsWith('#') && lenis) {
                const el = document.querySelector(target);
                if (el) {
                    setTimeout(() => lenis.scrollTo(el, { offset: -80 }), 300);
                }
            }
        });
    });

    // Close on overlay click
    DOM.mobileMenu.querySelector('.mobile-menu__overlay')
        .addEventListener('click', closeMenu);
}

function toggleMenu() {
    const isOpen = DOM.mobileMenu.classList.contains('is-open');
    if (isOpen) closeMenu();
    else openMenu();
}

function openMenu() {
    DOM.mobileMenu.classList.add('is-open');
    DOM.burgerBtn.classList.add('is-active');
    document.body.style.overflow = 'hidden';
}

function closeMenu() {
    DOM.mobileMenu.classList.remove('is-open');
    DOM.burgerBtn.classList.remove('is-active');
    document.body.style.overflow = '';
}

// ========== 9. SMOOTH ANCHOR SCROLL ==========
function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            const target = anchor.getAttribute('href');
            if (target === '#') return;
            const el = document.querySelector(target);
            if (el && lenis) {
                e.preventDefault();
                lenis.scrollTo(el, { offset: -80, duration: 1.2 });
            }
        });
    });
}

// ========== 10. MAGNETIC BUTTON EFFECT ==========
function initMagneticButtons() {
    DOM.magneticBtns.forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(btn, {
                x: x * 0.25,
                y: y * 0.25,
                duration: 0.4,
                ease: 'power2.out',
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.6,
                ease: 'elastic.out(1, 0.5)',
            });
        });
    });
}

// ========== 11. CUSTOM CURSOR ==========
function initCustomCursor() {
    // Only on devices with fine pointer
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const cursor = document.createElement('div');
    cursor.classList.add('custom-cursor');
    document.body.appendChild(cursor);

    let cursorX = 0, cursorY = 0;
    let currentX = 0, currentY = 0;

    document.addEventListener('mousemove', (e) => {
        cursorX = e.clientX;
        cursorY = e.clientY;
    });

    // Smooth cursor follow
    function updateCursor() {
        currentX += (cursorX - currentX) * 0.15;
        currentY += (cursorY - currentY) * 0.15;
        cursor.style.left = currentX + 'px';
        cursor.style.top = currentY + 'px';
        requestAnimationFrame(updateCursor);
    }
    updateCursor();

    // Enlarge on interactive elements
    const hoverTargets = document.querySelectorAll('a, button, .service-card, .value-card, .client-logo');
    hoverTargets.forEach((el) => {
        el.addEventListener('mouseenter', () => cursor.classList.add('is-active'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('is-active'));
    });
}

// ========== 12. CONTACT FORM HANDLER ==========
function initContactForm() {
    const form = document.querySelector('.contact__form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = form.querySelector('button[type="submit"] span');
        const originalText = btn.textContent;
        btn.textContent = 'جاري الإرسال...';

        // Simulate submission
        setTimeout(() => {
            btn.textContent = 'تم الإرسال ✓';
            form.reset();
            setTimeout(() => {
                btn.textContent = originalText;
            }, 2000);
        }, 1500);
    });
}

// ========== 13. MARBLE TEXTURE OVERLAY ==========
function initMarbleTexture() {
    // Generate a subtle SVG marble noise pattern as background overlay
    const svgNoise = '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><filter id="marble"><feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="4" seed="5" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0.03"/></feComponentTransfer></filter><rect width="100%" height="100%" filter="url(#marble)" fill="white"/></svg>';
    try {
        const encoded = btoa(svgNoise);
        // Read computed background and append, or set fresh
        const current = getComputedStyle(document.body).backgroundImage;
        if (current && current !== 'none') {
            document.body.style.backgroundImage = current + `, url("data:image/svg+xml;base64,${encoded}")`;
        } else {
            document.body.style.backgroundImage = `url("data:image/svg+xml;base64,${encoded}")`;
        }
    } catch (e) {
        console.warn('Marble texture generation failed:', e);
    }
}

// ========== SAFE INIT HELPER ==========
function safeInit(name, fn) {
    try { fn(); }
    catch (e) { console.error(`[${name}] init failed:`, e); }
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
    // Mark body as loading
    document.body.classList.add('is-loading');

    // Init Lenis first
    safeInit('Lenis', initLenis);

    // Init non-scroll-dependent features
    safeInit('MobileMenu', initMobileMenu);
    safeInit('SmoothAnchors', initSmoothAnchors);
    safeInit('MagneticButtons', initMagneticButtons);
    safeInit('CustomCursor', initCustomCursor);
    safeInit('ContactForm', initContactForm);
    safeInit('MarbleTexture', initMarbleTexture);
    safeInit('HeaderScroll', initHeaderScroll);
    safeInit('Parallax', initParallax);
    safeInit('ScrollProgress', initScrollProgress);

    // Start preloader (triggers hero + scroll anims on complete)
    // This MUST always run, so give it its own try-catch
    try {
        initPreloader();
    } catch (e) {
        console.error('Preloader failed, revealing page:', e);
        document.getElementById('preloader').style.display = 'none';
        document.body.classList.remove('is-loading');
        initHeroAnimation();
        initScrollAnimations();
    }
});

// ========== RESIZE HANDLER ==========
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        ScrollTrigger.refresh();
    }, 250);
});
