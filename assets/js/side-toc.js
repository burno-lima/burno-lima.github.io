// Destaca no índice lateral a seção que está sendo lida.
(() => {
    const toc = document.querySelector('.side-toc');
    if (!toc) return;

    const sections = [...toc.querySelectorAll('a[href^="#"]')]
        .map((link) => ({ link, heading: document.getElementById(decodeURIComponent(link.hash.slice(1))) }))
        .filter((section) => section.heading);
    if (!sections.length) return;
    let current = null;
    let ticking = false;

    function update() {
        ticking = false;
        // Altura em que o subtítulo para ao ser clicado, logo abaixo do cabeçalho fixo.
        const offset = parseFloat(getComputedStyle(sections[0].heading).scrollMarginTop) + 8;
        const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        const passed = sections.filter((section) => section.heading.getBoundingClientRect().top <= offset);
        // No fim da página a última seção pode não alcançar o topo.
        const active = atEnd && window.scrollY > 0 ? sections.at(-1) : passed.at(-1);
        if (active === current) return;

        current?.link.removeAttribute('aria-current');
        current = active;
        if (!current) return;
        current.link.setAttribute('aria-current', 'location');

        // Índice maior que a tela: mantém o item atual visível sem mexer na página.
        const box = toc.getBoundingClientRect();
        const item = current.link.getBoundingClientRect();
        if (item.top < box.top || item.bottom > box.bottom) {
            toc.scrollTop += item.top - box.top - box.height / 2;
        }
    }

    function schedule() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(update);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
})();
