document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       MOBILE NAVIGATION TOGGLE
       ========================================================================== */
    const navToggle = document.getElementById('navToggle');
    const navMenu   = document.getElementById('navMenu');
    const navLinks  = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });
    }

    /* ==========================================================================
       HEADER SCROLL STYLE
       ========================================================================== */
    const header = document.querySelector('.main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.backgroundColor = 'rgba(251, 250, 248, 0.97)';
                header.style.boxShadow = '0 2px 20px rgba(92,64,51,0.08)';
            } else {
                header.style.backgroundColor = 'rgba(251, 250, 248, 0.85)';
                header.style.boxShadow = 'none';
            }
        });
    }

    /* ==========================================================================
       SCROLL-REVEAL ANIMATIONS
       ========================================================================== */
    const revealEls = document.querySelectorAll(
        '.info-item-card, .craft-card, .festival-card, .agri-card, .dir-card, .product-card, .pillar-img-card'
    );

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        revealEls.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            observer.observe(el);
        });
    }

    /* ==========================================================================
       CIRCUITS – TAB + DAY SELECTOR
       ========================================================================== */
    const circuitTabs   = document.querySelectorAll('#circuitTabs .circuit-tab-btn');
    const circuitPanels = document.querySelectorAll('#circuitContent .circuit-panel');

    function resetCircuitDays(circuitPanel, circuitId) {
        const dayBtns   = circuitPanel.querySelectorAll('.day-btn');
        const dayPanels = circuitPanel.querySelectorAll('.day-panel');
        dayBtns.forEach((b, i)   => b.classList.toggle('active', i === 0));
        dayPanels.forEach((p, i) => p.classList.toggle('active', i === 0));
    }

    circuitTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            circuitTabs.forEach(t   => t.classList.remove('active'));
            circuitPanels.forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            const panel = document.getElementById(tab.dataset.circuit);
            if (panel) {
                panel.classList.add('active');
                resetCircuitDays(panel, tab.dataset.circuit);
            }
        });
    });

    circuitPanels.forEach(circuitPanel => {
        const circuitId = circuitPanel.id;
        const dayBtns   = circuitPanel.querySelectorAll('.day-btn');
        dayBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                dayBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const dayNum = btn.dataset.day;
                circuitPanel.querySelectorAll('.day-panel').forEach(p => p.classList.remove('active'));
                const target = circuitPanel.querySelector(`[data-day-panel="${circuitId}-${dayNum}"]`);
                if (target) target.classList.add('active');
            });
        });
    });

    /* ==========================================================================
       DIRECTORY FILTERING (sejourner.html)
       ========================================================================== */
    const dirFilterBtns = document.querySelectorAll('#directoryTabs .dir-filter-btn');
    const dirCards      = document.querySelectorAll('#directoryGrid .dir-card');

    if (dirFilterBtns.length) {
        dirFilterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                dirFilterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.dataset.filter;

                dirCards.forEach(card => {
                    const match = filter === 'all' || card.dataset.type === filter;
                    card.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
                    if (match) {
                        card.style.display = '';
                        // Trigger reflow then fade in
                        requestAnimationFrame(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        });
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(8px)';
                        setTimeout(() => { card.style.display = 'none'; }, 250);
                    }
                });
            });
        });
    }

    /* ==========================================================================
       CONTACT FORM (contact.html)
       ========================================================================== */
    const contactForm  = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');
    const submitBtn    = document.getElementById('submitContact');

    if (contactForm && formFeedback && submitBtn) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();

            const name    = document.getElementById('fullName')?.value?.trim();
            const email   = document.getElementById('email')?.value?.trim();
            const subject = document.getElementById('subject')?.value;
            const message = document.getElementById('message')?.value?.trim();

            // Basic validation
            if (!name || !email || !subject || !message) {
                formFeedback.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Veuillez remplir tous les champs obligatoires.';
                formFeedback.className = 'form-feedback error';
                formFeedback.classList.remove('hidden');
                return;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                formFeedback.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i> Veuillez saisir une adresse email valide.';
                formFeedback.className = 'form-feedback error';
                formFeedback.classList.remove('hidden');
                return;
            }

            // Loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Envoi en cours...';
            formFeedback.classList.add('hidden');

            // Simulate async send (1.5s)
            setTimeout(() => {
                const safeName  = name.replace(/</g, '&lt;').replace(/>/g, '&gt;');
                const safeEmail = email.replace(/</g, '&lt;').replace(/>/g, '&gt;');
                formFeedback.innerHTML = `<i class="fa-solid fa-circle-check"></i> Merci <strong>${safeName}</strong> ! Votre message a bien été reçu. Nous vous répondrons à <em>${safeEmail}</em> dans les 24h.`;
                formFeedback.className = 'form-feedback success';
                formFeedback.classList.remove('hidden');
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Envoyer le message';
            }, 1500);
        });
    }

    /* ==========================================================================
       THEME SWITCHER (cycle: light → dark → mosaic)
       ========================================================================== */
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
        const themes = ['light', 'dark', 'mosaic'];
        let idx = 0;

        const saved = localStorage.getItem('sbeitla-theme');
        if (saved && themes.includes(saved)) {
            idx = themes.indexOf(saved);
            applyTheme(saved);
        }

        themeBtn.addEventListener('click', () => {
            idx = (idx + 1) % themes.length;
            const t = themes[idx];
            applyTheme(t);
            localStorage.setItem('sbeitla-theme', t);
        });

        function applyTheme(t) {
            if (t === 'light') {
                document.body.removeAttribute('data-theme');
                themeBtn.title = 'Mode actuel : Clair — cliquer pour Sombre';
            } else if (t === 'dark') {
                document.body.setAttribute('data-theme', 'dark');
                themeBtn.title = 'Mode actuel : Sombre — cliquer pour Mosaïque';
                if (header) header.style.backgroundColor = 'rgba(18,18,18,0.95)';
            } else {
                document.body.setAttribute('data-theme', 'mosaic');
                themeBtn.title = 'Mode actuel : Mosaïque — cliquer pour Clair';
                if (header) header.style.backgroundColor = 'rgba(251,250,248,0.88)';
            }
        }
    }

    /* ==========================================================================
       SMOOTH SCROLL FOR ANCHOR LINKS
       ========================================================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    /* ==========================================================================
       HERO PARALLAX (subtle effect on scroll)
       ========================================================================== */
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
        }, { passive: true });
    }

    /* ==========================================================================
       HERO TITLE TYPING ANIMATION
       ========================================================================== */
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.style.animation = 'fadeInUp 0.9s ease-out both';
        const heroDesc = document.querySelector('.hero-description');
        if (heroDesc) heroDesc.style.animation = 'fadeInUp 0.9s 0.2s ease-out both';
        const heroStats = document.querySelector('.hero-stats');
        if (heroStats) heroStats.style.animation = 'fadeInUp 0.9s 0.4s ease-out both';
    }
});
