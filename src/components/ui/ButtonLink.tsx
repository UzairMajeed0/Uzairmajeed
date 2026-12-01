import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "ghost" | "accent";
  size?: "md" | "sm";
  icon?: boolean;
  external?: boolean;
  className?: string;
};

export function ButtonLink({ href, children, variant = "solid", size = "md", icon = true, external, className = "" }: Props) {
  const cls = ["btn", variant === "ghost" && "btn-ghost", variant === "accent" && "btn-accent", size === "sm" && "btn-sm", className]
    .filter(Boolean)
    .join(" ");
  const inner = (
    <>
      {children}
      {icon && (
        <span className="btn-icon" aria-hidden="true">
          <ArrowUpRight size={14} />
        </span>
      )}
    </>
  );
  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls} data-magnetic target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} data-magnetic>
      {inner}
    </Link>
  );
}
