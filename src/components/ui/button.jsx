import React from "react";
import { cn } from "@/lib/utils";
const variants = {
  default: "bg-brand-600 text-white hover:bg-brand-700 shadow-sm",
  secondary: "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600",
  outline: "border border-slate-200 bg-transparent hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800",
  ghost: "hover:bg-slate-100 dark:hover:bg-slate-800",
  danger: "bg-rose-500 text-white hover:bg-rose-600"
};
export const Button = React.forwardRef(({className, variant="default", size="default", ...props}, ref) => (
  <button ref={ref} className={cn("inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 disabled:pointer-events-none disabled:opacity-50", size==="icon"?"h-10 w-10":size==="sm"?"h-9 px-3 text-sm":"h-11 px-4 text-sm", variants[variant]||variants.default, className)} {...props}/>
));
Button.displayName="Button";
