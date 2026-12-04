const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function sitePath(path: `/${string}`): string {
  return `${base}${path}`;
}

export function chapterHref(part: string, id: string): string {
  return sitePath(`/${part}/${id}/`);
}
