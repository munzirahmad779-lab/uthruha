import Link from "next/link";
import { Faq } from "@/components/faq";
import { CaraKerja, CtaBand, Fitur, Harga, Hero } from "@/components/landing";
import { UjiCobaTamu } from "@/components/uji-coba";
import { loginGoogleAktif } from "@/lib/security/akses";

/**
 * Beranda desain terpilih (rombakan 18 Nov 2026): lima bagian saja
 * (pahlawan + diagram bab, uji coba, cara kerja, fitur, harga), lalu
 * FAQ di atas ladang titik dan panel penutup gradasi. Susunan lama
 * sebelas bagian dipadatkan; penawaran lapis kini satu rumah di
 * halaman Akun.
 */
const FAQ = [
  {
    q: "Apakah naskah saya dikirim ke server?",
    a: "Isi draf naskah Anda disimpan di penyimpanan lokal peramban Anda sendiri (localStorage). Ia tetap ada meski Anda menutup tab, dan konsekuensinya tidak ikut pindah bila Anda membersihkan data peramban atau berganti perangkat; karena itu biasakan mengekspor .docx. Yang disimpan di server hanya akun Anda (nama, email, foto dari Google) dan catatan proyek seperti judul, kategori, dan pemakaian fitur, agar aturan lapis dan proyek Anda dikenali. Teks yang Anda minta diproses fitur AI dikirim ke penyedia AI (Google Gemini/Groq) sebatas permintaan itu. Rinciannya ada di Kebijakan Privasi (/privasi).",
  },
  {
    q: "Apakah ini bisa menuliskan skripsi saya dari nol?",
    a: "Tidak, dan memang tidak dirancang untuk itu. Yang Kitabah lakukan adalah menyusun kerangka tiap bagian dari konteks penelitian Anda, lalu menandai tempat yang harus Anda isi dengan data, temuan, dan analisis sendiri. Bagian yang belum Anda isi tetap terlihat sebagai penanda, bukan kalimat palsu.",
  },
  {
    q: "Apakah hasilnya bisa langsung diserahkan ke pembimbing?",
    a: "Belum. Draf yang dihasilkan adalah kerangka kerja: strukturnya sudah benar, tetapi isinya masih perlu data, rujukan, dan penalaran Anda. Yang biasanya paling cepat terlihat oleh pembimbing adalah bagian yang masih berisi penanda, jadi lengkapi dulu bagian-bagian itu sebelum dibawa ke bimbingan.",
  },
  {
    q: "Apakah data jurnal di direktori itu akurat?",
    a: "Data direktori bersifat indikatif dan berubah dari waktu ke waktu: biaya publikasi, status indeks, dan cakupan bisa berubah kapan saja. Karena itu setiap entri diberi catatan verifikasi dan tautan resmi. Jangan pernah mengirim naskah hanya berdasarkan data di halaman ini.",
  },
  {
    q: "Apakah aplikasi ini gratis?",
    a: "Ada lapis gratis dan lapis Premium. Gratis memakai kunci akses gratis (diminta lewat email, lihat halaman /masuk; masuknya dengan Google lalu kunci itu): satu proyek, pencarian rujukan tanpa batas, dan maksimal tiga footnote dalam satu paragraf. Premium (Rp10.000/bulan, harga promo pembuka) membuka proyek dan footnote tanpa batas dan chat agen AI. Uji coba gratis di halaman ini tidak memerlukan akun sama sekali. Aturan lengkapnya ada di Ketentuan Layanan (/ketentuan).",
  },
];

export default function HomePage() {
  return (
    <div className="dark-page -mb-24">
      <Hero />
      {/* googleAktif meneruskan flag TAHAN LOGIN GOOGLE ke CTA uji coba. */}
      <UjiCobaTamu googleAktif={loginGoogleAktif()} />
      <CaraKerja />
      <Fitur />
      <Harga />

      <section className="bg-dotdark" style={{ backgroundSize: "22px 22px" }}>
        <div className="wrap pb-16 sm:pb-20">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <span className="eyebrow-dark">FAQ</span>
              <h2 className="mt-3 font-tight text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Pertanyaan yang sering muncul.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-lav-300">
                Belum terjawab? Setiap halaman punya catatan pemakaian di bagian bawah.
                Untuk hal teknis penulisan, mulai dari{" "}
                <Link href="/panduan" className="font-semibold text-white underline decoration-white/40 underline-offset-2 hover:decoration-white">
                  panduan
                </Link>
                .
              </p>
              <p className="mt-6 font-arabic text-lg text-lav-400" dir="rtl">
                العلم نور والجهل ظلام
              </p>
            </div>
            <Faq items={FAQ} />
          </div>
        </div>
      </section>

      <CtaBand />

      <p className="wrap -mt-6 pb-10 text-center text-[11px] leading-relaxed text-lav-400">
        Kitabah adalah proyek alat bantu penulisan independen. Tidak berafiliasi dengan
        perguruan tinggi mana pun, dan tidak menggantikan pedoman penulisan yang
        dikeluarkan program studi Anda.
      </p>
    </div>
  );
}
