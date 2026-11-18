import Link from "next/link";
import { BrandLockup } from "@/components/brand";
import { IconLock } from "@/components/icons";

const COLUMNS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Ruang kerja",
    links: [
      { href: "/mulai", label: "Mulai proyek baru" },
      { href: "/proyek", label: "Daftar proyek" },
      { href: "/panduan", label: "Panduan penulisan" },
    ],
  },
  {
    title: "Di dalam ruang kerja",
    links: [
      { href: "/proyek", label: "Tab Bahasa: istilah, frasa, lugawi" },
      { href: "/proyek", label: "Tab Periksa: ortografi & simulasi sidang" },
      { href: "/proyek", label: "Tab Rujukan: cari & pasang footnote" },
    ],
  },
  {
    title: "Riset & akun",
    links: [
      { href: "/jurnal", label: "Direktori jurnal" },
      { href: "/kunci", label: "Kunci API pribadi" },
      { href: "/akun", label: "Akun & Premium" },
    ],
  },
];

/**
 * Kaki situs navy berlapis (desain terpilih, rombakan 18 Nov 2026).
 * Tautan alat lama (/alat#...) diganti rumah barunya di dalam ruang
 * kerja karena halaman /alat sudah dibubarkan.
 */
export function SiteFooter() {
  return (
    <footer className="no-print mt-24 bg-navy-950 text-lav-300">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <div className="[&_span]:!text-[#f5f5f7]">
              <BrandLockup />
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-lav-400">
              Ruang kerja penulisan karya ilmiah berbahasa Arab. Dibangun untuk mahasiswa
              dan peneliti yang menulis dalam bahasa Arab, bukan terjemahan mesin dari
              bahasa lain.
            </p>
            <p className="mt-3 text-sm font-semibold italic text-senja-pink">
              &ldquo;Menulis dengan Adab, Merujuk dengan Benar.&rdquo;
            </p>
            <p className="mt-5 font-arabic text-lg text-lav-200" dir="rtl">
              وَقُل رَّبِّ زِدْنِي عِلْمًا
            </p>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-lav-400/70">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="inline-flex items-center gap-1.5 text-sm text-lav-300/85 transition hover:text-white"
                    >
                      {l.label}
                      <IconLock className="h-3 w-3 text-lav-400/50" aria-label="Perlu masuk" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-10 flex items-center gap-1.5 text-xs text-lav-400/70">
          <IconLock className="h-3.5 w-3.5 shrink-0" aria-hidden />
          Semua tautan ruang kerja dan riset di atas memerlukan masuk
          dengan kunci akses. Yang terbuka tanpa masuk hanya beranda, halaman
          ketentuan, dan halaman privasi.
        </p>

        <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-lav-400/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Kitabah. Draf tetap milik penulisnya.{" "}
            <Link href="/privasi" className="underline decoration-white/20 underline-offset-2 transition hover:text-white">
              Privasi
            </Link>{" "}
            ·{" "}
            <Link href="/ketentuan" className="underline decoration-white/20 underline-offset-2 transition hover:text-white">
              Ketentuan
            </Link>
          </p>
          <p className="max-w-lg sm:text-right">
            Alat bantu penulisan, bukan pengganti pembimbing, dan bukan jasa pembuatan
            karya ilmiah. Setiap sitasi wajib diperiksa pada sumber aslinya.
          </p>
        </div>
      </div>
    </footer>
  );
}
