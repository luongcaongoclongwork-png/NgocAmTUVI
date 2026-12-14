import type { Metadata } from "next";
import { InkClose, InkHero, InkPage } from "@/components/thuy-mac/kit";
import XuyenDanhClient from "@/components/thuy-mac/xuyen-danh/XuyenDanhClient";
import "@/components/tuvi/lap-la-so-compact.css";

/* Xuyên Danh Tử Vi: choosing a name against the chart, from the owner's draft (2026-10-31). Same look as /lap-la-so. */
export const metadata: Metadata = {
  title: "Xuyên Danh · Soi Tên Theo Lá Số Tử Vi — Ngọc Âm",
  description:
    "Soi từng tên bạn thích vào lá số Tử Vi theo Tam Diệm: ngọn lửa của tên, chất vách của cục, thế dòng của chính tinh và dòng chảy giữa họ, đệm, tên. Chỉ ghi nhận điều tên mang theo, không phán tên tốt xấu.",
  alternates: { canonical: "/xuyen-danh" },
};

export default function XuyenDanhPage() {
  return (
    <InkPage>
      <div className="lap-la-so-outer lls relative w-full">
        <InkHero
          compact
          scrolls={["Xuyên", "Danh"]}
          lede={
            <>
              <p>Tử Vi Xuyên Tam Diệm</p>
              <small>Lá số là hang gốc, cái tên là ngọn đèn người ngoài gọi mỗi ngày. Nhập ngày giờ sinh và những tên bạn thích để thấy mỗi tên mang theo ngọn lửa nào.</small>
            </>
          }
        />
        <div className="ipTool">
          <XuyenDanhClient />
          <p className="ipToolNote">
            Tên là của bạn, chọn theo nghĩa và điều bạn thích. Công cụ chỉ ghi nhận điều mỗi tên mang theo khi soi vào lá số, không phán tên tốt hay xấu và không khuyên đổi tên đã đặt. Giờ sinh quyết định vị trí các cung, nên kết quả chỉ đúng khi giờ sinh đúng.
          </p>
        </div>
      </div>
      <InkClose
        title="Tên là ngọn đèn, Xuyên vấn là cùng chọn chỗ treo."
        text="Muốn Xuyên giả cùng đọc lá số và những cái tên, hãy đặt một phiên Xuyên vấn."
        href="/lien-he?topic=tu-vi"
        label="Đặt Phiên Xuyên Vấn"
      />
    </InkPage>
  );
}
