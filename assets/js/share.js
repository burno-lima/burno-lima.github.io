// Janela de compartilhar: copiar o link, menu "..." e, onde existir, o menu do próprio aparelho.
(() => {
    const dialog = document.getElementById('share-dialog');
    const openButton = document.getElementById('share-open');
    if (!dialog || !openButton) return;

    const { url, title } = dialog.dataset;
    const status = dialog.querySelector('.share-status');
    const menu = dialog.querySelector('.share-menu');
    const menuButton = dialog.querySelector('.share-more > button');
    const native = dialog.querySelector('.share-native');
    let timer;

    function toggleMenu(show) {
        menu.hidden = !show;
        menuButton.setAttribute('aria-expanded', show);
    }

    openButton.addEventListener('click', () => dialog.showModal());
    dialog.querySelector('.share-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => toggleMenu(false));
    menuButton.addEventListener('click', () => toggleMenu(menu.hidden));

    dialog.addEventListener('click', (event) => {
        // Clique fora da caixa fecha a janela; fora do menu, só o menu.
        if (event.target === dialog) dialog.close();
        else if (!event.target.closest('.share-more')) toggleMenu(false);
    });

    // Com o menu aberto, o Esc fecha só o menu.
    dialog.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape' || menu.hidden) return;
        event.preventDefault();
        toggleMenu(false);
        menuButton.focus();
    });

    dialog.querySelector('.share-copy').addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(url);
            status.textContent = 'Link copied!';
        } catch {
            status.textContent = 'Could not copy the link.';
        }
        clearTimeout(timer);
        timer = setTimeout(() => { status.textContent = ''; }, 2000);
    });

    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
        native.hidden = false;
        // Fechar o menu do aparelho sem escolher nada rejeita a promessa; não é erro.
        native.firstElementChild.addEventListener('click', () => navigator.share({ title, url }).catch(() => {}));
    }
})();
