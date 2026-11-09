import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server.js";
import type { HelmetServerState } from "react-helmet-async";
import App, { publicPages } from "./App";

export const paths = publicPages.map(({ path }) => path);

export function render(path: string) {
  const context: { helmet?: HelmetServerState } = {};
  const body = renderToString(
    <StaticRouter location={path}>
      <App helmetContext={context} />
    </StaticRouter>,
  );
  if (!context.helmet) throw new Error(`Missing metadata for ${path}`);
  const { title, meta, link, script } = context.helmet;

  return {
    body,
    head: [title, meta, link, script].map((tag) => tag.toString()).join("\n"),
  };
}
