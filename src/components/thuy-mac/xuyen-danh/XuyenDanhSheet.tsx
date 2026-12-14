import PrintHeader from "@/components/tuvi/print/PrintHeader";
import PrintFooter from "@/components/tuvi/print/PrintFooter";
import type { VietnameseChartDTO } from "@/lib/tuvi/types/VietnameseChart";
import { LUA, type Diem, type docLaSo, type docTen } from "@/lib/xuyen-danh";
import "@/components/tuvi/print/print.css";
import "./xuyen-danh-sheet.css";

/**
 * Xuyên Danh on the A4 sheet of the lá số (owner 2026-10-31): the same page shell, stacked logo, paper, ink and
 * Xuyên giả card as the Xuyên Tam Diệm print, with the chart's fire and each name's reading in place of the 12 cung.
 * Used three ways: captured for "Xuất Ảnh" and "Xuất PDF", and printed as is for "In Bản Soi Tên".
 */
export default function XuyenDanhSheet({
  ch,
  doc,
  luaChu,
  huong,
  tens,
  forPdf = false,
}: {
  ch: VietnameseChartDTO;
  doc: ReturnType<typeof docLaSo>;
  luaChu: Diem;
  huong: Diem;
  tens: ReturnType<typeof docTen>[];
  forPdf?: boolean;
}) {
  const sao = doc.menh.sao.map((s) => `${s.xuyen} (${s.ten})`).join(", ") || "không có";
  return (
    <div id="tuvi-print-root">
      <div className={`tuvi-print-page${forPdf ? " tuvi-print-page--pdf" : ""}`}>
        <div className="tuvi-print-inner">
          <PrintHeader variant="xtd" />
          <div className="xds">
            <h1 className="xds-title">Xuyên Danh</h1>
            <p className="xds-sub">Soi tên vào lá số Tử Vi{ch.name ? ` · ${ch.name}` : ""}</p>

            <dl className="xds-chart">
              <div><dt>Sinh</dt><dd>{ch.solarDate.split("-").reverse().join("/")} dương lịch · {ch.lunarDate} · giờ {ch.hourBranch} · {ch.gender}</dd></div>
              <div><dt>Chủ Thất</dt><dd>Mệnh cung {doc.menh.cung.branch}{doc.voTuong ? ", Vô Tượng, mượn Đối Khám" : ""}: {sao}</dd></div>
              <div><dt>Chất vách</dt><dd>{doc.cuc.ten} ({doc.cuc.hanh})</dd></div>
              <div><dt>Hậu Thất</dt><dd>Thân cung {doc.than.cung.branch}: {doc.than.sao.map((s) => s.xuyen).join(", ") || "không có"}</dd></div>
              <div><dt>Ngọn lửa</dt><dd>Mệnh ở <b>{luaChu}</b>, hướng chuyển sang <b>{huong}</b></dd></div>
            </dl>

            <ol className={`xds-names${tens.length > 4 ? " xds-names--dense" : ""}`}>
              {tens.map((r) => (
                <li key={r.hoTen} className="xds-name" data-diem={r.ten.diem}>
                  <p className="xds-name-h">{r.hoTen}</p>
                  <p className="xds-name-sub">
                    {r.ten.hanh} · {r.ten.diem} · {r.ten.the} · {r.dongTom.toLowerCase()}
                  </p>
                  <p>{r.lua}</p>
                  <p>{r.vach}</p>
                  <p><b>Sẵn có:</b> {r.ba.san} <b>Lưu ý:</b> {r.ba.luuY} <b>Điều chỉnh:</b> {r.ten.diem === huong ? LUA[luaChu].huong : r.ba.huong}</p>
                </li>
              ))}
            </ol>

            <p className="xds-note">
              Pháp xem do Ngọc Âm xây dựng, mang tính chiêm nghiệm. Bản này ghi nhận điều mỗi tên mang theo, không phán tên tốt hay xấu và không khuyên đổi tên đã đặt. Chủ Sự là người chọn tên.
            </p>
          </div>
          <div className="print-bottom-strip">
            <PrintFooter variant="xtd" />
          </div>
        </div>
      </div>
    </div>
  );
}
