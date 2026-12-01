function applyPortfolioLinks(config) {
    if (!config) return;

    const mailtoHref = `mailto:${config.email}`;
    const whatsappHref = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(config.whatsappMessage)}`;

    const linkTargets = [
        { ids: ['nav-github', 'mobile-github'], href: config.githubUrl },
        { ids: ['nav-linkedin', 'mobile-linkedin'], href: config.linkedinUrl },
        { ids: ['submenu-email', 'mobile-submenu-email', 'cta-email'], href: mailtoHref },
        { ids: ['submenu-whatsapp', 'mobile-submenu-whatsapp', 'cta-whatsapp'], href: whatsappHref }
    ];

    linkTargets.forEach(({ ids, href }) => {
        ids.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.href = href;
        });
    });
}

function initPortfolio() {
    applyPortfolioLinks(window.PORTFOLIO_CONFIG);
    if (typeof window.initNavigation === 'function') window.initNavigation();
    if (typeof window.initTypewriter === 'function') window.initTypewriter();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPortfolio);
} else {
    initPortfolio();
}
