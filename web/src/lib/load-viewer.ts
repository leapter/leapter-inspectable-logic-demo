const ELEMENT = "leapter-logic-viewer";
const ENTRY = "leapter-blueprint-viewer.esm.js";
const SOURCES = [
  `https://lab.leapter.com/viewer/${ENTRY}`,
  `/vendor/leapter-viewer/${ENTRY}`,
];

// Import the original URL so the browser resolves the entire module graph
// relative to it. A missing static chunk rejects the import too.
export function createViewerLoader(
  importModule: (url: string) => Promise<unknown>,
) {
  let pending: Promise<void> | undefined;
  let attempt = 0;

  async function load() {
    // Browsers can cache failed module loads for the lifetime of the page.
    const suffix = attempt === 0 ? "" : `?retry=${attempt}`;
    attempt++;

    for (const source of SOURCES) {
      if (customElements.get(ELEMENT)) return;
      let timer: ReturnType<typeof setTimeout> | undefined;
      try {
        // Native imports cannot be cancelled. Keep observing a late rejection
        // (e.g. the other bundle already registered the element) via race.
        await Promise.race([
          importModule(source + suffix),
          new Promise<void>((resolve) => {
            timer = setTimeout(resolve, 15_000);
          }),
        ]);
      } catch {
        // Try the next source unless the element is already usable.
      } finally {
        clearTimeout(timer);
      }
    }

    if (!customElements.get(ELEMENT)) {
      throw new Error(
        "Neither the hosted nor the local viewer loaded. Check your connection or the local viewer files.",
      );
    }
  }

  return function loadViewerScript(): Promise<void> {
    return (pending ??= load().catch((error) => {
      pending = undefined;
      throw error;
    }));
  };
}

export const loadViewerScript = createViewerLoader(
  (url) => import(/* webpackIgnore: true */ url),
);
