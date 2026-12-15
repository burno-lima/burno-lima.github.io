// Menu hambúrguer do celular.
(() => {
    const button = document.getElementById('menu-toggle');
    const menu = document.getElementById('menu');
    if (!button || !menu) return;

    const isOpen = () => button.getAttribute('aria-expanded') === 'true';
    const toggle = (open) => button.setAttribute('aria-expanded', open);

    button.addEventListener('click', () => toggle(!isOpen()));

    // Toque fora do menu fecha.
    document.addEventListener('click', (event) => {
        if (isOpen() && !menu.contains(event.target) && !button.contains(event.target)) toggle(false);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape' || !isOpen()) return;
        toggle(false);
        button.focus();
    });

    // Ao voltar pelo navegador, a página não reaparece com o menu aberto.
    window.addEventListener('pagehide', () => toggle(false));
})();
