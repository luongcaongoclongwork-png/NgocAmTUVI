"use client";

import { useActionState, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { submitLeadAction, type SubmitLeadState } from "@/app/lien-he/actions";
import { CONTACT_TOPICS, normalizeVietnamesePhone, type TopicId } from "@/lib/contact-leads-constants";
import { formatPrice } from "@/lib/service-constants";
import "./lienHe.css";

type PanelPhase = "active" | "exiting" | "reply";

export type SelectedService = { title: string; price: string; duration: string };
/** A tea or a piece the visitor asked about on its own page (no price: those are discussed in person). */
export type SelectedItem = { name: string; backHref: string; backLabel: string };

type FieldName = "name" | "phone" | "interest" | "message" | "consent";
type FieldErrors = Partial<Record<FieldName, string>>;
const FIELD_ORDER: FieldName[] = ["name", "phone", "interest", "message", "consent"];

// Same rules as validateLeadInput on the server (which still runs), checked
// here first so every problem shows at once, in Vietnamese, next to its
// field, instead of the browser's own one-at-a-time bubble whose language
// depends on the visitor's browser settings.
function validateLetter(fd: FormData): FieldErrors {
  const errors: FieldErrors = {};
  const name = String(fd.get("name") || "").trim();
  if (name.length < 2) errors.name = "Vui lòng cho Ngọc Âm biết tên bạn.";
  const phone = String(fd.get("phone") || "").trim();
  if (!phone) errors.phone = "Vui lòng để lại số điện thoại để Ngọc Âm hồi đáp.";
  else if (!normalizeVietnamesePhone(phone)) errors.phone = "Số điện thoại chưa đúng, ví dụ: 0912 345 678.";
  if (!fd.get("interest")) errors.interest = "Vui lòng chọn điều bạn muốn cùng quan sát.";
  if (String(fd.get("message") || "").trim().length < 5)
    errors.message = "Vui lòng chia sẻ đôi dòng (ít nhất 5 ký tự) để Ngọc Âm hiểu thêm.";
  if (!fd.get("consent")) errors.consent = "Vui lòng đồng ý để Ngọc Âm liên hệ lại.";
  return errors;
}

const initialSubmitLeadState: SubmitLeadState = { status: "idle" };

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function LienHeClient({
  initialTopicId,
  initialInterestText,
  selectedService = null,
  selectedItem = null,
  zaloUrl,
  messengerUrl,
  contact,
}: {
  initialTopicId: TopicId | null;
  initialInterestText: string;
  selectedService?: SelectedService | null;
  selectedItem?: SelectedItem | null;
  zaloUrl: string | null;
  messengerUrl: string | null;
  /** From /admin/cai-dat; empty fields are simply not shown. */
  contact: { phone: string; phoneHref: string; email: string; socials: { label: string; href: string }[] };
}) {
  const [selectedTopicId, setSelectedTopicId] = useState<TopicId | null>(initialTopicId);
  const [state, formAction, pending] = useActionState(submitLeadAction, initialSubmitLeadState);
  const [panelPhase, setPanelPhase] = useState<PanelPhase>("active");

  // The reply letter arrives via useActionState's own state, not a local
  // transition — this effect plays the 180ms exit on the letter form before
  // swapping to the reply, matching the spec'd two-stage transition. Same
  // setState-in-effect precedent as LaSoResultClient.tsx's sessionStorage-load
  // effect: syncing local UI phase to the action's async result.
  useEffect(() => {
    if (state.status !== "success") return;
    if (prefersReducedMotion()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPanelPhase("reply");
      return;
    }
    setPanelPhase("exiting");
    const t = setTimeout(() => setPanelPhase("reply"), 180);
    return () => clearTimeout(t);
  }, [state.status]);

  const replyInterest = state.status === "success" ? state.interest : initialInterestText;

  return (
    // The page title and intro live in the Thuỷ Mặc hero (app/lien-he/page.tsx).
    <section className="lienhe-v2 py-16 lg:py-24">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div className="order-2 lg:order-1">
            <p className="tracking-label text-[12px] font-semibold uppercase text-walnut/70">
              Sau khi bạn gửi yêu cầu
            </p>
            <ol className="mt-6 flex flex-col gap-4 text-[15px] leading-relaxed text-ink/75">
              <li>
                <span className="mr-2 text-gold-deep">1</span>Ngọc Âm đọc yêu cầu của bạn
              </li>
              <li>
                <span className="mr-2 text-gold-deep">2</span>Liên hệ lại trong một ngày làm việc để xác nhận giờ hẹn
              </li>
              <li>
                <span className="mr-2 text-gold-deep">3</span>Lịch hẹn chỉ được coi là đã đặt sau bước xác nhận này
              </li>
            </ol>

            <div className="mt-10 border-t border-walnut/10 pt-8">
              <p className="tracking-label text-[12px] font-semibold uppercase text-walnut/70">
                Thông tin kết nối
              </p>
              <div className="mt-5 flex flex-col gap-2 text-[14px]">
                {contact.phone && <ContactLink href={contact.phoneHref}>{contact.phone}</ContactLink>}
                {contact.email && <ContactLink href={`mailto:${contact.email}`}>{contact.email}</ContactLink>}
              </div>
              {contact.socials.length > 0 && (
                <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2 text-[13.5px] sm:grid-cols-2">
                  {contact.socials.map((s) => (
                    <ContactLink key={s.label} href={s.href} external>
                      {s.label}
                    </ContactLink>
                  ))}
                </div>
              )}
            </div>

            <p className="lienhe-privacy mt-10 max-w-sm text-[13px] leading-relaxed text-ink/50">
              Thông tin bạn chia sẻ được giữ riêng tư và chỉ được dùng để
              Ngọc Âm chuẩn bị cho cuộc trao đổi cùng bạn.
            </p>
          </div>

          <div className="lienhe-formcol order-1 lg:order-2">
            {panelPhase !== "reply" ? (
              <div className={panelPhase === "exiting" ? "lienhe-panel-exit" : undefined}>
                <LetterForm
                  selectedService={selectedService}
                  selectedItem={selectedItem}
                  selectedTopicId={selectedTopicId}
                  onSelectTopic={setSelectedTopicId}
                  formAction={formAction}
                  pending={pending}
                  error={state.status === "error" ? state.error : null}
                  zaloUrl={zaloUrl}
                  messengerUrl={messengerUrl}
                />
              </div>
            ) : (
              <ReplyLetter interest={replyInterest} zaloUrl={zaloUrl} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactLink({
  href,
  external = false,
  children,
}: {
  href: string;
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group inline-flex w-fit min-h-[28px] items-center gap-1.5 py-1 text-ink/75 transition-colors hover:text-gold-deep"
    >
      {children}
      <span
        aria-hidden="true"
        className="inline-block transition-transform duration-300 group-hover:translate-x-1"
      >
        →
      </span>
    </a>
  );
}

function LetterFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative border border-walnut/15 bg-parchment/30 p-4 sm:p-10 lg:p-14">
      <Image
        src="/images/logo/ngoc-am-symbol-color.svg"
        alt=""
        width={256}
        height={256}
        unoptimized
        className="absolute right-6 top-6 h-8 w-8 sm:right-8 sm:top-8"
      />
      {children}
    </div>
  );
}

function LetterForm({
  selectedService,
  selectedItem,
  selectedTopicId,
  onSelectTopic,
  formAction,
  pending,
  error,
  zaloUrl,
  messengerUrl,
}: {
  selectedService: SelectedService | null;
  selectedItem: SelectedItem | null;
  selectedTopicId: TopicId | null;
  onSelectTopic: (id: TopicId) => void;
  formAction: (formData: FormData) => void;
  pending: boolean;
  error: string | null;
  zaloUrl: string | null;
  messengerUrl: string | null;
}) {
  const [errors, setErrors] = useState<FieldErrors>({});

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    const found = validateLetter(new FormData(form));
    const first = FIELD_ORDER.find((f) => found[f]);
    if (!first) {
      setErrors({});
      return; // let the form action run
    }
    e.preventDefault();
    setErrors(found);
    const target = form.elements.namedItem(first);
    const el = target instanceof RadioNodeList ? (target[0] as HTMLElement | undefined) : (target as HTMLElement | null);
    el?.focus();
  };

  // Clear a field's message as soon as the visitor edits that field.
  const clearError = (e: FormEvent<HTMLFormElement>) => {
    const name = (e.target as HTMLInputElement).name as FieldName;
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const err = (field: FieldName) =>
    errors[field] ? { "aria-invalid": true as const, "aria-describedby": `lienhe-err-${field}` } : {};

  return (
    <LetterFrame>
      <h2 className="tracking-label pr-12 text-[13px] font-semibold uppercase text-walnut">
        Yêu cầu đặt lịch
      </h2>

      {selectedService && (
        <div className="lienhe-service mt-6 border border-gold/40 bg-ivory/60 px-5 py-4">
          <p className="tracking-label text-[11px] font-semibold uppercase text-gold-deep">Bạn đang hỏi về</p>
          <p className="mt-1.5 font-heading text-lg leading-snug text-ink">{selectedService.title}</p>
          <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p className="text-[13.5px] text-ink/70">
              {formatPrice(selectedService.price)}
              {selectedService.duration && ` · ${selectedService.duration}`}
            </p>
            <Link
              href="/dich-vu"
              className="hit text-[13px] text-walnut underline decoration-walnut/30 underline-offset-2 hover:text-gold-deep"
            >
              Chọn gói khác
            </Link>
          </div>
        </div>
      )}

      {!selectedService && selectedItem && (
        <div className="lienhe-service mt-6 border border-gold/40 bg-ivory/60 px-5 py-4">
          <p className="tracking-label text-[11px] font-semibold uppercase text-gold-deep">Bạn đang hỏi về</p>
          <p className="mt-1.5 font-heading text-lg leading-snug text-ink">{selectedItem.name}</p>
          <Link href={selectedItem.backHref} className="hit mt-1 inline-block text-[13px] text-walnut underline decoration-walnut/30 underline-offset-2 hover:text-gold-deep">
            {selectedItem.backLabel}
          </Link>
        </div>
      )}

      <form
        action={formAction}
        noValidate
        onSubmit={handleSubmit}
        onChange={clearError}
        className="mt-8 flex flex-col gap-7"
      >
        {selectedService && <input type="hidden" name="service" value={selectedService.title} />}
        {!selectedService && selectedItem && <input type="hidden" name="item" value={selectedItem.name} />}

        {/* Honeypot — invisible and unreachable by keyboard for a real visitor. */}
        <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden">
          <label htmlFor="lienhe-website">Để trống trường này</label>
          <input id="lienhe-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <label className="flex flex-col gap-1.5 text-[14px] text-ink/80">
          Họ và tên
          <input
            name="name"
            type="text"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            placeholder="Ví dụ: Nguyễn Văn An"
            className={inputClass}
            {...err("name")}
          />
          <FieldError field="name" message={errors.name} />
        </label>

        <label className="flex flex-col gap-1.5 text-[14px] text-ink/80">
          Số điện thoại để Ngọc Âm hồi đáp
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="Ví dụ: 09xx xxx xxx"
            className={inputClass}
            {...err("phone")}
          />
          <FieldError field="phone" message={errors.phone} />
        </label>

        <fieldset className="flex flex-col gap-1" {...err("interest")}>
          <legend className="text-[14px] text-ink/80">Bạn muốn trao đổi về điều gì</legend>
          <div className="mt-3 flex flex-col divide-y divide-walnut/10 border-y border-walnut/10">
            {CONTACT_TOPICS.map((topic) => {
              const isSelected = selectedTopicId === topic.id;
              return (
                <label
                  key={topic.id}
                  data-selected={isSelected}
                  className="lienhe-topic-row flex min-h-11 cursor-pointer items-center justify-between gap-3 py-3 pl-4 pr-2 text-[15px]"
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="interest"
                      value={topic.label}
                      checked={isSelected}
                      onChange={() => onSelectTopic(topic.id)}
                      required
                      className="h-3.5 w-3.5 accent-[var(--gold)]"
                    />
                    {topic.label}
                  </span>
                  <span className="lienhe-topic-check text-[12px] text-gold-deep" aria-hidden="true">
                    ✓
                  </span>
                </label>
              );
            })}
          </div>
          <FieldError field="interest" message={errors.interest} />
        </fieldset>

        <label className="flex flex-col gap-1.5 text-[14px] text-ink/80">
          Đôi dòng về nhu cầu của bạn
          <span className="text-[13px] text-ink/60">Chỉ cần vài câu. Chưa cần nêu chi tiết riêng tư hay số liệu kinh doanh ở bước này.</span>
          <textarea
            name="message"
            required
            minLength={5}
            maxLength={2000}
            rows={4}
            placeholder="Bạn có thể bắt đầu từ điều đang khiến mình băn khoăn nhất…"
            className={`${inputClass} resize-y`}
            {...err("message")}
          />
          <FieldError field="message" message={errors.message} />
        </label>

        <div>
          <label className="flex items-start gap-3 text-[13.5px] leading-relaxed text-ink/80">
            <input
              type="checkbox"
              name="consent"
              required
              className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--gold)]"
              {...err("consent")}
            />
            <span>Tôi đồng ý để Ngọc Âm liên hệ lại về yêu cầu này.</span>
          </label>
          <FieldError field="consent" message={errors.consent} />
        </div>

        {error && (
          <p role="alert" className="text-[13.5px] font-medium text-lacquer">
            {error}
          </p>
        )}

        <div>
          <button
            type="submit"
            disabled={pending}
            className="tracking-label flex h-11 items-center justify-center gap-2 bg-gold px-7 text-[12px] font-semibold uppercase text-ink transition-colors hover:bg-gold-deep hover:text-ivory disabled:cursor-not-allowed disabled:opacity-70"
          >
            {pending ? (
              <>
                Đang gửi…
                <span className="lienhe-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </>
            ) : (
              "Gửi Yêu Cầu Đặt Lịch"
            )}
          </button>
          <p className="mt-3 text-[13px] leading-relaxed text-ink/75">
            Đây là yêu cầu đặt lịch, chưa phải lịch đã xác nhận. Ngọc Âm liên hệ lại trong một ngày làm việc để hẹn giờ.
          </p>
        </div>
      </form>

      <QuietChatLinks zaloUrl={zaloUrl} messengerUrl={messengerUrl} />
    </LetterFrame>
  );
}

function QuietChatLinks({
  zaloUrl,
  messengerUrl,
}: {
  zaloUrl: string | null;
  messengerUrl: string | null;
}) {
  if (!zaloUrl && !messengerUrl) return null;

  return (
    <div className="mt-8 border-t border-walnut/10 pt-6">
      <p className="text-[13.5px] leading-relaxed text-ink/60">
        Nếu bạn muốn kết nối sớm hơn, có thể trò chuyện riêng cùng Ngọc Âm qua{" "}
        {zaloUrl && (
          <a
            href={zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="lienhe-direct-link text-walnut underline decoration-walnut/30 underline-offset-2 hover:text-gold-deep"
          >
            Zalo
          </a>
        )}
        {zaloUrl && messengerUrl && " · "}
        {messengerUrl && (
          <a
            href={messengerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="lienhe-direct-link text-walnut underline decoration-walnut/30 underline-offset-2 hover:text-gold-deep"
          >
            Messenger
          </a>
        )}
        .
      </p>
    </div>
  );
}

const inputClass =
  "min-h-11 border border-walnut/30 bg-transparent px-3 py-2.5 text-[15px] text-ink transition-colors focus:border-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold aria-invalid:border-lacquer/70";

function FieldError({ field, message }: { field: FieldName; message?: string }) {
  if (!message) return null;
  return (
    <p id={`lienhe-err-${field}`} className="lienhe-field-error mt-1 text-[13px] leading-snug text-lacquer">
      {message}
    </p>
  );
}

function ReplyLetter({ interest, zaloUrl }: { interest: string; zaloUrl: string | null }) {
  const ref = useRef<HTMLDivElement>(null);
  // The form is much taller than the reply: bring the reply to the visitor, wherever they pressed "Gửi".
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "start", behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, []);
  return (
    <div ref={ref} tabIndex={-1} role="status" aria-live="polite" className="scroll-mt-28 outline-none">
      <LetterFrame>
        <div className="lienhe-reply-panel">
          <p className="tracking-label text-[12px] font-medium uppercase text-gold-deep">
            Ngọc Âm đã nhận được yêu cầu
          </p>
          <h2 className="mt-3 font-heading text-2xl text-ink sm:text-3xl">Cảm ơn bạn đã chia sẻ.</h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink/75">
            Chúng tôi sẽ đọc kỹ những điều bạn gửi và hồi đáp trong vòng một
            ngày làm việc để xác nhận giờ hẹn và cách trao đổi phù hợp. Lịch hẹn chỉ được coi là đã đặt sau khi Ngọc Âm liên hệ lại.
          </p>
          {interest && (
            <p className="mt-5 text-[13.5px] text-ink/60">
              Bạn đã hỏi về: <span className="text-walnut">{interest}</span>
            </p>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
            {zaloUrl && (
              <a
                href={zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tracking-label border-b border-gold pb-1 text-[12px] font-semibold uppercase text-walnut hover:text-gold-deep"
              >
                Nhắn Zalo Ngay
              </a>
            )}
            <Link
              href="/dich-vu"
              className="tracking-label border-b border-walnut/30 pb-1 text-[12px] font-semibold uppercase text-walnut/70 hover:text-gold-deep"
            >
              Trở Về Dịch Vụ
            </Link>
          </div>
        </div>
      </LetterFrame>
    </div>
  );
}
