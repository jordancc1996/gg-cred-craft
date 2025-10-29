import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

interface InternalLinkProps {
  to: string;
  children: React.ReactNode;
  className?: string;
}

const InternalLink = ({ to, children, className }: InternalLinkProps) => {
  return (
    <NavLink
      to={to}
      className={cn(
        "text-primary hover:text-primary/80 underline decoration-primary/30 hover:decoration-primary transition-colors font-medium",
        className
      )}
    >
      {children}
    </NavLink>
  );
};

export default InternalLink;
