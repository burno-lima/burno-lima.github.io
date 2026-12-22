// Amplia imagens do post em um modal nativo (<dialog>) ao clicar.
(() => {
    const images = [...document.querySelectorAll('.post-content img')].filter((img) => !img.closest('a'));
    if (!images.length) return;

    const dialog = document.createElement('dialog');
    dialog.className = 'image-dialog';
    dialog.setAttribute('aria-label', 'Enlarged image');

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'image-dialog-close';
    closeBtn.setAttribute('aria-label', 'Close image');
    closeBtn.textContent = '×';

    const figure = document.createElement('figure');
    const zoomImg = document.createElement('img');
    const caption = document.createElement('figcaption');
    figure.append(zoomImg, caption);
    dialog.append(closeBtn, figure);
    document.body.append(dialog);

    let lastTrigger = null;

    function resetZoom() {
        dialog.classList.remove('is-zoomed');
        dialog.scrollTo(0, 0);
    }

    function open(img) {
        lastTrigger = img;
        resetZoom();
        zoomImg.src = img.currentSrc || img.src;
        zoomImg.alt = img.alt || '';
        caption.textContent = img.alt || '';
        caption.hidden = !img.alt;
        dialog.showModal();
    }

    for (const img of images) {
        img.classList.add('zoomable');
        img.tabIndex = 0;
        img.setAttribute('role', 'button');
        img.setAttribute('aria-haspopup', 'dialog');
        img.addEventListener('click', () => open(img));
        img.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                open(img);
            }
        });
    }

    closeBtn.addEventListener('click', () => dialog.close());

    // Se a imagem ainda estiver reduzida na tela (ex.: mobile), tocar alterna zoom real;
    // se já estiver próxima do tamanho original (ex.: desktop grande), clicar fecha.
    zoomImg.addEventListener('click', () => {
        if (dialog.classList.contains('is-zoomed')) {
            resetZoom();
        } else if (zoomImg.naturalWidth > zoomImg.clientWidth * 1.25) {
            dialog.classList.add('is-zoomed');
        } else {
            dialog.close();
        }
    });

    dialog.addEventListener('click', (event) => {
        if (event.target === dialog || event.target === figure) dialog.close();
    });

    dialog.addEventListener('close', () => {
        resetZoom();
        if (lastTrigger) lastTrigger.focus();
    });
})();
