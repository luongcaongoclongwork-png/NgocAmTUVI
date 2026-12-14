import type { Metadata } from "next";
import { InkClose, InkPage } from "@/components/thuy-mac/kit";
import LapBanDo from "@/components/thuy-mac/tinh-hoa/LapBanDo";

/* Lập Bản Đồ Tịnh Hoá: Thầy Tịnh draws a card for each of the eight directions of a home (owner-approved 2026-10-27). */
export const metadata: Metadata = {
  title: "Lập Bản Đồ Tịnh Hoá Phong Thuỷ — Ngọc Âm",
  description: "Bản Đồ Tịnh Hoá của Phong Thuỷ Là Tịnh: tám hướng của một ngôi nhà, mỗi hướng một lá bài, cho thấy từng chỗ trong nhà đang cần gì để được tịnh.",
  alternates: { canonical: "/phong-thuy/lap-ban-do-tinh-hoa" },
};

export default function LapBanDoPage() {
  return (
    <InkPage>
      {/* navy for this tool only (owner, 2026-11): the scope lives in tinh-hoa.css, the rest of the site keeps its paper */}
      <div className="thScope" id="lap-ban-do">
        <LapBanDo mapPath="/phong-thuy/ban-do-tinh-hoa" />
      </div>
      <InkClose />
    </InkPage>
  );
}
