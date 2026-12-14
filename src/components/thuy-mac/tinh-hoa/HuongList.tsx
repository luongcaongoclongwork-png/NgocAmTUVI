"use client";

import { HUONG, laKey, laTen, type Huong, type La } from "@/lib/tinh-hoa";
import LaBai from "./LaBai";
import { QUAI, QUAI_TEN } from "./LaBan";

/**
 * The eight directions as a plain list of large buttons, beside the la bàn. Same state as the dial (one `la` record),
 * so placing a card here or on the dial is the same act; on phones it spares reading the small engraving.
 */
export default function HuongList({
  la,
  chon,
  onChon,
  doc = false,
  btnRef,
}: {
  la: Partial<Record<Huong, La>>;
  chon?: Huong | null;
  onChon: (h: Huong) => void;
  /** On the finished map: the buttons open a reading instead of the deck. */
  doc?: boolean;
  btnRef?: (h: Huong, el: HTMLButtonElement | null) => void;
}) {
  return (
    <ul className="thDirs" role="list">
      {HUONG.map((h) => {
        const l = la[h.id];
        const on = chon === h.id;
        return (
          <li key={h.id}>
            <button
              ref={btnRef ? (el) => btnRef(h.id, el) : undefined}
              type="button"
              className={`thDir ${l ? "is-dat" : ""} ${on ? "is-chon" : ""}`}
              onClick={() => onChon(h.id)}
              aria-pressed={doc ? on : undefined}
              aria-label={doc ? `Đọc hướng ${h.ten}: ${l ? laTen(l) : ""}` : `Hướng ${h.ten}: ${l ? `đã đặt ${laTen(l)}, chạm để sửa` : "chưa đặt lá, chạm để đặt"}`}
            >
              <span className="thDir-card" key={l ? laKey(l) : "up"}><LaBai la={l ?? null} size="sm" /></span>
              <span className="thDir-text">
                <span className="thDir-ten">{h.ten} <span className="thDir-quai" aria-hidden="true">{QUAI[h.id]} {QUAI_TEN[h.id]}</span></span>
                <span className="thDir-state">{l ? laTen(l) : "Chưa đặt"}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
