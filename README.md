# blog-burno-lima

Site em [Hugo](https://gohugo.io/) com o tema PaperMod (submódulo git).
A versão do Hugo está fixada no `mise.toml`.

```bash
git submodule update --init            # depois de clonar
mise install                           # instala o Hugo
hugo server -D                         # http://localhost:1313, com rascunhos
hugo new content posts/meu-post.md     # post novo, nasce como rascunho
hugo --minify                          # gera o site em public/
```

Para publicar um post, troque `draft = true` por `false`.
Cada push na `main` publica em https://burno-lima.github.io/ (GitHub Actions).
As visitas aparecem no GoatCounter, ligado por `params.goatcounter` no `hugo.toml`.
