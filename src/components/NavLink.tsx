import { forwardRef } from "react";
import { cn } from "../utils/utils";

interface NavLinkCompatProps {
className?: string;
activeClassName?: string;
pendingClassName?: string;
href: string;
}

const NavLink = forwardRef<HTMLAnchorElement, NavLinkCompatProps>(
({ className, activeClassName, pendingClassName, href, ...props }, ref) => {
return (
<a
ref={ref}
href={href}
className={cn(className)}
{...props}
/>
);
},
);

NavLink.displayName = "NavLink";

export { NavLink };