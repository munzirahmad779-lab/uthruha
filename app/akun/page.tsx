import type { Metadata } from "next";
import { AkunPanel } from "@/components/akun-panel";

export const metadata: Metadata = {
  title: "Akun & Premium",
  description:
    "Satu halaman untuk status akun Kitabah, kunci API pribadi, Premium, dan keluar dari perangkat.",
};

export default function AkunPage() {
  return (
    <div className="dark-page -mb-24">
      <div className="wrap py-10 sm:py-14">
        <AkunPanel />
      </div>
    </div>
  );
}
