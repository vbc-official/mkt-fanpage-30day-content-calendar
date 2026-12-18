import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "161",
  "slug": "mkt-fanpage-30day-content-calendar",
  "title": "Lập Lịch nội dung Fanpage và đa kênh 30 ngày theo phễu",
  "description": "Xây dựng kế hoạch nội dung (Content Calendar) 30 ngày cho Fanpage Facebook, Instagram, TikTok hoặc Zalo OA được phân bổ cân đối theo các trụ cột nội dung (Content Pillars) và giai đoạn phễu nhận biết - cân nhắc - chuyển đổi.",
  "category": "SEO, Nội dung, Social & Thương hiệu",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Ngành hàng & Mục tiêu tháng",
      "detail": "Sản phẩm trọng tâm tháng này, chương trình khuyến mãi, sự kiện/ngày lễ đặc biệt trong tháng."
    },
    {
      "field": "Kênh triển khai & Tần suất",
      "detail": "Các kênh sử dụng (Fanpage, TikTok, IG, Zalo) và số bài/tuần mong muốn (ví dụ: 4-7 bài/tuần)."
    },
    {
      "field": "Chân dung khách hàng & Insight",
      "detail": "Vấn đề khách hàng quan tâm nhất và khung giờ online phổ biến."
    },
    {
      "field": "Nguồn lực sản xuất",
      "detail": "Khả năng chụp ảnh, quay video ngắn hay chỉ thiết kế đồ họa tĩnh."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Xác định 4 Trụ cột Nội dung (Content Pillars) cốt lõi",
      "actions": [
        "Thiết kế 4 trụ cột cân đối: (1) Giáo dục & Giải pháp (TOFU), (2) Chứng thực & Niềm tin/Case Study (MOFU), (3) Sản phẩm & Ưu đãi chuyển đổi (BOFU), (4) Văn hóa thương hiệu & Tương tác cộng đồng.",
        "Gắn tỷ lệ phân bổ rõ ràng (ví dụ: 40% Giáo dục/Giải trí - 30% Niềm tin/Hậu trường - 20% Bán hàng trực tiếp - 10% Cộng đồng/Mini-game)."
      ]
    },
    {
      "stepTitle": "Xác định Nhịp độ xuất bản và Đa dạng hóa Định dạng (Format Mix)",
      "actions": [
        "Phân bổ các định dạng theo ngày trong tuần: Video ngắn/Reels, Album ảnh/Carousel hướng dẫn, Bài viết chia sẻ sâu (Text + Ảnh thật), Infographic và Bài bán hàng.",
        "Đánh dấu các ngày cao điểm (đầu tháng, ngày đôi, cuối tuần, ngày lễ) để đặt bài trọng tâm hoặc chiến dịch khuyến mãi."
      ]
    },
    {
      "stepTitle": "Lên Ý tưởng chi tiết (Topic & Hook) cho đủ 30 ngày",
      "actions": [
        "Điền chi tiết từng ngày gồm: Ngày đăng, Trụ cột, Phễu, Định dạng, Tiêu đề/Hook mở bài, Thông điệp chính, Gợi ý hình ảnh/video và CTA.",
        "Đảm bảo mạch nội dung có sự liên kết tự nhiên (ví dụ: Thứ 3 nói về sai lầm X -> Thứ 5 đưa case study giải quyết X -> Thứ 6 giới thiệu sản phẩm/ưu đãi)."
      ]
    },
    {
      "stepTitle": "Đồng bộ tái sử dụng nội dung đa kênh (Repurposing)",
      "actions": [
        "Đánh dấu các nội dung trụ cột có thể nhân bản: 1 bài viết dài thành 1 Carousel ảnh trên FB/IG và 1 kịch bản Reels 45s trên TikTok.",
        "Điều chỉnh văn phong và kích thước thiết kế phù hợp từng kênh thay vì đăng y hệt một kiểu."
      ]
    },
    {
      "stepTitle": "Thiết lập Quy trình duyệt bài và Đo lường hiệu quả tuần",
      "actions": [
        "Quy định mốc thời gian hoàn thiện nội dung trước ngày đăng ít nhất 3-5 ngày (Batch Production).",
        "Đặt chỉ số đo lường theo từng tầng phễu: TOFU đo Reach/Save/Share; MOFU đo Comment/Click; BOFU đo Inbox/Đơn hàng."
      ]
    }
  ],
  "rules": [
    "Tỷ lệ Vàng Fanpage bền vững: Tối đa 20-30% bài viết bán hàng trực diện; 70-80% còn lại phải mang lại giá trị thông tin, cảm xúc hoặc bằng chứng xã hội.",
    "Quy tắc Đa dạng Định dạng: Không đăng quá 2 bài cùng một định dạng (ví dụ toàn ảnh đơn thiết kế) liên tiếp nhau trong tuần.",
    "Quy tắc 1 Bài - 1 Mục tiêu: Bài kéo tương tác không ép khách mua ngay; bài bán hàng phải có CTA rõ ràng về Inbox hoặc Link đặt hàng."
  ],
  "pitfalls": [
    "Đăng bài bán hàng liên tục 30 ngày khiến thuật toán giảm hiển thị tự nhiên và khách hàng bỏ theo dõi.",
    "Dùng toàn ảnh stock hoặc ảnh thiết kế đầy chữ khiến người dùng lướt qua vì giống quảng cáo.",
    "Lên lịch nhưng không chừa khoảng trống linh hoạt để bắt các sự kiện/tin tức nóng hợp lý của ngành."
  ],
  "checklist": [
    "Bảng định nghĩa 4 Content Pillars và Tỷ lệ phân bổ theo phễu TOFU/MOFU/BOFU.",
    "Bảng Content Calendar 30 ngày đầy đủ các cột: Ngày, Kênh, Trụ cột, Định dạng, Hook/Chủ đề, Ý tưởng Visual, CTA.",
    "Hướng dẫn tái sử dụng (Repurpose) từ 1 ý tưởng gốc ra 3 định dạng đa kênh.",
    "Bộ chỉ số KPI đánh giá hiệu quả nội dung theo từng tuần."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
