"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

import {
  DocumentDuplicateIcon,
  HomeIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";

const links = [
  { name: "Home", href: "/", icon: HomeIcon },
  { name: "About", href: "/about", icon: DocumentDuplicateIcon },
  { name: "Dashboard", href: "/dashboard", icon: UserGroupIcon },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Dashboard navigation">
      <div className="flex flex-col gap-2">
        {links.map((link) => {
          const LinkIcon = link.icon;
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.name}
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              className={clsx(
                "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-tropical-soft text-tropical-dark shadow-sm"
                  : "text-tropical-text hover:bg-tropical-soft hover:text-tropical-forest"
              )}
            >
              <LinkIcon
                className={clsx(
                  "h-5 w-5",
                  isActive
                    ? "text-tropical-forest"
                    : "text-tropical-accent"
                )}
              />

              <span>{link.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}