window.initTypewriter = function () {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function runTypewriter(element, text, speed = 38, delay = 250) {
        if (!element || element.dataset.typed === 'true') return;
        element.dataset.typed = 'true';

        if (prefersReducedMotion) {
            element.textContent = text;
            element.classList.add('typing-done');
            return;
        }

        element.textContent = '';

        let index = 0;
        setTimeout(() => {
            const interval = setInterval(() => {
                if (index < text.length) {
                    element.textContent += text.charAt(index);
                    index++;
                } else {
                    clearInterval(interval);
                    setTimeout(() => {
                        element.classList.add('typing-done');
                    }, 1600);
                }
            }, speed);
        }, delay);
    }

    function prepareShell(element) {
        const text = element.textContent.replace(/\s+/g, ' ').trim();
        if (!text) return null;

        if (!element.getAttribute('aria-label')) {
            element.setAttribute('aria-label', text);
        }

        const shell = document.createElement('span');
        shell.className = 'typewriter-shell';

        const ghost = document.createElement('span');
        ghost.className = 'typewriter-ghost';
        ghost.setAttribute('aria-hidden', 'true');
        ghost.textContent = text;

        const live = document.createElement('span');
        live.className = 'typewriter-live';
        live.setAttribute('aria-hidden', 'true');

        shell.append(ghost, live);
        element.textContent = '';
        element.appendChild(shell);

        return { live, text };
    }

    function typeIntoLive(live, text, speed, keepCursorMs) {
        return new Promise((resolve) => {
            live.classList.add('typing-cursor');
            let index = 0;
            const interval = setInterval(() => {
                if (index < text.length) {
                    live.textContent += text.charAt(index);
                    index++;
                    return;
                }
                clearInterval(interval);
                if (keepCursorMs > 0) {
                    setTimeout(() => {
                        live.classList.add('typing-done');
                        resolve();
                    }, keepCursorMs);
                } else {
                    live.classList.remove('typing-cursor');
                    resolve();
                }
            }, speed);
        });
    }

    const targets = new Map();
    const trajectoryEl = document.getElementById('typing-trajectory');
    const footerEl = document.getElementById('typing-footer');

    if (trajectoryEl) {
        targets.set(trajectoryEl, {
            text: 'Da primeira tela de login aos próximos desafios em tecnologia.',
            speed: 36,
            delay: 300
        });
    }

    if (footerEl) {
        targets.set(footerEl, {
            text: 'Aprendizado contínuo. Soluções reais.',
            speed: 42,
            delay: 200
        });
    }

    if (targets.size > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const config = targets.get(entry.target);
                if (config) {
                    runTypewriter(entry.target, config.text, config.speed, config.delay);
                }
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.25 });

        targets.forEach((_, el) => observer.observe(el));
    }

    if (prefersReducedMotion) return;

    const cardQueues = new Map();
    const timelineCards = document.querySelectorAll('#trajetoria #projetos article');

    timelineCards.forEach(card => {
        const heading = card.querySelector('h3');
        const body = card.querySelector('p');
        const steps = [];

        if (heading) {
            const prepared = prepareShell(heading);
            if (prepared) steps.push({ ...prepared, speed: 22, keepCursorMs: 0 });
        }

        if (body) {
            const prepared = prepareShell(body);
            if (prepared) steps.push({ ...prepared, speed: 12, keepCursorMs: 900 });
        }

        if (steps.length > 0) {
            cardQueues.set(card, steps);
        }
    });

    if (cardQueues.size === 0) return;

    async function animateCard(card, delayMs) {
        if (card.dataset.typed === 'true') return;
        card.dataset.typed = 'true';

        const steps = cardQueues.get(card);
        if (!steps) return;

        if (delayMs > 0) {
            await new Promise(resolve => setTimeout(resolve, delayMs));
        }

        for (const step of steps) {
            await typeIntoLive(step.live, step.text, step.speed, step.keepCursorMs);
        }
    }

    const cardObserver = new IntersectionObserver((entries) => {
        let visibleBatchIndex = 0;
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            animateCard(entry.target, visibleBatchIndex * 180);
            visibleBatchIndex++;
            cardObserver.unobserve(entry.target);
        });
    }, { threshold: 0.15 });

    cardQueues.forEach((_, card) => cardObserver.observe(card));
};
