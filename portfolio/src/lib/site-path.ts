export const sitePath = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

export function getRoutePath(pathname: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  if (pathname === base) return "/";
  if (!pathname.startsWith(`${base}/`)) return "/404.html";
  return pathname.slice(base.length).replace(/\/+$/, "") || "/";
}
