**A personal website that presents my projects.**

https://dot-groovy.github.io/portfolio/

## Stack

- [Waku](https://waku.gg) (React 19, SSG)
- Chakra UI + `next-themes` (tema claro/escuro)

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor local |
| `npm run build` | Build produção (`dist/public`) |
| `npm run build:pages` | Build para GitHub Pages (`base: /portfolio/`) |
| `npm run start` | Servir build |

## Estrutura

```
src/
  pages/           # rotas (Waku)
  components/
  lib/
  styles.css       # estilos globais
data/projects.json
public/
waku.config.ts
```