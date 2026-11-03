import { useCallback, useMemo, useState } from "react";
import { PageMetaContext } from "./PageMetaContext";

/**
 * Lets a page describe its own title/description while the layout keeps the
 * document metadata in sync with the active locale.
 */
export function PageMetaProvider({ children }) {
  const [meta, setMetaState] = useState(null);
  const setMeta = useCallback((next) => setMetaState(next ?? null), []);
  const value = useMemo(() => ({ meta, setMeta }), [meta, setMeta]);

  return <PageMetaContext.Provider value={value}>{children}</PageMetaContext.Provider>;
}
