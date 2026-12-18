
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ShieldCheck } from "lucide-react";
import QSILogo from "./QSILogo";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const pathname = usePathname();
  const isSecurityPage = pathname === "/security";

  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-slate-100 bg-white/85 backdrop-blur-lg">

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          aria-label="QSi Semiconductors home"
        >
          <QSILogo />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 lg:flex xl:gap-8">

          {/* Technology */}
          <Link
            href="/#technology"
            className="text-sm font-medium text-slate-700 transition hover:text-blue-700"
          >
            Technology
          </Link>

          {/* Markets */}
          <Link
            href="/#markets"
            className="text-sm font-medium text-slate-700 transition hover:text-blue-700"
          >
            Markets
          </Link>

          {/* Partnerships */}
          <Link
            href="/#partners"
            className="text-sm font-medium text-slate-700 transition hover:text-blue-700"
          >
            Partnerships
          </Link>

          {/* Security */}
          <Link
            href="/security"
            aria-current={isSecurityPage ? "page" : undefined}
            className={`group relative inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold transition ${
              isSecurityPage
                ? "text-blue-700"
                : "text-[#0057b8] hover:text-blue-800"
            }`}
          >

            <ShieldCheck
              size={19}
              strokeWidth={1.8}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:scale-110"
            />

            Security

            <span
              aria-hidden="true"
              className={`absolute -bottom-2 left-0 h-0.5 w-full origin-left rounded-full bg-[#0075bf] transition-transform duration-300 ${
                isSecurityPage
                  ? "scale-x-100"
                  : "scale-x-0 group-hover:scale-x-100"
              }`}
            />

          </Link>

          {/* Investment Section */}
          <Link
            href="/#investment"
            className="text-sm font-medium text-slate-700 transition hover:text-blue-700"
          >
            Investment
          </Link>

          {/* Investor Teaser Download */}
          <Link
            href="/documents/QSi_Investor_Teaser_v2.0.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="
              whitespace-nowrap
              rounded-full
              bg-blue-700
              px-6
              py-3
              text-sm
              font-semibold
              text-white
              shadow-sm
              transition
              duration-300
              hover:-translate-y-0.5
              hover:bg-blue-800
              hover:shadow-lg
            "
          >
            Investment
          </Link>

        </div>

        {/* Mobile Navigation Button */}
        <button
          type="button"
          className="rounded-lg p-1 text-slate-700 transition hover:text-blue-700 lg:hidden"
          onClick={() => setOpen((previous) => !previous)}
          aria-label={
            open
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >

          {open ? <X size={28} /> : <Menu size={28} />}

        </button>

      </nav>

      {/* Mobile Navigation Menu */}
      {open && (
        <div
          id="mobile-navigation"
          className="max-h-[75dvh] overflow-y-auto border-t border-slate-100 bg-white px-6 py-6 shadow-lg lg:hidden"
        >

          <div className="flex flex-col gap-5">

            {/* Technology */}
            <Link
              href="/#technology"
              onClick={closeMenu}
              className="font-medium text-slate-700 transition hover:text-blue-700"
            >
              Technology
            </Link>

            {/* Markets */}
            <Link
              href="/#markets"
              onClick={closeMenu}
              className="font-medium text-slate-700 transition hover:text-blue-700"
            >
              Markets
            </Link>

            {/* Partnerships */}
            <Link
              href="/#partners"
              onClick={closeMenu}
              className="font-medium text-slate-700 transition hover:text-blue-700"
            >
              Partnerships
            </Link>

            {/* Security */}
            <Link
              href="/security"
              onClick={closeMenu}
              aria-current={isSecurityPage ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 font-semibold transition ${
                isSecurityPage
                  ? "border-sky-300 bg-sky-100 text-blue-700"
                  : "border-sky-100 bg-sky-50 text-[#0057b8] hover:border-sky-300 hover:bg-sky-100"
              }`}
            >

              <ShieldCheck
                size={22}
                strokeWidth={1.8}
                aria-hidden="true"
              />

              Security

            </Link>

            {/* Investment Section */}
            <Link
              href="/#investment"
              onClick={closeMenu}
              className="font-medium text-slate-700 transition hover:text-blue-700"
            >
              Investment
            </Link>

            {/* Investor Teaser Download */}
            <Link
              href="/documents/QSi_Investor_Teaser_v2.0.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="
                rounded-full
                bg-blue-700
                px-6
                py-3
                text-center
                text-sm
                font-semibold
                text-white
                shadow-sm
                transition
                duration-300
                hover:-translate-y-0.5
                hover:bg-blue-800
                hover:shadow-lg
              "
            >
              Investment
            </Link>

          </div>

        </div>
      )}

    </header>
  );
}
