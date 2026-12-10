/** Caminhos com basePath (GitHub Pages: /portfolio). */
export function basePath(): string {
  return process.env.NEXT_PUBLIC_BASE_PATH ?? "";
}

export function withBasePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const base = basePath();
  if (!base) return normalized;
  if (normalized === "/") return `${base}/`;
  return `${base}${normalized}`;
}

export function homePath(): string {
  return withBasePath("/");
}

export function projectPath(id: string): string {
  return withBasePath(`/project/${id}`);
}