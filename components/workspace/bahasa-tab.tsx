"use client";

import { useEffect, useState } from "react";
import type { Project } from "@/lib/engine/project";
import { Tabs } from "@/components/ui";
import { IstilahTab } from "@/components/workspace/istilah-tab";
import { AlatFrasa } from "@/components/workspace/alat-frasa";
import { LugawiPanel } from "@/components/workspace/lugawi-panel";
import { AlatTransliterasi } from "@/components/workspace/alat-transliterasi";
import { AlatSitasi } from "@/components/workspace/alat-sitasi";

/**
 * Tab Bahasa (rombakan 18 Nov 2026): rumah tunggal urusan bahasa.
 * Menggabungkan tab Istilah lama dengan alat bahasa yang dulu berdiri
 * sendiri di halaman /alat (bank frasa, kamus lugawi, transliterasi,
 * penyusun sitasi) — satu fungsi, satu rumah.
 */
const SUB = [
  { id: "istilah", label: "Istilah", ar: "المصطلحات" },
  { id: "frasa", label: "Frasa", ar: "العبارات" },
  { id: "lugawi", label: "Lugawi", ar: "اللغوي" },
  { id: "transliterasi", label: "Transliterasi", ar: "النقل الحرفي" },
  { id: "sitasi", label: "Sitasi", ar: "الاستشهاد" },
];

export function BahasaTab({ p, ubah }: { p: Project; ubah: (patch: Partial<Project>) => void }) {
  const [sub, setSub] = useState("istilah");
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const perbarui = () => setOnline(navigator.onLine);
    perbarui();
    window.addEventListener("online", perbarui);
    window.addEventListener("offline", perbarui);
    return () => {
      window.removeEventListener("online", perbarui);
      window.removeEventListener("offline", perbarui);
    };
  }, []);

  return (
    <div className="space-y-4">
      <Tabs items={SUB} aktif={sub} onChange={setSub} />
      {sub === "istilah" && <IstilahTab p={p} ubah={ubah} />}
      {sub === "frasa" && <AlatFrasa />}
      {sub === "lugawi" && (
        <LugawiPanel online={online} bidangId={p.bidangId} judulProyek={p.judulAr} />
      )}
      {sub === "transliterasi" && <AlatTransliterasi />}
      {sub === "sitasi" && <AlatSitasi />}
    </div>
  );
}
