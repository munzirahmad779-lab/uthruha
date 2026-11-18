"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { LoginGoogle } from "@/components/login-google";
import { PremiumPanel } from "@/components/premium-panel";
import { tautanWa } from "@/lib/legal";

interface StatusLapis {
  pengguna: { email: string; nama: string } | null;
  tier?: string;
  premiumSampai?: string | null;
}

interface StatusKunci {
  mahasiswa?: boolean;
  gemini?: { ada: boolean; ekor: string | null };
  groq?: { ada: boolean; ekor: string | null };
}

/**
 * Halaman Akun (rombakan 18 Nov 2026): SATU rumah untuk status akun,
 * ringkasan kunci pribadi, penawaran Premium, dan keluar. Menggantikan
 * penawaran yang dulu tersebar di /premium, panel landing, widget agen,
 * dan strip ruang kerja.
 */
export function AkunPanel() {
  const [status, setStatus] = useState<StatusLapis | null>(null);
  const [kunci, setKunci] = useState<StatusKunci | null>(null);
  const [keluarProses, setKeluarProses] = useState(false);

  const segarkan = useCallback(async () => {
    try {
      const s = await fetch("/api/lapis/status", { cache: "no-store" }).then((r) =>
        r.ok ? r.json() : null,
      );
      setStatus(s as StatusLapis | null);
    } catch { /* abaikan */ }
    try {
      const k = await fetch("/api/kunci-pribadi", { cache: "no-store" }).then((r) =>
        r.ok ? r.json() : null,
      );
      setKunci(k as StatusKunci | null);
    } catch { /* abaikan */ }
  }, []);

  useEffect(() => {
    void segarkan();
  }, [segarkan]);

  async function keluar() {
    setKeluarProses(true);
    try {
      await fetch("/api/auth/keluar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "penuh" }),
      });
    } catch { /* tetap arahkan pulang */ }
    window.location.href = "/";
  }

  const pengguna = status?.pengguna ?? null;
  const premiumAktif = status?.tier === "premium";

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-3xl border border-ink-900/10 bg-white/70 p-6 shadow-sm sm:p-8">
        <span className="eyebrow">Akun Kitabah</span>
        <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-ink-900">Akun & Premium</h1>

        {status === null ? (
          <p className="mt-4 text-sm text-ink-500">Memuat status akun…</p>
        ) : pengguna ? (
          <div className="mt-4 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div>
                <p className="text-[15px] font-bold text-ink-900">{pengguna.nama}</p>
                <p className="text-[13px] text-ink-600">{pengguna.email}</p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                  premiumAktif
                    ? "bg-gold-500/15 text-gold-700"
                    : "bg-ink-900/5 text-ink-600"
                }`}
              >
                {premiumAktif
                  ? `Premium${status?.premiumSampai ? ` sampai ${new Date(status.premiumSampai).toLocaleDateString("id-ID")}` : ""}`
                  : kunci?.mahasiswa
                    ? "Mahasiswa"
                    : "Gratis"}
              </span>
            </div>

            <div className="rounded-2xl bg-parchment-100 p-4 text-sm leading-relaxed text-ink-700">
              <p className="font-bold text-ink-900">Kunci API pribadi (BYOK)</p>
              <ul className="mt-1.5 space-y-1">
                <li>
                  Gemini:{" "}
                  {kunci?.gemini?.ada
                    ? `terisi (berakhiran ${kunci.gemini.ekor ?? "····"})`
                    : "belum diisi"}
                </li>
                <li>
                  Groq:{" "}
                  {kunci?.groq?.ada ? `terisi (berakhiran ${kunci.groq.ekor ?? "····"})` : "belum diisi"}
                </li>
              </ul>
              <p className="mt-2">
                <Link href="/kunci" className="font-semibold text-gold-700 underline underline-offset-2">
                  Kelola kunci API di halaman Kunci
                </Link>
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={tautanWa("Assalamu'alaikum, saya pengguna Kitabah. Saya butuh bantuan terkait akun saya.")}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                Hubungi admin lewat WhatsApp
              </a>
              <button
                type="button"
                onClick={() => void keluar()}
                disabled={keluarProses}
                className="btn-quiet disabled:opacity-60"
              >
                {keluarProses ? "Keluar…" : "Keluar dari perangkat ini"}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            <p className="text-sm leading-relaxed text-ink-700">
              Anda belum masuk dengan Google di perangkat ini. Masuk agar status akun, kunci
              pribadi, dan Premium Anda terbaca.
            </p>
            <LoginGoogle />
          </div>
        )}
      </div>

      <PremiumPanel />
    </div>
  );
}
