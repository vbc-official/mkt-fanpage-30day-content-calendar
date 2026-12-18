# Lập Lịch nội dung Fanpage và đa kênh 30 ngày theo phễu

> **Nhóm chuyên môn:** SEO, Nội dung, Social & Thương hiệu | **Kho độc lập:** `vbc-official/mkt-fanpage-30day-content-calendar` | **Giấy phép:** MIT

Xây dựng kế hoạch nội dung (Content Calendar) 30 ngày cho Fanpage Facebook, Instagram, TikTok hoặc Zalo OA được phân bổ cân đối theo các trụ cột nội dung (Content Pillars) và giai đoạn phễu nhận biết - cân nhắc - chuyển đổi.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Lập Lịch nội dung Fanpage và đa kênh 30 ngày theo phễu** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Doanh nghiệp cần lịch đăng bài bài bản cho cả tháng để đội ngũ thiết kế và viết bài chủ động sản xuất trước.
- Fanpage đăng bài cảm tính, toàn bài bán hàng gây nhàm chán hoặc chỉ đăng bài tương tác vu vơ mà không ra đơn.
- Cần đồng bộ thông điệp chiến dịch tháng (lễ tết, khuyến mãi, ra mắt sản phẩm) trên nhiều kênh cùng lúc.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `mkt-fanpage-30day-content-calendar` để thực hiện: Lập Lịch nội dung Fanpage và đa kênh 30 ngày theo phễu."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Lập Lịch nội dung Fanpage và đa kênh 30 ngày theo phễu."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Lập Lịch nội dung Fanpage và đa kênh 30 ngày theo phễu."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Mô hình Phễu tiếp thị 3 tầng: TOFU (Nhận biết/Giải trí/Giáo dục) - MOFU (Xây niềm tin/Giải pháp) - BOFU (Chuyển đổi/Ưu đãi).
- Quy tắc phân bổ nội dung 40-30-20-10 (hoặc 70-20-10) cân bằng giữa giá trị cho người đọc và bán hàng.
- Thuật toán phân phối tự nhiên (Organic Reach) của Facebook/Meta ưu tiên định dạng Reels, Carousel, ảnh thực tế và thảo luận có chiều sâu.

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Ngành hàng & Mục tiêu tháng** | Sản phẩm trọng tâm tháng này, chương trình khuyến mãi, sự kiện/ngày lễ đặc biệt trong tháng. |
| **Kênh triển khai & Tần suất** | Các kênh sử dụng (Fanpage, TikTok, IG, Zalo) và số bài/tuần mong muốn (ví dụ: 4-7 bài/tuần). |
| **Chân dung khách hàng & Insight** | Vấn đề khách hàng quan tâm nhất và khung giờ online phổ biến. |
| **Nguồn lực sản xuất** | Khả năng chụp ảnh, quay video ngắn hay chỉ thiết kế đồ họa tĩnh. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Ngành hàng & Mục tiêu tháng": "<Sản phẩm trọng tâm tháng này, chương trình khuyế>",
  "Kênh triển khai & Tần suất": "<Các kênh sử dụng (Fanpage, TikTok, IG, Zalo) và >",
  "Chân dung khách hàng & Insight": "<Vấn đề khách hàng quan tâm nhất và khung giờ onl>",
  "Nguồn lực sản xuất": "<Khả năng chụp ảnh, quay video ngắn hay chỉ thiết>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Xác định 4 Trụ cột Nội dung (Content Pillars) cốt lõi
  - Thiết kế 4 trụ cột cân đối: (1) Giáo dục & Giải pháp (TOFU), (2) Chứng thực & Niềm tin/Case Study (MOFU), (3) Sản phẩm & Ưu đãi chuyển đổi (BOFU), (4) Văn hóa thương hiệu & Tương tác cộng đồng.
  - Gắn tỷ lệ phân bổ rõ ràng (ví dụ: 40% Giáo dục/Giải trí - 30% Niềm tin/Hậu trường - 20% Bán hàng trực tiếp - 10% Cộng đồng/Mini-game).

### Bước 2: Xác định Nhịp độ xuất bản và Đa dạng hóa Định dạng (Format Mix)
  - Phân bổ các định dạng theo ngày trong tuần: Video ngắn/Reels, Album ảnh/Carousel hướng dẫn, Bài viết chia sẻ sâu (Text + Ảnh thật), Infographic và Bài bán hàng.
  - Đánh dấu các ngày cao điểm (đầu tháng, ngày đôi, cuối tuần, ngày lễ) để đặt bài trọng tâm hoặc chiến dịch khuyến mãi.

### Bước 3: Lên Ý tưởng chi tiết (Topic & Hook) cho đủ 30 ngày
  - Điền chi tiết từng ngày gồm: Ngày đăng, Trụ cột, Phễu, Định dạng, Tiêu đề/Hook mở bài, Thông điệp chính, Gợi ý hình ảnh/video và CTA.
  - Đảm bảo mạch nội dung có sự liên kết tự nhiên (ví dụ: Thứ 3 nói về sai lầm X -> Thứ 5 đưa case study giải quyết X -> Thứ 6 giới thiệu sản phẩm/ưu đãi).

### Bước 4: Đồng bộ tái sử dụng nội dung đa kênh (Repurposing)
  - Đánh dấu các nội dung trụ cột có thể nhân bản: 1 bài viết dài thành 1 Carousel ảnh trên FB/IG và 1 kịch bản Reels 45s trên TikTok.
  - Điều chỉnh văn phong và kích thước thiết kế phù hợp từng kênh thay vì đăng y hệt một kiểu.

### Bước 5: Thiết lập Quy trình duyệt bài và Đo lường hiệu quả tuần
  - Quy định mốc thời gian hoàn thiện nội dung trước ngày đăng ít nhất 3-5 ngày (Batch Production).
  - Đặt chỉ số đo lường theo từng tầng phễu: TOFU đo Reach/Save/Share; MOFU đo Comment/Click; BOFU đo Inbox/Đơn hàng.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Tỷ lệ Vàng Fanpage bền vững: Tối đa 20-30% bài viết bán hàng trực diện; 70-80% còn lại phải mang lại giá trị thông tin, cảm xúc hoặc bằng chứng xã hội.
- Quy tắc Đa dạng Định dạng: Không đăng quá 2 bài cùng một định dạng (ví dụ toàn ảnh đơn thiết kế) liên tiếp nhau trong tuần.
- Quy tắc 1 Bài - 1 Mục tiêu: Bài kéo tương tác không ép khách mua ngay; bài bán hàng phải có CTA rõ ràng về Inbox hoặc Link đặt hàng.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Đăng bài bán hàng liên tục 30 ngày khiến thuật toán giảm hiển thị tự nhiên và khách hàng bỏ theo dõi.
- [!] Dùng toàn ảnh stock hoặc ảnh thiết kế đầy chữ khiến người dùng lướt qua vì giống quảng cáo.
- [!] Lên lịch nhưng không chừa khoảng trống linh hoạt để bắt các sự kiện/tin tức nóng hợp lý của ngành.

### Checklist đầu ra bắt buộc
- [ ] Bảng định nghĩa 4 Content Pillars và Tỷ lệ phân bổ theo phễu TOFU/MOFU/BOFU.
- [ ] Bảng Content Calendar 30 ngày đầy đủ các cột: Ngày, Kênh, Trụ cột, Định dạng, Hook/Chủ đề, Ý tưởng Visual, CTA.
- [ ] Hướng dẫn tái sử dụng (Repurpose) từ 1 ý tưởng gốc ra 3 định dạng đa kênh.
- [ ] Bộ chỉ số KPI đánh giá hiệu quả nội dung theo từng tuần.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/mkt-fanpage-30day-content-calendar.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\mkt-fanpage-30day-content-calendar` (Windows) hoặc `~/.gemini/config/plugins/mkt-fanpage-30day-content-calendar` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/mkt-fanpage-30day-content-calendar/` vào `.agents/skills/mkt-fanpage-30day-content-calendar` hoặc `.claude/skills/mkt-fanpage-30day-content-calendar`.

### Cấu trúc tệp trong Repository
```text
mkt-fanpage-30day-content-calendar/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/mkt-fanpage-30day-content-calendar/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
