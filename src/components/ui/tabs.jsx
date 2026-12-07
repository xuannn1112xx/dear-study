import * as TabsPrimitive from "@radix-ui/react-tabs";
export const Tabs=TabsPrimitive.Root;
export const TabsList=({className="",...p})=><TabsPrimitive.List className={`inline-flex items-center rounded-xl bg-slate-100 p-1 dark:bg-slate-700 ${className}`} {...p}/>;
export const TabsTrigger=({className="",...p})=><TabsPrimitive.Trigger className={`rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition data-[state=active]:bg-white data-[state=active]:text-brand-700 data-[state=active]:shadow-sm dark:text-slate-300 dark:data-[state=active]:bg-slate-600 dark:data-[state=active]:text-white ${className}`} {...p}/>;
