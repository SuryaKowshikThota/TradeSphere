"use client";
import { createContext, useContext, useRef, useState } from "react";

const ToastContext = createContext(() => {});

// The small pop-up message at the bottom of the screen.
export function ToastProvider({ children }) {
  const [toast, setToast] = useState({ text: "", error: false, show: false });
  const timer = useRef(null);

  function showToast(text, error = false) {
    setToast({ text, error, show: true });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(t => ({ ...t, show: false })), 3000);
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className={"popup-message" + (toast.show ? " show" : "") + (toast.error ? " error" : "")} role="status">
        {toast.text}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
