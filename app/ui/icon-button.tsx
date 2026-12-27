import Link from 'next/link';
import React from 'react';

interface IconButtonProps {
  href: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  colorClass?: string;
  ariaLabel: string;
}

export default function IconButton({
  href,
  icon: Icon,
  colorClass,
  ariaLabel,
}: IconButtonProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center"
      aria-label={ariaLabel}
    >
      <Icon className={`mr-2 ${colorClass ?? ''}`} />
    </Link>
  );
}