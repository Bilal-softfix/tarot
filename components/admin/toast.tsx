"use client";

import React, { useEffect, useState } from "react";

export interface ToastMessage {
  id: number;
  message: string;
  type: "success" | "error" | "info";
}

interface ToastProps {
  toasts: ToastMessage[];
  removeToast: (id: number) => void;
}

const Toast: React.FC<ToastProps> = ({ toasts, removeToast }) => {
  return (
    <div className="fixed bottom-4 right-4 z-[9999] space-y-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`glass px-4 py-3 rounded-2xl shadow-xl flex items-start gap-3 max-w-xs border ${
            toast.type === "success"
              ? "border-emerald-500/30"
              : toast.type === "error"
                ? "border-red-500/30"
                : "border-white/20"
          }`}
          onClick={() => removeToast(toast.id)}
        >
          <div className="text-lg mt-0.5">
            {toast.type === "success" && "✅"}
            {toast.type === "error" && "❌"}
            {toast.type === "info" && "ℹ️"}
          </div>
          <div className="text-sm pr-2 flex-1">{toast.message}</div>
          <button className="text-white/40 hover:text-white text-xs">✕</button>
        </div>
      ))}
    </div>
  );
};

export default Toast;
