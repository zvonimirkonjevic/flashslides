import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ButtonLinkProps {
  href: string;
  className?: string;
  children: React.ReactNode;
}

export function PillLink({ href, className = "", children }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`btn-pill inline-flex h-[52px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-[15.5px] font-medium ${className}`}
    >
      {children}
      <ArrowRight aria-hidden="true" className="btn-arrow size-4.5" />
    </Link>
  );
}
