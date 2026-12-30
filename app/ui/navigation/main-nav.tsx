"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import clsx from "clsx";

import {
  FaBars,
  FaTimes,
  FaTachometerAlt,
  FaSignInAlt,
} from "react-icons/fa";

import TropLogo from "../trop-logo";

const links = [
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Install", href: "/install" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];

export default function MainNav() {
  const [nav, setNav] = useState(false);
  const { status } = useSession();
  const pathname = usePathname();

  const isAuthenticated = status === "authenticated";

  const accountLink = isAuthenticated
    ? "/dashboard"
    : "/login";

  const accountLabel = isAuthenticated
    ? "Dashboard"
    : "Log In";

  const AccountIcon = isAuthenticated
    ? FaTachometerAlt
    : FaSignInAlt;

  const closeMenu = () => setNav(false);

  return (
   <header
  id="trop-nav"
  className="relative z-50 border-b border-tropical-teal/30 bg-[#0B3323] text-white shadow-md"
>

      <nav
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8"
        aria-label="Main navigation"
      >

        {/* LOGO */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex items-center transition hover:opacity-90"
          aria-label="Tropical Landscaping Co homepage"
        >
          <TropLogo />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-2 md:flex">

          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                "rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200",
                pathname === link.href
                  ? "bg-white/15 text-white"
                  : "text-green-100 hover:bg-white/10 hover:text-white"
              )}
            >
              {link.name}
            </Link>
          ))}

          {/* ACCOUNT BUTTON */}
          {status !== "loading" && (
            <Link
              href={accountLink}
              className="ml-3 inline-flex items-center gap-2 rounded-full bg-tropical-forest px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-tropical-teal hover:text-tropical-dark"
            >
              <AccountIcon className="h-4 w-4" />
              {accountLabel}
            </Link>
          )}

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setNav(!nav)}
          className="rounded-lg p-2 text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-tropical-teal md:hidden"
          aria-label={nav ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={nav}
          aria-controls="mobile-navigation"
        >
          {nav ? (
            <FaTimes className="h-6 w-6" />
          ) : (
            <FaBars className="h-6 w-6" />
          )}
        </button>

      </nav>

      {/* MOBILE NAVIGATION */}
      {nav && (
        <div
          id="mobile-navigation"
          className="absolute left-0 top-full w-full border-t border-white/10 bg-tropical-dark shadow-xl md:hidden"
        >
          <div className="flex flex-col gap-2 px-5 py-6">

            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={clsx(
                  "rounded-xl px-5 py-3 text-lg font-medium transition",
                  pathname === link.href
                    ? "bg-tropical-forest text-white"
                    : "text-green-100 hover:bg-white/10 hover:text-white"
                )}
              >
                {link.name}
              </Link>
            ))}

            {/* MOBILE ACCOUNT LINK */}
            {status !== "loading" && (
              <Link
                href={accountLink}
                onClick={closeMenu}
                className="mt-4 flex items-center justify-center gap-3 rounded-xl bg-tropical-forest px-5 py-4 font-semibold text-white transition hover:bg-tropical-teal hover:text-tropical-dark"
              >
                <AccountIcon className="h-5 w-5" />
                {accountLabel}
              </Link>
            )}

          </div>
        </div>
      )}

    </header>
  );
}