/**
 * Xuyên Danh Tử Vi (demo 2026-10-31, from the owner's draft "Xuyen_Danh_Tu_Vi_Kien_thuc_chon_ten.docx"): reads each
 * name the Chủ Sự brings against their chart. Only records what the name carries; never judges a name good or bad,
 * never advises renaming. Tags follow the draft: [G] Tam Diệm source table, [X] Xuyên Danh Việt, [B] proposal awaiting
 * the Xuyên giả. Corrections against the draft: the Vô Tượng "strong fire" check uses the Lục sát stars actually in
 * Mệnh (the draft named Tu La there, which is Thất Sát's Xuyên name), and Tuần/Triệt/Lục sát now come from the engine.
 */
import type { FiveElementsClassVi, VietnameseChartDTO, VietnamesePalace } from "@/lib/tuvi/types/VietnameseChart";

export type Hanh = "Thủy" | "Mộc" | "Kim" | "Thổ" | "Hỏa";
export type Diem = "Bối quang" | "Nhiên đăng" | "Đồ tỳ";
export type Dong = "Trấn Lưu" | "Tĩnh Lưu" | "Minh Lưu" | "Liệt Lưu";
export type The = "Phẳng Lưu" | "Trầm Lưu" | "Bật Lưu" | "Ngoặt Lưu" | "Vấp Lưu" | "Nén Lưu";

// [G] the fourteen major stars
export const SAO: Record<string, { xuyen: string; diem: Diem; dong: Dong | null }> = {
  "Tử Vi": { xuyen: "Chủ Tôn", diem: "Bối quang", dong: "Trấn Lưu" },
  "Thiên Cơ": { xuyen: "Bà Tẩu", diem: "Nhiên đăng", dong: "Tĩnh Lưu" },
  "Thái Dương": { xuyen: "Nhật Quang", diem: "Bối quang", dong: "Minh Lưu" },
  "Vũ Khúc": { xuyen: "Kim Cang", diem: "Đồ tỳ", dong: "Trấn Lưu" },
  "Thiên Đồng": { xuyen: "Hóa Sinh", diem: "Nhiên đăng", dong: "Tĩnh Lưu" },
  "Liêm Trinh": { xuyen: "Hàng Ma", diem: "Đồ tỳ", dong: null },
  "Thiên Phủ": { xuyen: "Tàng Kinh", diem: "Bối quang", dong: "Trấn Lưu" },
  "Thái Âm": { xuyen: "Nguyệt Quang", diem: "Nhiên đăng", dong: "Tĩnh Lưu" },
  "Tham Lang": { xuyen: "Phản Đàn", diem: "Đồ tỳ", dong: "Liệt Lưu" },
  "Cự Môn": { xuyen: "Tần Già", diem: "Bối quang", dong: "Minh Lưu" },
  "Thiên Tướng": { xuyen: "Cúng Dường", diem: "Bối quang", dong: "Trấn Lưu" },
  "Thiên Lương": { xuyen: "Thiền Định", diem: "Nhiên đăng", dong: "Tĩnh Lưu" },
  "Thất Sát": { xuyen: "Tu La", diem: "Đồ tỳ", dong: "Liệt Lưu" },
  "Phá Quân": { xuyen: "Dạ Xoa", diem: "Đồ tỳ", dong: "Liệt Lưu" },
};

export const THE_DONG: Record<Dong, string> = {
  "Trấn Lưu": "Dòng trấn: giữ khuôn, dựng nền",
  "Tĩnh Lưu": "Dòng lặng: thấm dần",
  "Minh Lưu": "Dòng sáng: bày ra bằng lời và ánh sáng",
  "Liệt Lưu": "Dòng xé: đổi đời bằng gãy vỡ",
};
// [B] which tones sit close to each stream
const GAN_CHAT: Record<Dong, The[]> = {
  "Liệt Lưu": ["Nén Lưu", "Vấp Lưu"],
  "Trấn Lưu": ["Phẳng Lưu"],
  "Tĩnh Lưu": ["Phẳng Lưu", "Trầm Lưu"],
  "Minh Lưu": ["Bật Lưu"],
};

// [G] the five cục as wall material
export const CUC: Record<FiveElementsClassVi, { ten: string; hanh: Hanh; nghia: string }> = {
  "Thủy Nhị Cục": { ten: "Nguyệt Tuyền", hanh: "Thủy", nghia: "suối giữa sa mạc, ít mà không cạn" },
  "Mộc Tam Cục": { ten: "Hồ Dương", hanh: "Mộc", nghia: "cây hồ dương sống nghìn năm nơi khô cằn" },
  "Kim Tứ Cục": { ten: "Lưu Kim", hanh: "Kim", nghia: "vàng mạ tượng: cứng, sáng, tốn công" },
  "Thổ Ngũ Cục": { ten: "Áo Thổ", hanh: "Thổ", nghia: "đất trát nền vách: chưa là tranh, nhưng không có thì không vẽ được" },
  "Hỏa Lục Cục": { ten: "Chu Sa", hanh: "Hỏa", nghia: "sắc đỏ chu sa: cháy mạnh, bền màu nhất" },
};

// [X] what each fire carries, and [B] a step the Chủ Sự can take
export const LUA: Record<Diem, { san: string; luuY: string; huong: string }> = {
  "Bối quang": { san: "Tỏa, cởi mở, dễ gần, có sức hiện diện.", luuY: "Tỏa nhiều dễ cạn, dễ dàn trải ra nhiều việc.", huong: "Chọn lúc để nói ra điều mình đang làm, và giữ sức cho việc chính." },
  "Nhiên đăng": { san: "Ngân, thấm, bền, kín đáo. Làm được điều cần thời gian.", luuY: "Giữ nhiều trong lòng nên dễ bị bỏ qua, người ngoài khó thấy công sức.", huong: "Thỉnh thoảng nói ra công sức của mình để người cùng đi thấy." },
  "Đồ tỳ": { san: "Dứt khoát, chốt nhanh, dám cắt cái đã hết dùng.", luuY: "Dứt nhanh có thể để lại khoảng trống cho người xung quanh chưa kịp theo.", huong: "Trước khi dứt một việc, báo trước cho người cùng đi." },
};
// [X] default direction of change; the Xuyên giả may set another
export const CHUYEN_MAC_DINH: Record<Diem, Diem> = { "Nhiên đăng": "Bối quang", "Bối quang": "Nhiên đăng", "Đồ tỳ": "Nhiên đăng" };

/* ---------- reading a syllable [X] ---------- */
const AM_DAU: [string, Hanh][] = [
  ["ngh", "Mộc"], ["ng", "Mộc"], ["gh", "Mộc"], ["gi", "Kim"], ["kh", "Mộc"], ["qu", "Mộc"], ["ph", "Thủy"], ["th", "Hỏa"],
  ["tr", "Hỏa"], ["ch", "Kim"], ["nh", "Hỏa"], ["c", "Mộc"], ["k", "Mộc"], ["g", "Mộc"], ["h", "Thổ"], ["t", "Hỏa"],
  ["đ", "Hỏa"], ["n", "Hỏa"], ["l", "Hỏa"], ["x", "Kim"], ["s", "Kim"], ["d", "Kim"], ["r", "Kim"], ["b", "Thủy"],
  ["m", "Thủy"], ["v", "Thủy"], ["p", "Thủy"],
];
const NGU_AM: Record<Hanh, string> = { Thổ: "Hầu âm (Cung)", Mộc: "Nha âm (Giốc)", Hỏa: "Thiệt âm (Chủy)", Kim: "Xỉ âm (Thương)", Thủy: "Thần âm (Vũ)" };
const THANH: [string, The, string][] = [
  ["̀", "Trầm Lưu", "huyền"], ["́", "Bật Lưu", "sắc"], ["̉", "Ngoặt Lưu", "hỏi"], ["̃", "Vấp Lưu", "ngã"], ["̣", "Nén Lưu", "nặng"],
];

export type AmTiet = { chu: string; amDau: string; hanh: Hanh; nguAm: string; van: string; loaiVan: string; diem: Diem; thanh: string; the: The };

export function docAmTiet(chu: string): AmTiet {
  const nfd = chu.toLowerCase().normalize("NFD");
  const t = THANH.find(([m]) => nfd.includes(m));
  const tron = nfd.replace(/[̣̀́̉̃]/g, "").normalize("NFC"); // keeps â ơ ư đ, drops the tone
  let dau = AM_DAU.find(([d]) => tron.startsWith(d) && tron.length > d.length);
  if (dau?.[0] === "gi" && !/^gi[aăâeêoôơuưy]/.test(tron)) dau = ["g", "Mộc"]; // "gìn": g + in
  const amDau = dau?.[0] ?? "";
  const hanh: Hanh = dau?.[1] ?? "Thổ";
  const van = tron.slice(amDau.length);
  const [loaiVan, diem]: [string, Diem] = /(ng|nh|m|n)$/.test(van) ? ["vần mũi", "Nhiên đăng"] : /(ch|p|t|c)$/.test(van) ? ["vần tắc", "Đồ tỳ"] : ["vần mở", "Bối quang"];
  return { chu, amDau: amDau || "(không có)", hanh, nguAm: NGU_AM[hanh], van, loaiVan, diem, thanh: t?.[2] ?? "ngang", the: t?.[1] ?? "Phẳng Lưu" };
}

/* ---------- five elements ---------- */
const SINH: Record<Hanh, Hanh> = { Mộc: "Hỏa", Hỏa: "Thổ", Thổ: "Kim", Kim: "Thủy", Thủy: "Mộc" };
const KHAC: Record<Hanh, Hanh> = { Mộc: "Thổ", Thổ: "Thủy", Thủy: "Hỏa", Hỏa: "Kim", Kim: "Mộc" };

/** [X] flow between two syllables: the first feeds/checks the second (xuôi) or the reverse (ngược). */
export function dongChay(a: Hanh, b: Hanh): { thong: boolean; ghi: string } {
  if (a === b) return { thong: true, ghi: "đồng chất" };
  if (SINH[a] === b) return { thong: true, ghi: "thông xuôi" };
  if (SINH[b] === a) return { thong: true, ghi: "thông ngược" };
  if (KHAC[a] === b) return { thong: false, ghi: "nghẽn xuôi" };
  return { thong: false, ghi: "nghẽn ngược" };
}

/** [B] VI.1 the name's element against the wall (cục). */
export function tenVoiVach(ten: Hanh, vach: Hanh): string {
  if (ten === vach) return "Cùng chất với vách: tên làm đậm thêm chất vách.";
  if (SINH[vach] === ten) return "Vách nuôi chất tên: tên lấy bớt từ vách.";
  if (SINH[ten] === vach) return "Chất tên nuôi vách: tên tiếp thêm cho vách.";
  if (KHAC[ten] === vach) return "Chất tên chế vách: có sức kéo, cần để ý.";
  return "Vách chế chất tên: có sức kéo, cần để ý.";
}

/* ---------- reading the chart ---------- */
export type Khám = { cung: VietnamesePalace; sao: { ten: string; xuyen: string; diem: Diem; dong: Dong | null }[]; muon: boolean };

function docKham(ch: VietnameseChartDTO, p: VietnamesePalace): Khám {
  const tu = (q: VietnamesePalace) => q.majorStars.filter((s) => SAO[s.name]).map((s) => ({ ten: s.name, ...SAO[s.name] }));
  const sao = tu(p);
  if (sao.length) return { cung: p, sao, muon: false };
  const doi = ch.palaces.find((q) => q.index === (p.index + 6) % 12)!; // Tá Quang: borrow from Đối Khám
  return { cung: p, sao: tu(doi), muon: true };
}

export function docLaSo(ch: VietnameseChartDTO) {
  const menh = ch.palaces.find((p) => p.isSoulPalace)!;
  const than = ch.palaces.find((p) => p.isBodyPalace)!;
  const km = docKham(ch, menh);
  const kt = docKham(ch, than);
  const luaMenh = [...new Set(km.sao.map((s) => s.diem))];
  const congCu = menh.maleficStars.map((s) => s.name); // lửa công cụ (Lục sát) in Mệnh
  return { menh: km, than: kt, cuc: CUC[ch.fiveElementsClass], cucGoc: ch.fiveElementsClass, luaMenh, voTuong: km.muon, congCu, haiLua: luaMenh.length > 1 };
}
export type LaSoDoc = ReturnType<typeof docLaSo>;

/* ---------- the five checks for one full name ---------- */
export function docTen(hoTen: string, ls: LaSoDoc, luaChu: Diem, chuyen: Diem) {
  const tu = hoTen.trim().split(/\s+/).filter(Boolean);
  const am = tu.map(docAmTiet);
  const ten = am[am.length - 1];
  const vai = (i: number) => (i === 0 ? "Họ" : i === am.length - 1 ? "Tên" : "Đệm");
  const dong = am.slice(1).map((b, i) => ({ tu: `${vai(i)} ${am[i].chu} › ${vai(i + 1)} ${b.chu}`, ...dongChay(am[i].hanh, b.hanh) }));
  const nghen = dong.filter((d) => !d.thong).length;

  const lua =
    ten.diem === luaChu
      ? `Tên cùng ngọn lửa với Mệnh (${luaChu}). Điều sẵn có và điều cần lưu ý của ${luaChu} cùng đậm lên.`
      : ten.diem === chuyen
        ? `Tên mang đúng ngọn lửa cần chuyển sang (${chuyen}). Mỗi lần được gọi tên là một lần nhắc hướng chuyển.`
        : `Tên mang ngọn lửa khác cả Mệnh (${luaChu}) lẫn hướng chuyển (${chuyen}). Ghi nhận, và hỏi Chủ Sự vì sao thích tên này.`;

  const the = ls.menh.sao.map((s) =>
    s.dong
      ? `${GAN_CHAT[s.dong].includes(ten.the) ? "Gần chất" : "Khác chất"} với ${s.dong} (sao ${s.xuyen})`
      : `Sao ${s.xuyen} chưa được bảng gốc xếp dòng, Xuyên giả xét`,
  );

  return {
    hoTen: tu.join(" "),
    am,
    ten,
    vach: tenVoiVach(ten.hanh, ls.cuc.hanh),
    lua,
    the,
    dong,
    dongTom: nghen === 0 ? "Dòng thông" : `Nghẽn ${nghen === 1 ? "một" : nghen === 2 ? "hai" : nghen} chỗ`,
    ba: LUA[ten.diem],
  };
}
