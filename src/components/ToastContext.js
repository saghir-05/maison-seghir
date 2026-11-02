import { createContext, useContext } from "react";

export const ToastContext = createContext(() => {});

/** Returns the prototype toast function: notify("message"). */
export function useToast() {
  return useContext(ToastContext);
}
