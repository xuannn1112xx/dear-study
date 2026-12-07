import React from "react";
import { cn } from "@/lib/utils";
export const Input=React.forwardRef(({className,...props},ref)=><input ref={ref} className={cn("flex h-11 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-brand-900",className)} {...props}/>);
Input.displayName="Input";
