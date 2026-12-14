"use client";

import { useMemo, useRef, useState } from "react";
import { exportChartAsImage, exportChartAsPdf } from "@/lib/tuvi/export/chartExport";
import XuyenDanhSheet from "./XuyenDanhSheet";
import { generateChart } from "@/lib/tuvi/engine/chartEngine";
import type { BirthInput } from "@/lib/tuvi/types/VietnameseChart";
import { CHUYEN_MAC_DINH, docLaSo, docTen, LUA, THE_DONG, type Diem } from "@/lib/xuyen-danh";
import "./xuyen-danh.css";

/**
 * Xuyên Danh Tử Vi (owner-approved 2026-10-31): the reading under the form. The birth data builds the chart, then every
 * name the Chủ Sự likes is read against it with the five checks of the owner's draft. Records only; the Xuyên giả decides, the Chủ Sự chooses.
 */
const DIEMS: Diem[] = ["Bối quang", "Nhiên đăng", "Đồ tỳ"];
const slug = (d: Diem) => (d === "Bối quang" ? "boi-quang" : d === "Nhiên đăng" ? "nhien-dang" : "do-ty");

export default function XuyenDanhKetQua({ input, ten }: { input: BirthInput; ten: string[] }) {
  const [chu, setChu] = useState<Diem | null>(null); // the Xuyên giả's choice of ruling fire, when Mệnh holds two
  const [chuyen, setChuyen] = useState<Diem | null>(null); // the fire to move towards, default from the table

  const ls = useMemo(() => {
    try {
      const ch = generateChart(input);
      return { ch, doc: docLaSo(ch) };
    } catch {
      return null;
    }
  }, [input]);
  const doc = ls?.doc;
  const luaChu = doc ? (chu && doc.luaMenh.includes(chu) ? chu : doc.luaMenh[0]) : null;
  const huong = luaChu ? (chuyen ?? CHUYEN_MAC_DINH[luaChu]) : null;
  const tens = ten.slice(0, 10);

  const sheet = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState<"image" | "pdf" | null>(null);
  const docs = doc && luaChu && huong ? tens.map((n) => docTen(n, doc, luaChu, huong)) : [];
  const fileName = `xuyen-danh-${(input.name || "ban-soi-ten").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").replace(/\W+/g, "-").toLowerCase()}`;
  async function xuat(what: "image" | "pdf") {
    if (!sheet.current || busy) return;
    setBusy(what);
    try {
      await document.fonts.ready;
      if (what === "pdf") await exportChartAsPdf(sheet.current, `${fileName}.pdf`);
      else await exportChartAsImage(sheet.current, `${fileName}.png`);
    } catch {
      window.alert("Không thể xuất bản soi tên lúc này. Vui lòng thử lại.");
    } finally {
      setBusy(null);
    }
  }
  const act = "ipToolAct flex h-10 items-center border border-walnut/30 bg-transparent px-3 text-[13px] uppercase tracking-[0.08em] text-walnut/70 hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory disabled:opacity-50";

  return (
    <div className="xd">
      {ls && luaChu && huong && (
        <>
          <div className="flex flex-wrap justify-end gap-2" role="group" aria-label="Giữ lại bản soi tên khổ A4">
            <button type="button" className={act} onClick={() => xuat("image")} disabled={busy !== null}>{busy === "image" ? "Đang xuất…" : "Xuất Ảnh"}</button>
            <button type="button" className={act} onClick={() => xuat("pdf")} disabled={busy !== null}>{busy === "pdf" ? "Đang xuất…" : "Xuất PDF"}</button>
            <button type="button" className={act} onClick={() => window.print()}>In Bản Soi Tên</button>
          </div>
          <div className="xds-host" aria-hidden="true">
            <div ref={sheet}>
              <XuyenDanhSheet ch={ls.ch} doc={ls.doc} luaChu={luaChu} huong={huong} tens={docs} forPdf />
            </div>
          </div>
        </>
      )}
      {!doc || !luaChu || !huong ? (
        <p className="xdNote">Chưa dựng được lá số. Kiểm tra lại ngày và giờ sinh.</p>
      ) : (
        <>
          <section className="xdChart" aria-labelledby="xd-ls">
            <h2 id="xd-ls" className="xdH">Lá số đang ở diệm nào</h2>
            <dl className="xdFacts">
              <div><dt>Âm lịch</dt><dd>{ls!.ch.lunarDate}, giờ {ls!.ch.hourBranch}</dd></div>
              <div><dt>Chủ Thất (Mệnh)</dt><dd>cung {doc.menh.cung.branch}{doc.voTuong ? ", Vô Tượng" : ""}</dd></div>
              <div><dt>Chất vách (cục)</dt><dd>{doc.cuc.ten}, {doc.cuc.hanh}: {doc.cuc.nghia}</dd></div>
              <div>
                <dt>{doc.voTuong ? "Tá Quang, mượn từ Đối Khám" : "Chính tinh trong Mệnh"}</dt>
                <dd>{doc.menh.sao.map((s) => `${s.xuyen} (${s.ten}, ${s.diem}${s.dong ? `, ${s.dong}` : ""})`).join("; ") || "không có"}</dd>
              </div>
              <div><dt>Hậu Thất (Thân)</dt><dd>cung {doc.than.cung.branch}: {doc.than.sao.map((s) => `${s.xuyen} (${s.diem})`).join(", ") || "không có"}{doc.than.muon ? ", mượn Đối Khám" : ""}</dd></div>
              {doc.congCu.length > 0 && <div><dt>Lửa công cụ trong Mệnh</dt><dd>{doc.congCu.join(", ")}: Xuyên giả xét thêm</dd></div>}
            </dl>
            {doc.menh.sao.filter((s) => s.dong).slice(0, 1).map((s) => <p key={s.ten} className="xdNote">{THE_DONG[s.dong!]}.</p>)}

            <div className="xdChoose">
              {doc.haiLua && (
                <fieldset className="xdRow">
                  <legend>Mệnh có hai ngọn lửa. Xuyên giả chốt ngọn lửa chủ:</legend>
                  {doc.luaMenh.map((d) => (
                    <label key={d} className="xdPick"><input type="radio" name="chu" checked={luaChu === d} onChange={() => setChu(d)} /> {d}</label>
                  ))}
                </fieldset>
              )}
              <fieldset className="xdRow">
                <legend>{doc.voTuong ? "Mệnh chưa có chủ tôn áp sẵn. Chủ Sự muốn ngọn lửa nào đứng ở cửa hang?" : `Ngọn lửa cần chuyển sang (mặc định ${CHUYEN_MAC_DINH[luaChu]}, Xuyên giả có thể đặt lại):`}</legend>
                {DIEMS.map((d) => (
                  <label key={d} className="xdPick" data-diem={slug(d)}><input type="radio" name="chuyen" checked={huong === d} onChange={() => setChuyen(d)} /> {d}</label>
                ))}
              </fieldset>
            </div>
          </section>

          <section aria-labelledby="xd-ten">
            <h2 id="xd-ten" className="xdH">Từng tên mang theo điều gì</h2>
            {tens.length === 0 && <p className="xdNote">Nhập ít nhất một họ tên đầy đủ (họ và tên) ở trên.</p>}
            <ol className="xdNames">
              {docs.map((r) => {
                return (
                  <li key={r.hoTen} className="xdName" data-diem={slug(r.ten.diem)}>
                    <h3 className="xdName-h">{r.hoTen}</h3>
                    <p className="xdName-sub">
                      Tên “{r.ten.chu}”: âm đầu {r.ten.amDau}, {r.ten.nguAm}, hành {r.ten.hanh} · {r.ten.loaiVan} “{r.ten.van}”, lửa {r.ten.diem} · thanh {r.ten.thanh}, {r.ten.the}
                    </p>
                    <dl className="xdChecks">
                      <div><dt>Ngọn lửa</dt><dd>{r.lua}</dd></div>
                      <div><dt>Tên và vách</dt><dd>Hành {r.ten.hanh} với {doc.cuc.ten} ({doc.cuc.hanh}). {r.vach}</dd></div>
                      <div><dt>Thế tên</dt><dd>{r.ten.the}: {r.the.join("; ") || "Mệnh không có chính tinh để so"}.</dd></div>
                      <div><dt>Dòng chảy</dt><dd>{r.dongTom}: {r.dong.map((d) => `${d.tu} ${d.ghi}`).join("; ")}. Nghẽn rất thường gặp, đây là chỗ chú ý, không phải lỗi.</dd></div>
                      {doc.than.sao[0] && doc.than.sao[0].diem !== r.ten.diem && (
                        <div><dt>Chủ Thất, Hậu Thất</dt><dd>Cái người ta gọi ({r.ten.diem}) và cái mình sống ({doc.than.sao[0].diem}) khác ngọn lửa. Chuyện bình thường của nhiều lá số.</dd></div>
                      )}
                    </dl>
                    <div className="xdBa">
                      <p><b>Điều sẵn có.</b> {r.ba.san}</p>
                      <p><b>Điều cần lưu ý.</b> {r.ba.luuY}</p>
                      <p><b>Hướng điều chỉnh.</b> {r.ten.diem === huong ? LUA[luaChu].huong : r.ba.huong}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
          <p className="xdDisclaimer">
            Đây là pháp xem do Ngọc Âm xây dựng, mang tính chiêm nghiệm, chưa được kiểm chứng khoa học. Bảng chỉ ghi nhận điều mỗi tên mang theo, không phán tên tốt hay xấu và không khuyên đổi tên đã đặt. Xuyên giả đọc bảng, Chủ Sự là người chọn tên.
          </p>
        </>
      )}
    </div>
  );
}
