import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
}

export function Button({ variant = "primary", className = "", children, ...props }: ButtonProps) {
  const baseClasses = "px-6 py-3 font-semibold text-sm transition-colors duration-200 cursor-pointer text-center flex items-center justify-center";
  
  const variants = {
    primary: "bg-[#1C69D4] hover:bg-[#185AB5] text-white",
    secondary: "bg-[#EAEAEA] hover:bg-[#D4D4D4] text-[#262626]",
    outline: "bg-transparent border border-[#262626] hover:bg-[#262626] hover:text-white text-[#262626]",
  };

  return (
    <button className={`${baseClasses} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
