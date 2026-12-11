function viteBase(): string {
  return import.meta.env.BASE_URL ?? "/";
}

export function basePath(): string {
  const base = viteBase();
  if (base === "/") return "";
  return base.replace(/\/$/, "");
}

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

export function assetBasePath(): string {
  return basePath();
}
