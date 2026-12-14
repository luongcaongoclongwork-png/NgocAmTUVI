"use client";

import { useState } from "react";
import BirthForm, { inputClass, labelClass } from "@/components/tuvi/BirthForm";
import type { BirthInput } from "@/lib/tuvi/types/VietnameseChart";
import XuyenDanhKetQua from "./XuyenDanhKetQua";

/**
 * Xuyên Danh Tử Vi (owner 2026-10-31: "copy giao diện tất tần tật giống trang Lập Lá Số"): the same card, backgrounds,
 * waking painting and BirthForm as LapLaSoClient, plus one field for the names. The reading opens under the card.
 */
export default function XuyenDanhClient() {
  const [awake, setAwake] = useState(0);
  const [ten, setTen] = useState("");
  const [tenLoi, setTenLoi] = useState<string | null>(null);
  const [gui, setGui] = useState<{ input: BirthInput; ten: string[] } | null>(null);

  function handleSubmit(input: BirthInput) {
    const ds = ten.split("\n").map((s) => s.trim().replace(/\s+/g, " ")).filter(Boolean);
    if (!ds.length || ds.some((s) => s.split(" ").length < 2)) {
      setTenLoi("Nhập ít nhất một họ tên đầy đủ, mỗi dòng một tên, có cả họ và tên (ví dụ Lê Minh An).");
      document.getElementById("xd-ten")?.focus();
      return;
    }
    setTenLoi(null);
    setAwake(4);
    setGui({ input, ten: ds.slice(0, 10) });
    requestAnimationFrame(() => document.getElementById("xd-ket-qua")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  return (
    <div className="relative mx-auto max-w-[1320px] px-6 py-4 lg:px-10">
      <div
        className="ipToolCard relative mx-auto max-w-2xl overflow-hidden border border-walnut/15 bg-cover bg-center p-6 sm:p-8"
        style={{ backgroundImage: "url(/images/lap-la-so/inner-bg.jpg)" }}
      >
        <div className="pointer-events-none absolute inset-0 bg-ivory/95" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-cover bg-bottom bg-no-repeat transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{
            backgroundImage: "url(/images/thong-tin-la-so/trung-cung-web.webp)",
            opacity: 0.05 + awake * 0.045,
            maskImage: "linear-gradient(to top, black 0%, black 40%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to top, black 0%, black 40%, transparent 100%)",
          }}
        />

        <div className="relative">
          <BirthForm
            onSubmit={handleSubmit}
            status="idle"
            onAwake={setAwake}
            compactTime
            title="Thông tin để soi tên"
            submitLabel="Soi Tên Vào Lá Số"
            extra={
              <div className="space-y-3">
                <label className={labelClass} htmlFor="xd-ten">
                  Những tên muốn soi, mỗi dòng một họ tên đầy đủ (tối đa 10)
                </label>
                <textarea
                  id="xd-ten"
                  rows={4}
                  className={`${inputClass} resize-y leading-relaxed`}
                  value={ten}
                  onChange={(e) => setTen(e.target.value)}
                  placeholder={"Lê Minh An\nLê Bảo Châu"}
                  aria-invalid={Boolean(tenLoi)}
                  aria-describedby={tenLoi ? "xd-ten-loi" : undefined}
                />
                {tenLoi && (
                  <p id="xd-ten-loi" role="alert" className="text-[13px] font-medium text-lacquer">
                    {tenLoi}
                  </p>
                )}
              </div>
            }
          />
        </div>
      </div>

      {gui && (
        <div id="xd-ket-qua" className="mx-auto mt-12 max-w-[920px] scroll-mt-24">
          <XuyenDanhKetQua key={JSON.stringify(gui)} input={gui.input} ten={gui.ten} />
        </div>
      )}
    </div>
  );
}
