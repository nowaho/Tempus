import type { Plugin } from "vite";

export function cspPlugin(): Plugin {
  return {
    name: "html-csp",
    transformIndexHtml(html, ctx) {
      const isDev = Boolean(ctx.server);
      const policy = isDev
        ? "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' ws://localhost:5123 http://localhost:5123;"
        : "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:;";
      return html.replace(
        "<!--CSP-->",
        `<meta http-equiv="Content-Security-Policy" content="${policy}" />`,
      );
    },
  };
}