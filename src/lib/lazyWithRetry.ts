import { lazy, type ComponentType, type LazyExoticComponent } from "react";

/**
 * Wraps React.lazy with automatic retry logic to handle temporary network dropouts
 * or dev-server restarts without crashing the app with "Importing a module script failed".
 */
export function lazyWithRetry<T extends ComponentType<any>>(
  componentImport: () => Promise<{ default: T }>,
  retries = 2,
  interval = 400,
): LazyExoticComponent<T> {
  return lazy(() =>
    new Promise<{ default: T }>((resolve, reject) => {
      const attempt = (remainingAttempts: number) => {
        componentImport()
          .then(resolve)
          .catch((error) => {
            if (remainingAttempts > 0) {
              setTimeout(() => {
                attempt(remainingAttempts - 1);
              }, interval);
            } else {
              // Check if it's a module loading failure
              const isChunkLoadFailed =
                error?.message?.includes("Importing a module script failed") ||
                error?.message?.includes("Failed to fetch dynamically imported module") ||
                error?.name === "ChunkLoadError";

              if (isChunkLoadFailed) {
                const lastReload = sessionStorage.getItem("nav_lazy_reload");
                const now = Date.now();
                if (!lastReload || now - parseInt(lastReload, 10) > 8000) {
                  sessionStorage.setItem("nav_lazy_reload", String(now));
                  window.location.reload();
                  return;
                }
              }
              reject(error);
            }
          });
      };
      attempt(retries);
    }),
  );
}
