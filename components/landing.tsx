import Link from "next/link";
import { IconArrowRight, IconCheck, IconLock } from "@/components/icons";

/**
 * Halaman landas desain terpilih (rombakan 18 Nov 2026):
 * kerangka AI Bridge (navy sangat gelap, gradasi senja, panel navy,
 * huruf Inter Tight + JetBrains Mono) dengan pola Hero Bingkai Ponsel
 * untuk bagian pahlawan (teks kiri, ponsel CSS kanan, cahaya hijau).
 * Isi mengikuti alur menulis Pedoman Mangkoso yang menjadi pedoman
 * bawaan web: judul, isykal, daftar isi pedoman, kalimat kunci,
 * rujukan, footnote, periksa, ekspor.
 */

function PhoneWorkspace() {
  return (
    <div className="relative mx-auto w-fit">
      <div className="phone-glow" aria-hidden />
      <div className="phone-frame" role="img" aria-label="Contoh tampilan ruang kerja Kitabah di ponsel: daftar isi risalah mengikuti pedoman, Bab I sampai Bab IV, dengan progres penulisan.">
        <div className="phone-notch" aria-hidden />
        <div className="flex h-full flex-col rounded-[30px] bg-[#f5f5f7] p-4 text-left">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-neutral-500">
            Ruang kerja
          </p>
          <p dir="rtl" className="mt-1.5 font-naskh text-[13px] font-semibold leading-relaxed text-neutral-900">
            منهج الاختصار في كتب أصول التفسير
          </p>
          <div className="mt-3 space-y-2 text-[10.5px] font-medium text-neutral-700">
            {[
              ["Bab I · Pendahuluan", "Fashl mengikuti pedoman", "72%"],
              ["Bab II · Isykal 1", "Definisi & hakikat", "45%"],
              ["Bab III · Isykal 2", "Penjelasan rinci", "20%"],
              ["Bab IV · Isykal 3", "Hukum & tarjih", "0%"],
            ].map(([bab, isi, persen]) => (
              <div key={bab} className="rounded-xl bg-white p-2.5 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-neutral-900">{bab}</span>
                  <span className="font-mono text-[9px] text-neutral-500">{persen}</span>
                </div>
                <p className="mt-0.5 text-neutral-500">{isi}</p>
                <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-neutral-200">
                  <div
                    className="h-full rounded-full bg-segar-500"
                    style={{ width: persen }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-auto rounded-xl bg-navy-950 p-3 text-center text-[11px] font-semibold text-white">
            Pasang footnote dari rujukan nyata
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="wrap grid items-center gap-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-2 lg:pb-24">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-lav-400">
            Ruang kerja karya ilmiah berbahasa Arab
          </p>
          <h1 className="mt-4 font-tight text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            Menulis risalah mengikuti pedoman,{" "}
            <span className="grad-text">bab demi bab.</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-lav-300">
            Kitabah menyusun daftar isi dari judul Anda mengikuti Pedoman Mangkoso sebagai
            pedoman bawaan: Bab I berisi fashl pedoman, Bab II menjawab isykal pertama, Bab III
            isykal kedua, Bab IV isykal ketiga. Kalimat kunci disusun per bab, rujukan dicari
            dari sumber nyata, footnote terpasang di tempatnya, dan naskah diperiksa sebelum
            diekspor ke DOCX.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href="/mulai" className="btn-senja">
              <IconLock className="h-4 w-4" aria-label="Perlu masuk" />
              Mulai menulis
              <IconArrowRight className="h-4 w-4" />
            </Link>
            <Link href="#cara-kerja" className="btn-dark-ghost">
              Lihat cara kerja
            </Link>
          </div>
          <ul className="mt-8 space-y-2 text-[13px] text-lav-300">
            {[
              "Isi naskah tersimpan di peramban Anda sendiri, bukan di server",
              "Pedoman Mangkoso terpasang sebagai pedoman bawaan web",
              "Rujukan hanya dari sumber yang bisa Anda buka dan periksa",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2">
                <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-segar-400" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <PhoneWorkspace />
      </div>

      {/* Diagram bercabang: satu judul menjadi tiga isykal, tiap isykal satu bab. */}
      <div className="wrap pb-16 lg:pb-20">
        <div className="panel-dark p-5 sm:p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-lav-400">
            Dari judul menjadi susunan bab
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {[
              ["Isykal 1", "Bab II", "Definisi luas istilah kunci judul, hakikat persoalan, pembahasan lanjutan. Tarjih hanya antar definisi."],
              ["Isykal 2", "Bab III", "Penjelasan rinci persoalan kedua, tanpa tarjih penulis."],
              ["Isykal 3", "Bab IV", "Hukum dan tarjih penulis sebagai produk akhir penelitian."],
            ].map(([isykal, bab, isi]) => (
              <div key={bab} className="rounded-2xl border border-white/10 bg-navy-950/60 p-4">
                <p className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-lav-400">
                  <span>{isykal}</span>
                  <span className="text-senja-pink">{bab}</span>
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-lav-200">{isi}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const LANGKAH = [
  {
    no: "01",
    judul: "Judul dan isykal",
    isi: "Tulis judul risalah, pilih pedoman (Mangkoso terpilih sebagai bawaan), dan susun maksimal 3 isykal. Judul yang belum memenuhi syarat tidak bisa lanjut.",
  },
  {
    no: "02",
    judul: "Daftar isi mengikuti pedoman",
    isi: "Daftar isi bab tersusun otomatis dari judul dan template pedoman, lalu terpasang di tab Struktur: Bab I dengan fashl pedoman, Bab II sampai IV menjawab isykal satu per satu, ditutup khatimah.",
  },
  {
    no: "03",
    judul: "Kalimat kunci dan rujukan",
    isi: "Untuk tiap bab, Kitabah mengusulkan kata kunci lalu 3 kalimat kunci yang bisa Anda kunci agar tidak tertimpa. Rujukan dicari dari kalimat kunci itu, termasuk dari DOI, dan temuan disimpan di kotak temuan bab.",
  },
  {
    no: "04",
    judul: "Tulis, periksa, ekspor",
    isi: "Tulis per bagian di tab Tulis dan pasang footnote di tempatnya (aturan alur: minimal 2 footnote per paragraf dari sumber nyata). Tab Periksa menghitung kata per bagian dan memeriksa gerbang mutu rujukan. Selesai: ekspor DOCX, daftar pustaka, dan tabel verifikasi.",
  },
];

export function CaraKerja() {
  return (
    <section id="cara-kerja" className="wrap scroll-mt-28 pb-16 lg:pb-24">
      <p className="eyebrow-dark">Cara kerja</p>
      <h2 className="mt-3 max-w-2xl font-tight text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Empat tahap, sesuai alur pedoman.
      </h2>
      <div className="mt-8 grid gap-3 md:grid-cols-2">
        {LANGKAH.map((l) => (
          <article key={l.no} className="panel-dark p-5 sm:p-6">
            <p className="font-mono text-[12px] text-senja-pink">{l.no}</p>
            <h3 className="mt-2 font-tight text-lg font-bold text-white">{l.judul}</h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-lav-300">{l.isi}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

const FITUR = [
  {
    judul: "Struktur yang tidak menyimpang dari pedoman",
    isi: "Template pedoman terpasang di web, bukan Anda ketik ulang: fashl Bab I, ikatan satu bab satu isykal, dan penomoran footnote bersambung mengikuti Pedoman Mangkoso. Tab Struktur memeriksa kesesuaian daftar isi proyek terhadap template itu.",
  },
  {
    judul: "Rujukan dari kalimat kunci, bukan karangan",
    isi: "Pencarian berjalan dari set kalimat kunci yang Anda kurasi per bab. Jurnal wajib bisa diverifikasi lewat DOI; kitab dicari di korpus turats. Yang tidak ditemukan tidak diganti dengan karangan: panel pencarian melaporkan apa adanya.",
  },
  {
    judul: "Footnote terpasang di kalimat yang tepat",
    isi: "Footnote dipasang per kalimat dari rujukan tersimpan atau kotak temuan, dengan data kitab lengkap. Tab Periksa menjaga tidak ada sitasi yang rujukannya hilang, dan tab Ekspor menghasilkan DOCX kanan-ke-kiri siap dibawa ke pembimbing.",
  },
];

export function Fitur() {
  return (
    <section id="fitur" className="wrap scroll-mt-28 pb-16 lg:pb-24">
      <p className="eyebrow-dark">Fitur inti</p>
      <h2 className="mt-3 max-w-2xl font-tight text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Tiga hal yang dijaga Kitabah.
      </h2>
      <div className="mt-8 grid gap-3 lg:grid-cols-3">
        {FITUR.map((f) => (
          <article key={f.judul} className="panel-dark p-5 sm:p-6">
            <h3 className="font-tight text-lg font-bold leading-snug text-white">{f.judul}</h3>
            <p className="mt-2 text-[13.5px] leading-relaxed text-lav-300">{f.isi}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Harga() {
  return (
    <section id="harga" className="wrap scroll-mt-28 pb-16 lg:pb-24">
      <p className="eyebrow-dark">Harga</p>
      <h2 className="mt-3 max-w-2xl font-tight text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Tiga lapis, satu halaman akun.
      </h2>
      <div className="mt-8 grid gap-3 lg:grid-cols-3">
        <article className="panel-dark flex flex-col p-6">
          <h3 className="font-tight text-lg font-bold text-white">Gratis</h3>
          <p className="mt-1 text-[13px] text-lav-400">Kunci akses diminta lewat email</p>
          <ul className="mt-4 flex-1 space-y-2 text-[13.5px] leading-relaxed text-lav-200">
            <li>1 proyek</li>
            <li>Pencarian rujukan tanpa batas</li>
            <li>Maksimal 3 footnote dalam satu paragraf</li>
            <li>Seluruh tab ruang kerja</li>
          </ul>
          <Link href="/masuk" className="btn-dark-ghost mt-6">
            Masuk
          </Link>
        </article>

        <article className="rounded-3xl bg-senja p-[1.5px]">
          <div className="flex h-full flex-col rounded-[calc(1.5rem-1.5px)] bg-navy-900 p-6">
            <h3 className="font-tight text-lg font-bold text-white">Premium</h3>
            <p className="mt-1 font-tight text-2xl font-bold text-white">
              Rp10.000<span className="text-sm font-semibold text-lav-300"> / bulan</span>
            </p>
            <p className="text-[12px] text-lav-400">Harga promo pembuka</p>
            <ul className="mt-4 flex-1 space-y-2 text-[13.5px] leading-relaxed text-lav-200">
              <li>Proyek tanpa batas jumlah</li>
              <li>Footnote tanpa batas dalam satu paragraf</li>
              <li>Generate footnote otomatis</li>
              <li>Chat agen AI di dalam web</li>
            </ul>
            <Link href="/akun" className="btn-senja mt-6">
              Buka Akun & Premium
            </Link>
          </div>
        </article>

        <article className="panel-dark flex flex-col p-6">
          <h3 className="font-tight text-lg font-bold text-white">Mahasiswa</h3>
          <p className="mt-1 text-[13px] text-lav-400">Akun terdaftar lewat admin</p>
          <ul className="mt-4 flex-1 space-y-2 text-[13.5px] leading-relaxed text-lav-200">
            <li>Fitur Premium terbuka untuk akun mahasiswa terdaftar</li>
            <li>Pemakaian AI memakai kunci API Anda sendiri (BYOK)</li>
            <li>Kunci Gemini dan Groq gratis dari penyedia masing-masing</li>
            <li>Kunci tersimpan terenkripsi, tidak tampil ke siapa pun</li>
          </ul>
          <Link href="/kunci" className="btn-dark-ghost mt-6">
            <IconLock className="h-3.5 w-3.5" aria-label="Perlu masuk" />
            Isi kunci API
          </Link>
        </article>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="wrap pb-20">
      <div className="rounded-[2rem] bg-senja p-[1.5px]">
        <div className="rounded-[calc(2rem-1.5px)] bg-navy-900/40 px-6 py-12 text-center sm:px-10">
          <h2 className="mx-auto max-w-2xl font-tight text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Judul Anda sudah menunggu disusun.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[14px] leading-relaxed text-white/85">
            Buat proyek pertama, dan daftar isi risalah Anda tersusun mengikuti pedoman sejak
            menit pertama.
          </p>
          <Link
            href="/mulai"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-navy-950 transition hover:-translate-y-0.5"
          >
            <IconLock className="h-4 w-4" aria-label="Perlu masuk" />
            Mulai proyek baru
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
