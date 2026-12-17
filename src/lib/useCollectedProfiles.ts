import { useEffect, useState } from "react";
import {
  hasLoadedCollectedProfiles,
  loadCollectedUniversityProfiles,
} from "./collectedProfiles";

/**
 * React hook that asynchronously loads the code-split collected university profiles dataset
 * (561 institutions collected from official portals, ROR, and Wikidata) so the main SPA bundle
 * stays lightweight while university directory & comparison views render full details.
 */
export function useCollectedProfiles(): boolean {
  const [ready, setReady] = useState<boolean>(() => hasLoadedCollectedProfiles());

  useEffect(() => {
    if (ready) return;
    let active = true;
    loadCollectedUniversityProfiles().then(() => {
      if (active) setReady(true);
    });
    return () => {
      active = false;
    };
  }, [ready]);

  return ready;
}
