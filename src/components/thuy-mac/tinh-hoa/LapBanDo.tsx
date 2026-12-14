"use client";

import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import {
  CHAT, docBanDo, docGanDay, docNhap, HANG, HANG_TEN, HUONG, laKey, laTen, luuBanDo, luuGanDay, luuNhap, xoaGanDay,
  type BanDoLuu, type Chat, type Hang, type Huong, type La,
} from "@/lib/tinh-hoa";
import HuongList from "./HuongList";
import LaBai, { ChatIcon } from "./LaBai";
import { QUAI_TEN } from "./LaBan";
import { LaBanNoi } from "./LaBan3D";
import "./tinh-hoa.css";

/**
 * Lập Bản Đồ Tịnh Hoá (owner-approved 2026-10-27; navy redesign 2026-11): a short opening, then the home's details and
 * the eight directions beside the still la bàn (Đông up, Nam right, Tây down, Bắc left). A direction, on the dial or
 * in the list, opens the deck: 13 ranks, 4 suits; a card already placed elsewhere cannot be placed twice.
 * The form in progress survives a reload (this tab only); finished maps stay on this device (Bản đồ gần đây).
 */
const NGAY = Array.from({ length: 31 }, (_, i) => i + 1);
const THANG = Array.from({ length: 12 }, (_, i) => i + 1);
const pad = (n: number) => String(n).padStart(2, "0");
const TEN_MAX = 80;
const DIA_CHI_MAX = 160;
const NAM_NAY = new Date().getFullYear();

/** Arrow keys move through a radio group, as a native one would (WAI-ARIA radio group). */
function arrowRadio(e: ReactKeyboardEvent<HTMLDivElement>) {
  const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
  const d = keys[e.key];
  if (!d) return;
  const items = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]:not(:disabled)')];
  const i = items.indexOf(document.activeElement as HTMLButtonElement);
  const next = items[(i + d + items.length) % items.length];
  e.preventDefault();
  next?.focus();
  next?.click();
}

type Loi = { ten?: string; ngay?: string; la?: string; luu?: string };

export default function LapBanDo({ mapPath = "/phong-thuy/ban-do-tinh-hoa" }: { mapPath?: string }) {
  const router = useRouter();
  const [ten, setTen] = useState("");
  const [ngay, setNgay] = useState("");
  const [thang, setThang] = useState("");
  const [nam, setNam] = useState("");
  const [diaChi, setDiaChi] = useState("");
  const [la, setLa] = useState<Partial<Record<Huong, La>>>({});
  const [chon, setChon] = useState<Huong | null>(null);
  const [kim, setKim] = useState(0); // the lit sector's angle
  const [hang, setHang] = useState<Hang | null>(null);
  const [chat, setChat] = useState<Chat | null>(null);
  const [loi, setLoi] = useState<Loi>({});
  const [ganDay, setGanDay] = useState<BanDoLuu[]>([]);
  const [san, setSan] = useState(false); // the draft has been read: only then is it written back
  const [vuaDu, setVuaDu] = useState(false); // the eighth card was just placed: the one moment of the page
  const [hoanTac, setHoanTac] = useState<{ h: Huong; l: La } | null>(null); // a card just taken off, for 6 s
  const henDu = useRef<ReturnType<typeof setTimeout>>(undefined);
  const henHoanTac = useRef<ReturnType<typeof setTimeout>>(undefined);
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const tenRef = useRef<HTMLInputElement>(null);
  const ngayRef = useRef<HTMLSelectElement>(null);
  const dirRefs = useRef<Map<Huong, HTMLButtonElement>>(new Map());
  const listRefs = useRef<Map<Huong, HTMLButtonElement>>(new Map());
  const opener = useRef<HTMLElement | null>(null);

  // the draft of this tab, else the map just made ("Sửa bản đồ"); and the maps kept on this device
  useEffect(() => {
    const n = docNhap();
    const b = n ? null : docBanDo();
    const list = docGanDay();
    queueMicrotask(() => {
      setGanDay(list);
      if (n) {
        setTen(n.ten); setNgay(n.ngay); setThang(n.thang); setNam(n.nam); setDiaChi(n.diaChi); setLa(n.la);
      } else if (b) {
        setTen(b.ten);
        const [y, m, d] = b.ngaySinh ? b.ngaySinh.split("-") : ["", "", ""];
        setNam(y ?? "");
        setThang(m ? String(Number(m)) : "");
        setNgay(d ? String(Number(d)) : "");
        setDiaChi(b.diaChi);
        setLa(b.la);
      }
      setSan(true);
    });
  }, []);
  useEffect(() => {
    if (san) luuNhap({ ten, ngay, thang, nam, diaChi, la });
  }, [san, ten, ngay, thang, nam, diaChi, la]);

  // the deck: focus moves in and stays in (Tab cycles), Esc closes, the page behind neither scrolls nor takes clicks,
  // and focus goes back to the button that opened it
  useEffect(() => {
    if (!chon) return;
    close.current?.focus();
    const html = document.documentElement;
    const before = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); return setChon(null); }
      if (e.key !== "Tab" || !panel.current) return;
      const f = [...panel.current.querySelectorAll<HTMLElement>('button:not(:disabled), [tabindex="0"]')].filter((x) => x.offsetParent);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (!panel.current.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      html.style.overflow = before;
      opener.current?.focus();
    };
  }, [chon]);

  const daDat = new Map(Object.entries(la).map(([h, l]) => [laKey(l!), h as Huong]));
  const thieu = HUONG.filter((h) => !la[h.id]);
  const du = thieu.length === 0;
  const soLa = 8 - thieu.length;
  const tenGon = ten.trim().replace(/\s+/g, " ");

  const kiemNgay = (): { ngaySinh: string; loi?: string } => {
    if (!ngay && !thang && !nam) return { ngaySinh: "" };
    if (!ngay || !thang || !nam) return { ngaySinh: "", loi: "Chọn đủ ngày, tháng và năm, hoặc để trống cả ba." };
    const y = Number(nam);
    if (nam.length !== 4 || y < 1900 || y > NAM_NAY) return { ngaySinh: "", loi: `Năm sinh gồm bốn chữ số, từ 1900 đến ${NAM_NAY}.` };
    const ngaySinh = `${y}-${pad(Number(thang))}-${pad(Number(ngay))}`;
    if (new Date(`${ngaySinh}T00:00:00`).getDate() !== Number(ngay)) return { ngaySinh: "", loi: `Tháng ${thang} năm ${nam} không có ngày ${ngay}.` };
    return { ngaySinh };
  };

  const mo = (h: Huong, from?: HTMLElement | null) => {
    const g = HUONG.find((x) => x.id === h)!.goc;
    setKim((k) => k + ((((g - k) % 360) + 540) % 360) - 180); // the short way round
    opener.current = from ?? (document.activeElement as HTMLElement | null);
    setChon(h);
    setHang(la[h]?.hang ?? null);
    setChat(la[h]?.chat ?? null);
  };
  const dat = (tiep: boolean) => {
    if (!chon || !hang || !chat) return;
    const next = { ...la, [chon]: { hang, chat } };
    setLa(next);
    if (HUONG.every((h) => next[h.id]) && !HUONG.every((h) => la[h.id])) {
      setVuaDu(true);
      clearTimeout(henDu.current);
      henDu.current = setTimeout(() => setVuaDu(false), 1400);
    }
    setLoi((l) => ({ ...l, la: undefined }));
    const i = HUONG.findIndex((h) => h.id === chon);
    const sau = tiep ? [...HUONG.slice(i + 1), ...HUONG.slice(0, i)].find((h) => !next[h.id]) : undefined;
    if (!sau) return setChon(null);
    const g = sau.goc;
    setKim((k) => k + ((((g - k) % 360) + 540) % 360) - 180);
    opener.current = listRefs.current.get(sau.id) ?? opener.current;
    setChon(sau.id);
    setHang(null);
    setChat(null);
  };
  const bo = () => {
    if (!chon) return;
    const cu = la[chon];
    if (cu) {
      setHoanTac({ h: chon, l: cu });
      clearTimeout(henHoanTac.current);
      henHoanTac.current = setTimeout(() => setHoanTac(null), 6000);
    }
    setLa((cur) => {
      const next = { ...cur };
      delete next[chon];
      return next;
    });
    setChon(null);
  };
  // undo only while the direction is still empty and the card has not been placed elsewhere since
  const traLai = () => {
    if (!hoanTac) return;
    const { h, l } = hoanTac;
    setHoanTac(null);
    setLa((cur) => (cur[h] || Object.values(cur).some((x) => x && laKey(x) === laKey(l)) ? cur : { ...cur, [h]: l }));
  };
  useEffect(() => () => { clearTimeout(henDu.current); clearTimeout(henHoanTac.current); }, []);
  const xem = () => {
    const n = kiemNgay();
    const e: Loi = {};
    if (!tenGon) e.ten = "Điền họ và tên của gia chủ.";
    if (n.loi) e.ngay = n.loi;
    if (!du) e.la = `Còn ${thieu.length} hướng chưa có lá: ${thieu.map((h) => h.ten).join(", ")}.`;
    setLoi(e);
    if (e.ten) return tenRef.current?.focus();
    if (e.ngay) return ngayRef.current?.focus();
    if (e.la) return listRefs.current.get(thieu[0].id)?.focus();
    const b = { ten: tenGon, ngaySinh: n.ngaySinh, diaChi: diaChi.trim().replace(/\s+/g, " "), la: la as Record<Huong, La> };
    if (!luuBanDo(b)) return setLoi({ luu: "Trình duyệt đang chặn lưu dữ liệu (có thể do chế độ ẩn danh hoặc bộ nhớ đầy), nên chưa mở được bản đồ. Bật lưu dữ liệu cho trang này rồi thử lại." });
    setGanDay(luuGanDay(b).list);
    router.push(mapPath);
  };
  const moLai = (x: BanDoLuu) => {
    if (!luuBanDo(x.banDo)) return setLoi({ luu: "Trình duyệt đang chặn lưu dữ liệu, nên chưa mở được bản đồ này. Bật lưu dữ liệu cho trang này rồi thử lại." });
    router.push(mapPath);
  };

  const pending = chon && hang && chat ? { hang, chat } : null;
  const trungO = pending ? daDat.get(laKey(pending)) : undefined;
  const trung = trungO && trungO !== chon ? HUONG.find((h) => h.id === trungO)!.ten : null;
  const huongChon = HUONG.find((h) => h.id === chon);
  const conLai = chon ? thieu.filter((h) => h.id !== chon).length : 0;

  return (
    <div className={`th thLap ${vuaDu ? "is-du" : ""}`}>
      <div className="thLap-main" inert={!!chon}>
        <header className="thIntro">
          <p className="thKicker">Phong Thuỷ Là Tịnh</p>
          <h1 className="thTitle">Lập Bản Đồ Tịnh Hoá</h1>
          <p className="thIntro-lede">Tám hướng của một ngôi nhà, mỗi hướng một lá bài. Bản đồ cho thấy từng chỗ trong nhà đang cần gì để được tịnh.</p>
          <ol className="thSteps">
            <li>Nhập thông tin gia chủ.</li>
            <li>Đặt lá bài đã rút vào từng hướng, mỗi lá một hướng.</li>
            <li>Xem và lưu Bản Đồ Tịnh Hoá.</li>
          </ol>
        </header>

        <div className="thLap-grid">
          <section className="thInfo" aria-labelledby="th-info-h">
            <h2 id="th-info-h" className="thH">Gia chủ và ngôi nhà</h2>
            <p className="thNote">Thông tin này chỉ dùng để ghi lên bản đồ. Bản đồ được lưu trên trình duyệt của máy này, không gửi đi đâu.</p>
            <div className="thFields">
              <div className="thField thField--wide">
                <label htmlFor="th-ten">Họ và tên <span className="thReq">(bắt buộc)</span></label>
                <input id="th-ten" ref={tenRef} value={ten} maxLength={TEN_MAX} autoComplete="off" aria-required="true"
                  aria-invalid={!!loi.ten} aria-describedby={loi.ten ? "th-ten-loi" : undefined}
                  onChange={(e) => { setTen(e.target.value); setLoi((l) => ({ ...l, ten: undefined })); }} />
                {loi.ten && <p id="th-ten-loi" className="thErr">{loi.ten}</p>}
              </div>
              <fieldset className="thField thDate" aria-describedby={loi.ngay ? "th-ngay-loi" : "th-ngay-goi-y"}>
                <legend>Ngày sinh dương lịch <span className="thOpt">(không bắt buộc)</span></legend>
                <div className="thDate-row">
                  <label>
                    <span className="sr-only">Ngày</span>
                    <select ref={ngayRef} value={ngay} aria-invalid={!!loi.ngay} onChange={(e) => { setNgay(e.target.value); setLoi((l) => ({ ...l, ngay: undefined })); }}>
                      <option value="">Ngày</option>
                      {NGAY.map((d) => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </label>
                  <label>
                    <span className="sr-only">Tháng</span>
                    <select value={thang} aria-invalid={!!loi.ngay} onChange={(e) => { setThang(e.target.value); setLoi((l) => ({ ...l, ngay: undefined })); }}>
                      <option value="">Tháng</option>
                      {THANG.map((m) => <option key={m} value={m}>Tháng {m}</option>)}
                    </select>
                  </label>
                  <label>
                    <span className="sr-only">Năm</span>
                    <input inputMode="numeric" maxLength={4} placeholder="Năm" value={nam} aria-invalid={!!loi.ngay}
                      onChange={(e) => { setNam(e.target.value.replace(/\D/g, "")); setLoi((l) => ({ ...l, ngay: undefined })); }} />
                  </label>
                </div>
                {loi.ngay ? <p id="th-ngay-loi" className="thErr">{loi.ngay}</p> : <p id="th-ngay-goi-y" className="thHint">Điền đủ cả ba, hoặc để trống cả ba.</p>}
              </fieldset>
              <div className="thField thField--wide">
                <label htmlFor="th-dia-chi">Địa chỉ ngôi nhà <span className="thOpt">(không bắt buộc)</span></label>
                <input id="th-dia-chi" value={diaChi} maxLength={DIA_CHI_MAX} autoComplete="off" onChange={(e) => setDiaChi(e.target.value)} />
              </div>
            </div>
          </section>

          <section className="thPlace" aria-labelledby="th-dirs-h">
            <div className="thPlace-head">
              <h2 id="th-dirs-h" className="thH">Tám hướng</h2>
              <p className="thCount" aria-live="polite">Đã đặt <b>{soLa}/8</b> hướng</p>
            </div>
            <div className="thProgress" aria-hidden="true"><span style={{ transform: `scaleX(${soLa / 8})` }} /></div>
            <p className="thNote">Chọn một hướng ở danh sách hoặc trên la bàn, rồi chọn lá bài đã rút cho hướng đó.</p>
            <HuongList la={la} chon={chon} onChon={(h) => mo(h, listRefs.current.get(h))}
              btnRef={(h, el) => { if (el) listRefs.current.set(h, el); else listRefs.current.delete(h); }} />
            <p className="thUndo" aria-live="polite">
              {hoanTac && <>Đã bỏ {laTen(hoanTac.l)} khỏi hướng {HUONG.find((x) => x.id === hoanTac.h)!.ten}. <button type="button" className="thBtn thBtn--quiet" onClick={traLai}>Hoàn tác</button></>}
            </p>
            {loi.la && <p className="thErr" role="alert">{loi.la}</p>}
          </section>

          <div className="thLap-dial">
            <LaBanNoi
              la={la}
              chon={chon}
              kim={kim}
              ten={tenGon}
              onCham={(h) => mo(h, dirRefs.current.get(h))}
              cungRef={(h, el) => { if (el) dirRefs.current.set(h, el); else dirRefs.current.delete(h); }}
              label={(h, l) => `Hướng ${h.ten} (${QUAI_TEN[h.id]}): ${l ? laTen(l) : "chưa có lá"}`}
            />
          </div>

          <div className="thSubmit">
            {loi.luu && <p className="thErr" role="alert">{loi.luu}</p>}
            <button type="button" className="thBtn thBtn--primary" onClick={xem}>Xem Bản Đồ Tịnh Hoá</button>
            <p className="thHint">
              {!tenGon && !du ? `Cần họ tên gia chủ và ${thieu.length} hướng còn thiếu lá.` : !tenGon ? "Cần họ tên gia chủ." : !du ? `Còn ${thieu.length} hướng chưa có lá.` : "Đã đủ thông tin."}
            </p>
          </div>
        </div>

        {ganDay.length > 0 && (
          <section className="thRecent" aria-labelledby="th-recent-h">
            <h2 id="th-recent-h" className="thH thH--small">Bản đồ gần đây</h2>
            <p className="thNote">Lưu trên trình duyệt của máy này, không gửi đi đâu, tối đa mười hai bản đồ. Xoá dữ liệu trang web của trình duyệt sẽ xoá danh sách này.</p>
            <ul className="thRecent-list">
              {ganDay.map((x) => (
                <li key={x.id} className="thRecent-item">
                  <div className="thRecent-cards" aria-hidden="true">
                    {HUONG.slice(0, 3).map((h) => <LaBai key={h.id} la={x.banDo.la[h.id]} size="sm" />)}
                  </div>
                  <div className="thRecent-text">
                    <p className="thRecent-name">{x.banDo.ten}</p>
                    <p className="thRecent-meta">{x.banDo.diaChi && <span>{x.banDo.diaChi}</span>}<span>Lập ngày {new Date(x.lapLuc).toLocaleDateString("vi-VN")}</span></p>
                  </div>
                  <div className="thRecent-act">
                    <button type="button" className="thBtn thBtn--line" onClick={() => moLai(x)}>Mở bản đồ</button>
                    <button type="button" className="thBtn thBtn--quiet" onClick={() => setGanDay(xoaGanDay(x.id))} aria-label={`Xoá bản đồ của ${x.banDo.ten}`}>Xoá</button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {chon && huongChon && (
        <div className="thSheet" role="dialog" aria-modal="true" aria-labelledby="th-sheet-h">
          <button type="button" className="thSheet-backdrop" aria-label="Đóng" tabIndex={-1} onClick={() => setChon(null)} />
          <div ref={panel} className="thSheet-panel">
            <div className="thSheet-head">
              <h3 id="th-sheet-h">Hướng {huongChon.ten} <span className="thSheet-quai">{QUAI_TEN[huongChon.id]}</span></h3>
              <button ref={close} type="button" className="thSheet-close" onClick={() => setChon(null)}>Đóng</button>
            </div>
            <div className="thSheet-body">
              <div className="thPick">
                <LaBai la={pending} size="lg" label={pending ? laTen(pending) : "Chưa chọn lá"} />
                <div className="thPick-sets">
                  <p className="thPick-h" id="th-rank-h">Lá</p>
                  <div className="thRanks" role="radiogroup" aria-labelledby="th-rank-h" onKeyDown={arrowRadio}>
                    {HANG.map((r, i) => (
                      <button key={r} type="button" role="radio" aria-checked={hang === r} tabIndex={hang === r || (!hang && i === 0) ? 0 : -1}
                        className={`thRank ${hang === r ? "is-on" : ""}`} onClick={() => setHang(r)} aria-label={HANG_TEN[r]}>
                        {r === "A" ? "Át" : r}
                      </button>
                    ))}
                  </div>
                  <p className="thPick-h" id="th-suit-h">Chất</p>
                  <div className="thSuits" role="radiogroup" aria-labelledby="th-suit-h" onKeyDown={arrowRadio}>
                    {CHAT.map((c, i) => (
                      <button key={c.id} type="button" role="radio" aria-checked={chat === c.id} tabIndex={chat === c.id || (!chat && i === 0) ? 0 : -1}
                        className={`thSuit ${c.son ? "is-son" : ""} ${chat === c.id ? "is-on" : ""}`} onClick={() => setChat(c.id)}>
                        <ChatIcon chat={c.id} /> {c.ten}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <p className="thSheet-status" aria-live="polite">
                {trung ? <span className="thErr">Lá {laTen(pending!)} đang nằm ở hướng {trung}. Mỗi lá chỉ thuộc một hướng: bỏ lá ở hướng {trung} trước, hoặc chọn lá khác.</span>
                  : !hang && !chat ? "Chọn lá và chất của lá đã rút." : !hang ? "Chọn lá." : !chat ? "Chọn chất." : `Sẵn sàng đặt ${laTen(pending!)} vào hướng ${huongChon.ten}.`}
              </p>
              <div className="thSheet-act">
                <button type="button" className="thBtn thBtn--primary" onClick={() => dat(false)} disabled={!pending || !!trung}>Đặt lá</button>
                {conLai > 0 && <button type="button" className="thBtn thBtn--line" onClick={() => dat(true)} disabled={!pending || !!trung}>Đặt và chọn hướng tiếp theo</button>}
                {la[chon] && <button type="button" className="thBtn thBtn--quiet" onClick={bo}>Bỏ lá khỏi hướng này</button>}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
