export default function Button({
  label,
  variant = "primary",
  onClick,
  disabled = false,
  className,
}) {
  const variants = {
    primary: "bp-2 rounded-md bg-[oklch(29.3%_0.066_243.157)] text-white hover:bg-[oklch(26.3%_0.066_243.157)]",
    secondary: "bg-slate-500 hover:bg-slate-600",
    danger: "bg-red-600 hover:bg-red-700",
    success: "bg-green-600 hover:bg-green-700",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        px-5 py-2 rounded-md text-sm font-medium text-white
        transition-colors duration-200
        ${variants[variant] || variants.primary}
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
        ${className}
      `}
    >
      {label}
    </button>
  );
}
