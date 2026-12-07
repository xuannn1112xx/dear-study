import React from "react";
import { cn } from "@/lib/utils";
export function Badge({className, variant="default",...props}) {
 const styles={default:"bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-blue-200",success:"bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",warning:"bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",muted:"bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"};
 return <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",styles[variant],className)} {...props}/>;
}
