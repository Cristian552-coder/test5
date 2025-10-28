import clsx from "clsx";
import React from "react";

type Props = { children: React.ReactNode; onClick?: () => void; variant?: "default" | "ghost" | "outline" | "secondary" | "destructive"; size?: "sm" | "md" | "icon"; className?: string; title?: string; };

export const Button: React.FC<Props> = ({ children, onClick, variant = "default", size = "md", className, title, }) => {
  const base = "rounded-xl font-semibold transition focus:outline-none";
  const v = variant === "default" ? "bg-indigo-600 text-white hover:bg-indigo-700" : variant === "ghost" ? "bg-transparent text-gray-800 hover:bg-gray-100" : variant === "outline" ? "border border-gray-300 text-gray-800 hover:bg-gray-50" : variant === "secondary" ? "bg-gray-900 text-white hover:bg-gray-800" : "bg-red-600 text-white hover:bg-red-700";
  const s = size === "sm" ? "px-2.5 py-1.5 text-sm" : size === "icon" ? "p-2" : "px-3 py-2";
  return (
    <button title={title} onClick={onClick} className={clsx(base, v, s, className)}>
      {children}
    </button>
  );
};
