window.initNavigation = function () {
    const desktopDropdown = document.getElementById('desktop-contact-dropdown');
    const desktopContactBtn = document.getElementById('desktop-contact-btn');
    const desktopContactMenu = document.getElementById('desktop-contact-menu');
    const desktopContactChevron = document.getElementById('desktop-contact-chevron');

    function toggleDesktopMenu(forceState) {
        if (!desktopContactMenu || !desktopContactBtn || !desktopContactChevron) return;
        const isOpen = typeof forceState === 'boolean'
            ? forceState
            : !desktopContactMenu.classList.contains('is-open');

        desktopContactMenu.classList.toggle('is-open', isOpen);
        desktopContactBtn.setAttribute('aria-expanded', String(isOpen));
        desktopContactChevron.classList.toggle('rotate-180', isOpen);
    }

    if (desktopContactBtn && desktopContactMenu && desktopDropdown) {
        desktopContactBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleDesktopMenu();
        });

        document.addEventListener('click', (e) => {
            if (!desktopDropdown.contains(e.target)) {
                toggleDesktopMenu(false);
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                toggleDesktopMenu(false);
            }
        });

        desktopContactMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => toggleDesktopMenu(false));
        });
    }

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileIconOpen = document.getElementById('mobile-icon-open');
    const mobileIconClose = document.getElementById('mobile-icon-close');
    const mobileContactToggle = document.getElementById('mobile-contact-toggle');
    const mobileContactSubmenu = document.getElementById('mobile-contact-submenu');
    const mobileContactChevron = document.getElementById('mobile-contact-chevron');

    function setMobileMenuOpen(isOpen) {
        if (!mobileMenu || !mobileIconOpen || !mobileIconClose || !mobileMenuBtn) return;
        mobileMenu.classList.toggle('hidden', !isOpen);
        mobileIconOpen.classList.toggle('hidden', isOpen);
        mobileIconClose.classList.toggle('hidden', !isOpen);
        mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    }

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            setMobileMenuOpen(mobileMenu.classList.contains('hidden'));
        });
    }

    if (mobileContactToggle && mobileContactSubmenu && mobileContactChevron) {
        mobileContactToggle.addEventListener('click', () => {
            const isSubHidden = mobileContactSubmenu.classList.contains('hidden');
            mobileContactSubmenu.classList.toggle('hidden', !isSubHidden);
            mobileContactChevron.classList.toggle('rotate-180', isSubHidden);
            mobileContactToggle.setAttribute('aria-expanded', String(isSubHidden));
        });
    }

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => setMobileMenuOpen(false));
    });

    const navItems = document.querySelectorAll('.nav-item');
    const sections = [
        { id: 'sobre-mim', el: document.getElementById('sobre-mim') },
        { id: 'projetos', el: document.getElementById('projetos') },
        { id: 'contatos', el: document.getElementById('contatos') }
    ];

    function setActiveNav(activeId) {
        navItems.forEach(item => {
            const target = item.getAttribute('data-nav-link');
            const indicator = item.querySelector('.nav-indicator');
            const isContactBtn = item.id === 'desktop-contact-btn';
            const isActive = (target === activeId) || (isContactBtn && activeId === 'contatos');

            item.classList.toggle('font-semibold', isActive);
            item.classList.toggle('text-ink-primary', isActive);
            item.classList.toggle('font-medium', !isActive);
            item.classList.toggle('text-ink-secondary', !isActive);

            if (indicator) {
                indicator.classList.toggle('opacity-100', isActive);
                indicator.classList.toggle('opacity-0', !isActive);
            }
        });
    }

    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY + 180;
        const nearBottom = (window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 60);

        if (nearBottom) {
            setActiveNav('contatos');
            return;
        }

        let current = 'sobre-mim';
        sections.forEach(sec => {
            if (sec.el && scrollPosition >= sec.el.offsetTop) {
                current = sec.id;
            }
        });
        setActiveNav(current);
    }, { passive: true });
};
