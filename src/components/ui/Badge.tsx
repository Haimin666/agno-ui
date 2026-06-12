"use client";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "error" | "info";
  dot?: boolean;
}

const variantClasses = {
  default: "bg-white/10 text-[#a1a1aa]",
  success: "bg-green-500/20 text-green-400",
  warning: "bg-yellow-500/20 text-yellow-400",
  error: "bg-red-500/20 text-red-400",
  info: "bg-blue-500/20 text-blue-400",
};

export default function Badge({ children, variant = "default", dot = false }: BadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-medium ${variantClasses[variant]}`}>
      {dot && (
        <span className={`size-1.5 rounded-full ${
          variant === "success" ? "bg-green-400" :
          variant === "warning" ? "bg-yellow-400" :
          variant === "error" ? "bg-red-400" :
          variant === "info" ? "bg-blue-400" :
          "bg-[#a1a1aa]"
        }`} />
      )}
      {children}
    </span>
  );
}
