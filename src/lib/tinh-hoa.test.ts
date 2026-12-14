import { beforeEach, describe, expect, it } from "vitest";
import { docNhap, luuBanDo, luuNhap, type BanDo } from "./tinh-hoa";

/** A tiny Storage, so the draft and map helpers run the same as in a browser tab. */
function fakeStorage(fail = false): Storage {
  const m = new Map<string, string>();
  return {
    get length() { return m.size; },
    clear: () => m.clear(),
    getItem: (k) => m.get(k) ?? null,
    key: (i) => [...m.keys()][i] ?? null,
    removeItem: (k) => void m.delete(k),
    setItem: (k, v) => { if (fail) throw new Error("QuotaExceededError"); m.set(k, String(v)); },
  };
}

describe("Bản Đồ Tịnh Hoá storage", () => {
  beforeEach(() => {
    globalThis.sessionStorage = fakeStorage();
  });

  it("keeps a draft and drops malformed or repeated cards", () => {
    luuNhap({ ten: "An", ngay: "1", thang: "2", nam: "1990", diaChi: "", la: { dong: { hang: "8", chat: "ro" }, nam: { hang: "8", chat: "ro" } } });
    const raw = JSON.parse(sessionStorage.getItem("ngocam-ban-do-tinh-hoa-nhap")!);
    raw.la.tay = { hang: "Z", chat: "ro" };
    sessionStorage.setItem("ngocam-ban-do-tinh-hoa-nhap", JSON.stringify(raw));
    const n = docNhap()!;
    expect(n.ten).toBe("An");
    expect(Object.keys(n.la)).toEqual(["dong"]);
  });

  it("reads no draft from broken JSON", () => {
    sessionStorage.setItem("ngocam-ban-do-tinh-hoa-nhap", "{oops");
    expect(docNhap()).toBeNull();
  });

  it("reports when the browser refuses to keep the map", () => {
    globalThis.sessionStorage = fakeStorage(true);
    expect(luuBanDo({ ten: "An", ngaySinh: "", diaChi: "", la: {} } as unknown as BanDo)).toBe(false);
  });
});
