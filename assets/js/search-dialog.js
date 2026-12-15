// Busca do blog: abre com Ctrl+K (⌘K no Mac) ou pela barra do cabeçalho.
(() => {
    const dialog = document.getElementById('search-dialog');
    const button = document.getElementById('search-open');
    if (!dialog || !button) return;

    const input = dialog.querySelector('input');
    const status = dialog.querySelector('.search-status');
    const list = dialog.querySelector('.search-results');
    const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
    let index = null;

    // "Olá" e "ola" encontram a mesma coisa.
    const normalize = (text) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

    async function loadIndex() {
        if (index) return;
        const response = await fetch(dialog.dataset.index);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        index = (await response.json()).map((page) => ({
            ...page,
            titleText: normalize(page.title),
            fullText: normalize([page.title, page.description, ...(page.tags || []), page.content].filter(Boolean).join(' ')),
        }));
    }

    function render() {
        list.replaceChildren();
        status.textContent = '';
        const terms = normalize(input.value).split(/\s+/).filter(Boolean);
        if (!index || !terms.length) return;

        const inTitle = (page) => terms.every((term) => page.titleText.includes(term));
        const found = index
            .filter((page) => terms.every((term) => page.fullText.includes(term)))
            .sort((a, b) => inTitle(b) - inTitle(a))
            .slice(0, 10);

        if (!found.length) status.textContent = 'No results.';
        for (const page of found) {
            const link = document.createElement('a');
            link.href = page.permalink;
            const title = document.createElement('strong');
            title.textContent = page.title;
            link.append(title);
            if (page.description) {
                const description = document.createElement('span');
                description.textContent = page.description;
                link.append(description);
            }
            const item = document.createElement('li');
            item.append(link);
            list.append(item);
        }
    }

    async function open() {
        if (dialog.open) return;
        dialog.showModal();
        input.focus();
        input.select();
        try {
            await loadIndex();
            render();
        } catch {
            status.textContent = 'Could not load the search.';
        }
    }

    button.setAttribute('aria-keyshortcuts', isMac ? 'Meta+K' : 'Control+K');
    if (isMac) button.querySelector('kbd').textContent = '⌘K';
    button.addEventListener('click', open);

    document.addEventListener('keydown', (event) => {
        if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === 'k') {
            event.preventDefault();
            dialog.open ? dialog.close() : open();
        }
    });

    input.addEventListener('input', render);

    // Setas percorrem os resultados; Enter no campo abre o primeiro.
    dialog.addEventListener('keydown', (event) => {
        // Sem isto, o Esc só limparia o campo de busca quando há texto.
        if (event.key === 'Escape') {
            event.preventDefault();
            dialog.close();
            return;
        }
        const links = [...list.querySelectorAll('a')];
        if (!links.length) return;
        const current = links.indexOf(document.activeElement);
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            links[Math.min(current + 1, links.length - 1)].focus();
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            (current > 0 ? links[current - 1] : input).focus();
        } else if (event.key === 'Enter' && document.activeElement === input) {
            event.preventDefault();
            links[0].click();
        }
    });

    // Clique fora da caixa fecha.
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) dialog.close();
    });
})();
