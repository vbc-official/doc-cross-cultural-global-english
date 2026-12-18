#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="420"
SKILL_SLUG="doc-cross-cultural-global-english"
REPO_URL="https://github.com/vbc-official/doc-cross-cultural-global-english.git"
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
  printf '  - %s: %s\n' "Source Content" "Draft document, UI copy, email, or announcement to adapt for global readers."
  printf '  - %s: %s\n' "Target Regions / Languages" "Key regions or whether the text will undergo translation/localization."
  printf '  - %s: %s\n' "Terminology Glossary" "Approved product/domain terms that must stay consistent."
  printf '  - %s: %s\n' "Formatting Context" "Channel (Slack, email, help docs, UI) and any character limits."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Adapted Global English text free of idioms, slang, and regional metaphors."
  printf '%s\n' "2. [ ] All dates, times, currencies, and units standardized and unambiguous."
  printf '%s\n' "3. [ ] Consistent terminology enforced across the entire document."
  printf '%s\n' "4. [ ] Phrasal verbs and double negatives simplified for clarity and translation readiness."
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
