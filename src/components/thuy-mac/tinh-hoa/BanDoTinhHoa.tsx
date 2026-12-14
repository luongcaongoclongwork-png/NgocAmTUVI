"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { docBanDo, GHI_CHU_CHAT, HUONG, laKey, laTen, NGHIA, type BanDo, type Huong } from "@/lib/tinh-hoa";
import { printSheet, saveBlob, sheetToPdf } from "../kinh-dich/queSheet";
import HuongList from "./HuongList";
import LaBai from "./LaBai";
import { QUAI, QUAI_TEN } from "./LaBan";
import { LaBanNoi } from "./LaBan3D";
import { drawBanDo } from "./banDoSheet";
import "./tinh-hoa.css";

/**
 * Bản Đồ Tịnh Hoá (owner-approved 2026-10-27; navy redesign 2026-11): the still la bàn with the household's name on
 * its rim, the eight directions as a list beside it, and the readings below on ivory. A direction, on the dial or in the
 * list, marks it on both and brings its reading into view. Kept as an A4 sheet: image, PDF, print. Thầy Tịnh's seal is
 * still being made, so nothing stands in for it.
 */
type Xuat = "png" | "pdf" | "print";
const XONG: Record<Xuat, string> = { png: "Đã lưu ảnh bản đồ vào thư mục tải về.", pdf: "Đã lưu tệp PDF vào thư mục tải về.", print: "Đã mở hộp thoại in." };

const toPng = (cv: HTMLCanvasElement) =>
  new Promise<Blob>((ok, fail) => cv.toBlob((x) => (x ? ok(x) : fail(new Error("toBlob"))), "image/png"));

export default function BanDoTinhHoa({ formPath = "/phong-thuy/lap-ban-do-tinh-hoa" }: { formPath?: string }) {
  const router = useRouter();
  const [b, setB] = useState<BanDo | null>(null);
  const [busy, setBusy] = useState<Xuat | null>(null);
  const [tb, setTb] = useState<{ ok: boolean; text: string; what: Xuat } | null>(null);
  const [doc, setDoc] = useState<Huong | null>(null);
  const [mo, setMo] = useState<Set<Huong>>(() => new Set<Huong>(["dong"])); // the open readings on phones
  const [kim, setKim] = useState(0);
  const [at] = useState(() => new Date());
  const readRefs = useRef<Map<Huong, HTMLLIElement>>(new Map());

  useEffect(() => {
    const saved = docBanDo();
    if (!saved) {
      router.replace(formPath);
      return;
    }
    queueMicrotask(() => setB(saved));
  }, [router, formPath]);

  if (!b) return <p className="thWait">Đang mở bản đồ…</p>;

  const ngay = b.ngaySinh ? b.ngaySinh.split("-").reverse().join("/") : "";
  const xuat = async (what: Xuat) => {
    setBusy(what);
    setTb(null);
    try {
      const cv = await drawBanDo(b, at);
      const name = `ban-do-tinh-hoa-${(b.ten || "gia-chu").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").replace(/\W+/g, "-").toLowerCase()}`;
      if (what === "print") printSheet(cv);
      else if (what === "pdf") saveBlob(await sheetToPdf(cv), `${name}.pdf`);
      else saveBlob(await toPng(cv), `${name}.png`);
      setTb({ ok: true, text: XONG[what], what });
    } catch {
      setTb({ ok: false, text: "Chưa tạo được bản đồ khổ A4. Bấm Thử lại; nếu vẫn chưa được, tải lại trang rồi thử lần nữa.", what });
    } finally {
      setBusy(null);
    }
  };
  /** From the dial or the desktop list: mark it everywhere, open its reading and bring it into view. */
  const cham = (h: Huong) => {
    setDoc(h);
    setMo((cur) => new Set(cur).add(h));
    const g = HUONG.find((x) => x.id === h)!.goc;
    setKim((k) => k + ((((g - k) % 360) + 540) % 360) - 180); // the short way round
    const el = readRefs.current.get(h);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "nearest" });
    el?.focus({ preventScroll: true });
  };

  return (
    <div className="th thMap">
      <header className="thIntro thIntro--map">
        <Link href={formPath} className="thBack">Sửa bản đồ</Link>
        <p className="thKicker">Bản Đồ Tịnh Hoá</p>
        <h1 className="thTitle thMap-name">{b.ten}</h1>
        {(ngay || b.diaChi) && (
          <p className="thMap-meta">
            {ngay && <span>Sinh ngày {ngay}</span>}
            {b.diaChi && <span>{b.diaChi}</span>}
          </p>
        )}
      </header>

      <div className="thMap-grid">
        <div className="thLap-dial">
          <LaBanNoi
            la={b.la}
            chon={doc}
            kim={kim}
            ten={b.ten}
            onCham={cham}
            label={(h, l) => `${h.ten} (${QUAI_TEN[h.id]}): ${l ? `${laTen(l)}, ${NGHIA[l.hang].chu}` : ""}. Đọc lời của hướng này`}
          />
        </div>
        <div className="thMap-side">
          <h2 className="thH">Đọc từng hướng</h2>
          <p className="thNote">Chọn một hướng trên la bàn hoặc trong danh sách để đọc lời của hướng đó.</p>
          <HuongList la={b.la} chon={doc} onChon={cham} doc />
        </div>
      </div>

      <section className="thExport" aria-labelledby="th-export-h">
        <div>
          <h2 id="th-export-h" className="thH thH--small">Giữ lại bản đồ</h2>
          <p className="thNote">Khổ A4, nền sáng để in, gồm la bàn và tám lời đọc.</p>
        </div>
        <div className="thExport-act">
          <button type="button" className="thBtn thBtn--line" onClick={() => xuat("png")} disabled={!!busy} aria-busy={busy === "png"}>{busy === "png" ? "Đang tạo ảnh…" : "Lưu ảnh"}</button>
          <button type="button" className="thBtn thBtn--line" onClick={() => xuat("pdf")} disabled={!!busy} aria-busy={busy === "pdf"}>{busy === "pdf" ? "Đang tạo PDF…" : "Xuất PDF"}</button>
          <button type="button" className="thBtn thBtn--line" onClick={() => xuat("print")} disabled={!!busy} aria-busy={busy === "print"}>{busy === "print" ? "Đang chuẩn bị…" : "In bản đồ"}</button>
        </div>
        <p className={`thExport-msg ${tb && !tb.ok ? "is-loi" : ""}`} role="status">
          {tb?.text}
          {tb && !tb.ok && <> <button type="button" className="thBtn thBtn--quiet" onClick={() => xuat(tb.what)}>Thử lại</button></>}
        </p>
      </section>

      <section className="thReadWrap" aria-labelledby="th-read-h">
        <h2 id="th-read-h" className="thH">Tám hướng, từng hướng</h2>
        <ol className="thRead">
          {HUONG.map((h) => {
            const l = b.la[h.id];
            const n = NGHIA[l.hang];
            const note = GHI_CHU_CHAT[laKey(l)];
            const open = mo.has(h.id);
            return (
              <li key={h.id} ref={(el) => { if (el) readRefs.current.set(h.id, el); else readRefs.current.delete(h.id); }} tabIndex={-1}
                className={`thRead-item ${doc === h.id ? "is-doc" : ""} ${open ? "is-open" : ""}`} aria-current={doc === h.id ? "true" : undefined}>
                <LaBai la={l} size="md" />
                <div className="thRead-body">
                  <h3 className="thRead-h">
                    {/* on phones the heading opens the reading where it is, without moving the page */}
                    <button type="button" className="thRead-toggle" aria-expanded={open} aria-controls={`th-doc-${h.id}`}
                      onClick={() => { setDoc(h.id); setMo((cur) => { const n = new Set(cur); if (n.has(h.id)) n.delete(h.id); else n.add(h.id); return n; }); }}>
                      {h.ten} <span className="lb-quai">{QUAI[h.id]} {QUAI_TEN[h.id]}</span>
                    </button>
                    {doc === h.id && <span className="thRead-dang">Đang đọc</span>}
                  </h3>
                  <p className="thRead-la">{laTen(l)} · {n.chu}</p>
                  <div id={`th-doc-${h.id}`} className="thRead-more">
                    <p>{n.tinhChat}</p>
                    <p><span className="thTag">Nên</span> {n.nen}</p>
                    {n.tranh && <p><span className="thTag thTag--tranh">Tránh</span> {n.tranh}</p>}
                    {note && <p><span className="thTag thTag--son">Riêng {laTen(l)}</span> {note}</p>}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        <p className="thSign">Thầy Tịnh · Phong Thuỷ Là Tịnh · lập ngày {at.toLocaleDateString("vi-VN")}</p>
      </section>

      <section className="thCta" aria-labelledby="th-cta-h">
        <h2 id="th-cta-h" className="thH thH--small">Cần Thầy Tịnh xem cùng?</h2>
        <p className="thNote">Mang bản đồ này đến buổi tư vấn Phong Thuỷ để cùng xem từng hướng trong ngôi nhà.</p>
        <Link href="/lien-he?topic=phong-thuy" className="thBtn thBtn--primary">Đặt lịch tư vấn Phong Thuỷ</Link>
      </section>
    </div>
  );
}
