/** Prefixo Vite (`/portfolio/` no GitHub Pages, `/` em dev). */
function viteBase(): string {
  return import.meta.env.BASE_URL ?? "/";
}

/** Caminho base sem barra final (ex.: `/portfolio` ou ``). */
export function basePath(): string {
  const base = viteBase();
  if (base === "/") return "";
  return base.replace(/\/$/, "");
}

/** Rotas internas com prefixo do site. */
export function withBasePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const prefix = basePath();
  if (!prefix) return normalized;
  if (normalized === "/") return `${prefix}/`;
  return `${prefix}${normalized}`;
}

export function homePath(): string {
  return withBasePath("/");
}

export function projectPath(id: string): string {
  return withBasePath(`/project/${id}`);
}

/** Prefixo para ficheiros em `public/` (`/portfolio` ou ``). */
export function assetBasePath(): string {
  return basePath();
}