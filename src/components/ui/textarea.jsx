import React from "react";
import { cn } from "@/lib/utils";
export const Textarea=React.forwardRef(({className,...props},ref)=><textarea ref={ref} className={cn("flex min-h-28 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:ring-brand-900",className)} {...props}/>);
Textarea.displayName="Textarea";
