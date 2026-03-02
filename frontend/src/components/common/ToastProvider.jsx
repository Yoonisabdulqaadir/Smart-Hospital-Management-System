import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from "lucide-react";
import clsx from "clsx";

const ToastContext = createContext(null);

const iconMap = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
  warning: TriangleAlert
};

const toneMap = {
  success: "border-success/40 text-success",
  error: "border-alert/40 text-alert",
  info: "border-brand/40 text-brand",
  warning: "border-amber-400/40 text-amber-500"
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((current) => current.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    ({ title, description = "", type = "info", duration = 3500 }) => {
      const id = crypto.randomUUID();
      setToasts((current) => [...current, { id, title, description, type }]);
      window.setTimeout(() => removeToast(id), duration);
      return id;
    },
    [removeToast]
  );

  const value = useMemo(
    () => ({
      toast,
      removeToast
    }),
    [toast, removeToast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed right-4 top-4 z-50 flex w-full max-w-xs flex-col gap-3">
        {toasts.map((item) => {
          const Icon = iconMap[item.type] || Info;
          return (
            <div
              key={item.id}
              className="pointer-events-auto animate-rise rounded-panel border border-border bg-surface p-4 shadow-soft"
            >
              <div className="flex items-start gap-3">
                <Icon className={clsx("mt-0.5 h-5 w-5", toneMap[item.type])} />
                <div className="flex-1">
                  <p className="text-sm font-semibold">{item.title}</p>
                  {item.description ? (
                    <p className="mt-1 text-xs text-muted">{item.description}</p>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={() => removeToast(item.id)}
                  className="rounded-action p-1 text-muted transition-all hover:bg-bg hover:text-text"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used inside ToastProvider");
  }
  return context;
}

