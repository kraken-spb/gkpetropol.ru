"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type MenuItem = {
  href: string;
  label: string;
};

type MobileMenuProps = {
  navItems: readonly MenuItem[];
  careerLinks: readonly MenuItem[];
};

export function MobileMenu({ navItems, careerLinks }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 hover:text-slate-900 md:hidden"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
          <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>

      {open ? (
        <>
          <button
            type="button"
            aria-label="Close menu"
            className="fixed inset-0 z-[90] bg-slate-900/35 backdrop-blur-[1px] md:hidden"
            onClick={closeMenu}
          />
          <div className="fixed right-3 top-[4.25rem] z-[100] w-[min(88vw,320px)] rounded-2xl border border-slate-200 bg-white p-3 text-slate-900 shadow-2xl md:hidden">
            <nav className="grid gap-1 text-slate-900">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-md px-3 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-3 border-t border-slate-200 pt-3">
              <p className="px-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">{"\u0412\u0430\u043A\u0430\u043D\u0441\u0438\u0438"}</p>
              <div className="mt-1 grid gap-1">
                {careerLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md px-3 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}
