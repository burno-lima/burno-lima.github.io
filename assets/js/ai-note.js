// Selo de IA: o toque abre e fecha a explicação (no computador, basta passar o mouse).
(() => {
    const badge = document.querySelector('.ai-badge');
    if (!badge) return;

    const toggle = (open) => badge.setAttribute('aria-expanded', open);

    badge.addEventListener('click', () => toggle(badge.getAttribute('aria-expanded') !== 'true'));
    // Só o mouse: no toque, o "passar por cima" ficaria preso depois de soltar.
    badge.addEventListener('pointerenter', (event) => {
        if (event.pointerType === 'mouse') badge.classList.add('is-hovered');
    });
    badge.addEventListener('pointerleave', () => badge.classList.remove('is-hovered'));
    document.addEventListener('click', (event) => {
        if (!badge.contains(event.target)) toggle(false);
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') toggle(false);
    });
})();
