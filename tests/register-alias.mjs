import { register } from "node:module";
import { pathToFileURL } from "node:url";

register(
  `data:text/javascript,${encodeURIComponent(`
    import { existsSync } from "node:fs";
    import path from "node:path";
    import { pathToFileURL } from "node:url";

    const rootDir = process.cwd();

    export async function resolve(specifier, context, nextResolve) {
      let target = specifier;
      if (target.startsWith("@/")) {
        target = path.join(rootDir, "src", target.slice(2));
        for (const ext of ["", ".ts", ".tsx", "/index.ts"]) {
          const candidate = target + ext;
          if (existsSync(candidate)) {
            return nextResolve(pathToFileURL(candidate).href, context);
          }
        }
      }
      if ((target.startsWith("./") || target.startsWith("../")) && context.parentURL?.startsWith("file:")) {
        const parentPath = new URL(context.parentURL).pathname;
        const resolved = path.resolve(path.dirname(decodeURIComponent(parentPath.replace(/^\\/([A-Za-z]:)/, "$1"))), target);
        for (const ext of ["", ".ts", ".tsx"]) {
          const candidate = resolved + ext;
          if (existsSync(candidate)) {
            return nextResolve(pathToFileURL(candidate).href, context);
          }
        }
      }
      return nextResolve(specifier, context);
    }
  `)}`,
  pathToFileURL("./"),
);
