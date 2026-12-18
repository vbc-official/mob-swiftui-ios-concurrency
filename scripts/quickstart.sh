#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="078"
SKILL_SLUG="mob-swiftui-ios-concurrency"
REPO_URL="https://github.com/vbc-official/mob-swiftui-ios-concurrency.git"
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
  printf '  - %s: %s\n' "Minimum iOS Target" "Minimum iOS deployment target (e.g., iOS 16 or iOS 17+) and Swift language mode."
  printf '  - %s: %s\n' "Data & Networking Layer" "URLSession endpoints, Codable models, and SwiftData or Core Data needs."
  printf '  - %s: %s\n' "Navigation Architecture" "NavigationStack path model, sheets, and tab-based coordinator requirements."
  printf '  - %s: %s\n' "Concurrency Constraints" "Strict concurrency checking level (minimal, targeted, or complete)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] @MainActor @Observable view models with explicit ViewState handling."
  printf '%s\n' "2. [ ] Actor-isolated networking and persistence services with cancellation support."
  printf '%s\n' "3. [ ] Typed NavigationStack routing and .task(id:) lifecycle bindings."
  printf '%s\n' "4. [ ] Zero Swift 6 strict concurrency warnings and passing XCTest/Swift Testing suite."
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
