"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandLockup } from "@/components/brand";
import { IconArrowRight, IconClose, IconLock, IconMenu } from "@/components/icons";

/** terkunci = halaman di balik gerbang kunci akses; ditandai ikon gembok
 * agar pengunjung tahu sejak awal, bukan sesudah diklik. */
const NAV: { href: string; label: string; terkunci?: boolean }[] = [
  { href: "/#cara-kerja", label: "Cara Kerja" },
  { href: "/#fitur", label: "Fitur" },
  { href: "/#harga", label: "Harga" },
  { href: "/jurnal", label: "Jurnal", terkunci: true },
  { href: "/panduan", label: "Panduan", terkunci: true },
  { href: "/kunci", label: "Kunci API", terkunci: true },
];

/**
 * Navigasi melayang desain terpilih (rombakan 18 Nov 2026): pil navy
 * melayang di atas halaman, satu tombol Masuk dan satu tombol Ruang
 * Kerja. Tautan "Integritas Akademik" lama dibuang karena menunjuk
 * halaman yang sama dengan Panduan (satu fungsi, satu rumah).
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="no-print sticky top-0 z-40 bg-navy-950">
      <div className="wrap pb-3 pt-3 sm:pt-4">
        <div
          className={`flex h-14 items-center justify-between gap-3 rounded-full border py-2 pl-4 pr-2 transition-colors duration-300 sm:pl-5 ${
            scrolled
              ? "border-white/15 bg-navy-900/95 shadow-lift backdrop-blur-xl"
              : "border-white/10 bg-navy-900/85 backdrop-blur-md"
          }`}
        >
          <Link href="/" className="rounded-full" aria-label="Kitabah · beranda">
            <span className="[&_span]:!text-[#f5f5f7]">
              <BrandLockup compact />
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-[13px] font-medium text-lav-300 transition hover:bg-white/5 hover:text-white"
              >
                {item.label}
                {item.terkunci && (
                  <IconLock className="h-3 w-3 text-lav-400" aria-label="Perlu masuk" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/akun" className="hidden text-[13px] font-medium text-lav-300 transition hover:text-white sm:inline-flex">
              Akun
            </Link>
            <Link href="/masuk" className="btn-dark-ghost !px-4 !py-2 text-[13px]">
              Masuk
            </Link>
            <Link href="/proyek" className="btn-senja !px-4 !py-2 text-[13px]">
              <IconLock className="h-3.5 w-3.5" aria-label="Perlu masuk" />
              Ruang Kerja
              <IconArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Tutup menu" : "Buka menu"}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-lav-200 lg:hidden"
            >
              {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden">
            <nav className="mt-2 grid gap-1 rounded-3xl border border-white/10 bg-navy-900 p-2 shadow-lift">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-1.5 rounded-2xl px-3 py-3 text-sm font-medium text-lav-200 hover:bg-white/5"
                >
                  {item.label}
                  {item.terkunci && (
                    <>
                      <IconLock className="h-3.5 w-3.5 text-lav-400" aria-hidden />
                      <span className="text-xs font-normal text-lav-400">perlu masuk</span>
                    </>
                  )}
                </Link>
              ))}
              <Link
                href="/akun"
                onClick={() => setOpen(false)}
                className="flex items-center gap-1.5 rounded-2xl px-3 py-3 text-sm font-medium text-lav-200 hover:bg-white/5"
              >
                Akun & Premium
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
