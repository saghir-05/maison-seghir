import { useContext, useEffect } from "react";
import { PageMetaContext } from "../components/PageMetaContext";

/** Read the current page metadata inside the site layout. */
export function usePageMetaValue() {
  return useContext(PageMetaContext)?.meta ?? null;
}

/**
 * Register metadata for the current page. Every routed page calls this so a
 * new route always replaces the previous page's values.
 */
export function usePageMeta({ title, description, image, type, robots } = {}) {
  const setMeta = useContext(PageMetaContext)?.setMeta;

  useEffect(() => {
    if (!setMeta) return;
    setMeta({ title, description, image, type, robots });
  }, [setMeta, title, description, image, type, robots]);
}
