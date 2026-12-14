"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import type { BirthInput } from "@/lib/tuvi/types/VietnameseChart";
import type { GenerationStatus } from "./LapLaSoClient";
import { CalendarSwitch, type CalendarType } from "./CalendarSwitch";
import { BirthDateFields } from "./BirthDateFields";
import { TuViHourPicker } from "./TuViHourPicker";
import { TimeSelect } from "./TimeSelect";
import TargetYearStepper from "./TargetYearStepper";
import { daysInSolarMonth, daysInLunarMonth, convertOnCalendarSwitch } from "@/lib/tuvi/calendar/lunarPreview";

export const inputClass =
  "min-h-11 w-full border border-walnut/25 bg-ivory px-3 py-2.5 text-[16px] text-ink outline-none transition-colors focus:border-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory";
export const labelClass = "ipToolLabel tracking-label mb-1.5 block text-[10px] font-medium uppercase text-walnut/60";

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M2 6.2l2.6 2.6L10 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const SUBMIT_LABEL: Record<GenerationStatus, string> = {
  idle: "Lập Lá Số Ngay",
  validating: "Đang kiểm tra…",
  error: "Lập Lá Số Ngay",
};

export default function BirthForm({
  onSubmit,
  status,
  targetYear,
  onTargetYearChange,
  initialValue,
  onAwake,
  compactTime = false,
  title = "Thông tin lá số",
  submitLabel,
  extra,
}: {
  onSubmit: (input: BirthInput) => void;
  status: GenerationStatus;
  /** "Năm xem" (Luu Nien viewing year) — lives here so it sits in the same info card, but is independent of birth-data submission: changing it re-renders the already-generated chart immediately, no resubmit needed. */
  targetYear?: number;
  onTargetYearChange?: (year: number) => void;
  /** Seeds the form fields (e.g. when returning from /la-so via "Chỉnh thông tin") — read once at mount, per field, via each useState initializer below. */
  initialValue?: BirthInput;
  /** Called with how many of the 4 groups (name+gender, date, hour, year) the user has touched so far — the painting behind the form wakes up as it grows. */
  onAwake?: (touchedGroups: number) => void;
  /** The 12 Tử Vi hours come first; the exact hour and minute open only when asked for (owner, 2026-10-22). */
  compactTime?: boolean;
  /** Lets another tool (Xuyên Danh) reuse this exact form: its own heading, button text and extra fields above the button. */
  title?: string;
  submitLabel?: string;
  extra?: ReactNode;
}) {
  const [exactTime, setExactTime] = useState(false);
  const [name, setName] = useState(initialValue?.name ?? "");
  const [gender, setGender] = useState<"Nam" | "Nữ">(initialValue?.gender ?? "Nam");
  const [calendarType, setCalendarType] = useState<CalendarType>(initialValue?.calendarType ?? "solar");
  const [day, setDay] = useState(initialValue?.day ?? 1);
  const [month, setMonth] = useState(initialValue?.month ?? 1);
  const [year, setYear] = useState<number | null>(initialValue?.year ?? null);
  const [isLeapMonth, setIsLeapMonth] = useState(initialValue?.isLeapMonth ?? false);
  const [time, setTime] = useState(initialValue?.time ?? "12:00");
  const [dateError, setDateError] = useState<string | null>(null);
  const dateErrorId = useId();
  const dateFieldsRef = useRef<HTMLDivElement>(null);
  const busy = status === "validating";

  // "Tranh cuộn tỉnh dần": every group starts with a default value, so "awake" honestly means "the user has touched it".
  const [touchedGroups, setTouchedGroups] = useState<number[]>([]);
  function touch(group: number) {
    setTouchedGroups((t) => (t.includes(group) ? t : [...t, group]));
  }
  useEffect(() => {
    if (touchedGroups.length > 0) onAwake?.(touchedGroups.length);
  }, [touchedGroups.length, onAwake]);
  const touchProps = (group: number) => ({
    onFocusCapture: () => touch(group),
    onPointerDownCapture: () => touch(group),
  });

  // Keep `day` in range whenever the selected month/year/leap-month no longer supports it,
  // rather than letting an invalid combination (e.g. 31/2) sit in state until submit.
  function clampDay(candidateDay: number, cType: CalendarType, m: number, yearOrNone: number | null, leap: boolean) {
    const y = yearOrNone ?? 2000;
    const maxDay = cType === "solar" ? daysInSolarMonth(y, m) : daysInLunarMonth(y, m, leap);
    return Math.min(candidateDay, maxDay);
  }

  function handleMonthChange(next: number) {
    setMonth(next);
    setDay((d) => clampDay(d, calendarType, next, year, isLeapMonth));
  }

  function handleYearChange(next: number | null) {
    setYear(next);
    if (next !== null) setDateError(null);
    setDay((d) => clampDay(d, calendarType, month, next, isLeapMonth));
  }

  function handleLeapMonthChange(next: boolean) {
    setIsLeapMonth(next);
    setDay((d) => clampDay(d, calendarType, month, year, next));
  }

  function handleCalendarTypeChange(next: CalendarType) {
    if (next === calendarType) return;
    const converted = year === null ? null : convertOnCalendarSwitch(next, day, month, year, isLeapMonth);
    if (converted) {
      setDay(converted.day);
      setMonth(converted.month);
      setYear(converted.year);
      setIsLeapMonth(converted.isLeapMonth);
    }
    setCalendarType(next);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (!year) {
      setDateError("Vui lòng nhập năm sinh hợp lệ (bốn chữ số, ví dụ 1990).");
      dateFieldsRef.current?.querySelector<HTMLInputElement>("#tuvi-year")?.focus();
      return;
    }
    if (!day || !month) {
      setDateError("Vui lòng chọn ngày sinh hợp lệ.");
      dateFieldsRef.current?.querySelector("select")?.focus();
      return;
    }
    setDateError(null);
    onSubmit({ name: name.trim() || undefined, gender, calendarType, day, month, year, isLeapMonth, time });
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-[620px] space-y-7">
      <h2 className="ipToolTitle tracking-label text-center text-[13px] font-medium uppercase text-gold">
        {title}
      </h2>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto]" {...touchProps(0)}>
        <div>
          <label className={labelClass} htmlFor="tuvi-name">
            Họ và tên — không bắt buộc
          </label>
          <input
            id="tuvi-name"
            className={inputClass}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nguyễn Văn A"
          />
        </div>
        <div>
          <span className={labelClass}>Giới tính</span>
          <div className="flex h-11 gap-2">
            {(["Nam", "Nữ"] as const).map((g) => {
              const active = gender === g;
              return (
                <button
                  key={g}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setGender(g)}
                  className={`flex w-[76px] items-center justify-center gap-1 border text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory ${
                    active ? "border-walnut bg-walnut text-ivory" : "border-walnut/25 text-walnut/70 hover:border-gold"
                  }`}
                >
                  {active && <CheckIcon />}
                  {g}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="space-y-3" {...touchProps(1)}>
        <span className={labelClass}>Loại lịch</span>
        <CalendarSwitch value={calendarType} onChange={handleCalendarTypeChange} />
      </div>

      <div className="space-y-3" ref={dateFieldsRef} {...touchProps(1)}>
        <p className="ipToolGroup tracking-label text-[10px] font-medium uppercase text-walnut/60">Ngày sinh</p>
        <BirthDateFields
          calendarType={calendarType}
          day={day}
          month={month}
          year={year}
          isLeapMonth={isLeapMonth}
          invalid={Boolean(dateError)}
          describedBy={dateError ? dateErrorId : undefined}
          onDayChange={setDay}
          onMonthChange={handleMonthChange}
          onYearChange={handleYearChange}
          onLeapMonthChange={handleLeapMonthChange}
        />
        {dateError && (
          <p id={dateErrorId} role="alert" className="text-[13px] font-medium text-lacquer">
            {dateError}
          </p>
        )}
      </div>

      <div className="space-y-3" {...touchProps(2)}>
        <p className="ipToolGroup tracking-label text-[10px] font-medium uppercase text-walnut/60">Giờ sinh</p>
        {compactTime ? (
          <>
            <TuViHourPicker time={time} onChange={setTime} />
            <button type="button" className="llsExact" aria-expanded={exactTime} aria-controls="tuvi-exact-time" onClick={() => setExactTime((v) => !v)}>
              {exactTime ? "Ẩn giờ phút" : "Biết chính xác giờ phút? Nhập cụ thể"}
            </button>
            {exactTime && (
              <div id="tuvi-exact-time">
                <TimeSelect time={time} onChange={setTime} />
              </div>
            )}
          </>
        ) : (
          <>
            <TimeSelect time={time} onChange={setTime} />
            <TuViHourPicker time={time} onChange={setTime} />
          </>
        )}
      </div>

      {targetYear !== undefined && onTargetYearChange && (
        <div {...touchProps(3)}>
          <TargetYearStepper targetYear={targetYear} onTargetYearChange={onTargetYearChange} />
        </div>
      )}

      {extra}

      <button
        type="submit"
        disabled={busy}
        className="ipToolSubmit tracking-label flex h-[50px] w-full items-center justify-center gap-2 border border-walnut bg-walnut text-[13px] font-medium uppercase text-ivory transition-[background-color,transform] duration-100 hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
      >
        {status === "validating" ? SUBMIT_LABEL.validating : (submitLabel ?? SUBMIT_LABEL[status])}
        {!busy && <span aria-hidden="true">→</span>}
      </button>
    </form>
  );
}
