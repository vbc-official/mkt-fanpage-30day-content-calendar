#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="161"
SKILL_SLUG="mkt-fanpage-30day-content-calendar"
REPO_URL="https://github.com/vbc-official/mkt-fanpage-30day-content-calendar.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Ngành hàng & Mục tiêu tháng" "Sản phẩm trọng tâm tháng này, chương trình khuyến mãi, sự kiện/ngày lễ đặc biệt trong tháng."
  printf '  - %s: %s\n' "Kênh triển khai & Tần suất" "Các kênh sử dụng (Fanpage, TikTok, IG, Zalo) và số bài/tuần mong muốn (ví dụ: 4-7 bài/tuần)."
  printf '  - %s: %s\n' "Chân dung khách hàng & Insight" "Vấn đề khách hàng quan tâm nhất và khung giờ online phổ biến."
  printf '  - %s: %s\n' "Nguồn lực sản xuất" "Khả năng chụp ảnh, quay video ngắn hay chỉ thiết kế đồ họa tĩnh."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bảng định nghĩa 4 Content Pillars và Tỷ lệ phân bổ theo phễu TOFU/MOFU/BOFU."
  printf '%s\n' "2. [ ] Bảng Content Calendar 30 ngày đầy đủ các cột: Ngày, Kênh, Trụ cột, Định dạng, Hook/Chủ đề, Ý tưởng Visual, CTA."
  printf '%s\n' "3. [ ] Hướng dẫn tái sử dụng (Repurpose) từ 1 ý tưởng gốc ra 3 định dạng đa kênh."
  printf '%s\n' "4. [ ] Bộ chỉ số KPI đánh giá hiệu quả nội dung theo từng tuần."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
