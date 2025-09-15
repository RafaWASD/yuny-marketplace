import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: "lg" | "md" | "sm";
  variant?: "outline" | "default";
}

export const Button: React.FC<ButtonProps> = ({
  size = "md",
  variant = "default",
  className = "",
  children,
  ...props
}) => {
  let base = "rounded-lg px-6 py-3 font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 ";
  let sizeClass = size === "lg" ? "text-lg py-3 px-6" : size === "sm" ? "text-sm py-1.5 px-3" : "text-base py-2 px-4";
  let variantClass =
    variant === "outline"
      ? "border border-white bg-transparent text-white hover:bg-white hover:text-purple-700"
      : "bg-yellow-400 text-purple-900 hover:bg-yellow-300";
  return (
    <button className={`${base} ${sizeClass} ${variantClass} ${className}`} {...props}>
      {children}
    </button>
  );
};
