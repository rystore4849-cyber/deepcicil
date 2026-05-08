// components/Button.jsx
import React from "react";

/**
 * Reusable Button component
 * @param {string} variant - "primary" | "secondary" | "ghost"
 * @param {string} size - "sm" | "md" | "lg"
 * @param {ReactNode} icon - optional icon element (shown on the right)
 * @param {boolean} fullWidth - stretch to full width
 * @param {boolean} loading - show loading state
 */
const Button = ({
  children,
  variant = "primary",
  size = "md",
  icon,
  fullWidth = false,
  loading = false,
  className = "",
  ...props
}) => {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95";

  const variants = {
    primary:
      "bg-teal-500 hover:bg-teal-600 text-white focus-visible:ring-teal-400 shadow-md hover:shadow-teal-300/40",
    secondary:
      "bg-white border border-teal-500 text-teal-600 hover:bg-teal-50 focus-visible:ring-teal-400",
    ghost:
      "bg-transparent text-teal-600 hover:bg-teal-50 focus-visible:ring-teal-400",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-3.5 text-base",
  };

  return (
    <button
      className={[
        base,
        variants[variant],
        sizes[size],
        fullWidth ? "w-full" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? (
        <svg
          className="animate-spin h-4 w-4 text-current"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v8z"
          />
        </svg>
      ) : null}
      <span>{children}</span>
      {icon && !loading ? (
        <span className="flex items-center">{icon}</span>
      ) : null}
    </button>
  );
};

export default Button;