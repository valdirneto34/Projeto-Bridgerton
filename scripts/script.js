const livros = document.querySelectorAll('div.livro');
const links = document.querySelectorAll('nav#menu a');

function marcarLivroAtual(entradas) {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            links.forEach((link) => {
                const ehAtual = link.getAttribute('href') === '#' + entrada.target.id;
                link.classList.toggle('atual', ehAtual);
            });
        }
    });
}

const observador = new IntersectionObserver(marcarLivroAtual, {
    rootMargin: '-40% 0px -60% 0px'
});

livros.forEach((livro) => observador.observe(livro));