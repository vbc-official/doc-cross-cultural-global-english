# Writing Clear Global English for Distributed International Teams (Viết Global English rõ ràng cho đội ngũ quốc tế phân tán)

> **Category / Danh mục:** Technical & Business Writing | **Repository:** `vbc-official/doc-cross-cultural-global-english` | **License:** MIT

- **EN:** Adapts internal docs, product copy, and team communications into clear Global English that is immediately understood by non-native speakers and distributed international teams.
- **VI:** **Viết Global English rõ ràng cho đội ngũ quốc tế phân tán** - Chuyển đổi tài liệu nội bộ, nội dung sản phẩm và giao tiếp nhóm sang Global English chuẩn mực để nhân sự không phải bản ngữ và đội ngũ quốc tế hiểu ngay lập tức.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Writing Clear Global English for Distributed International Teams** (**Viết Global English rõ ràng cho đội ngũ quốc tế phân tán**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Writing company-wide announcements, product UI microcopy, or documentation for global users and distributed teams.
- Auditing US/UK-centric drafts packed with sports metaphors, idioms, or culturally specific humor.
- Preparing content that will later be localized or machine-translated into multiple languages.

**Sample Prompts (EN / VI):**
- *"Use `doc-cross-cultural-global-english` to execute Writing Clear Global English for Distributed International Teams for my current project."*
- *"Áp dụng skill `doc-cross-cultural-global-english` (Viết Global English rõ ràng cho đội ngũ quốc tế phân tán) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Writing Clear Global English for Distributed International Teams."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Literal clarity over cleverness: idioms, slang, and regional metaphors fail across cultures and break translation.
- Unambiguous dates, times, and numbers: never use ambiguous numeric dates (`04/05/2026`) or un-zoned times (`3pm`).
- Consistent terminology: always use one name for one concept rather than rotating synonyms for 'style'.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Source Content** | Draft document, UI copy, email, or announcement to adapt for global readers. |
| **Target Regions / Languages** | Key regions or whether the text will undergo translation/localization. |
| **Terminology Glossary** | Approved product/domain terms that must stay consistent. |
| **Formatting Context** | Channel (Slack, email, help docs, UI) and any character limits. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Source Content": "<Draft document, UI copy, email, or announcement >",
  "Target Regions / Languages": "<Key regions or whether the text will undergo tra>",
  "Terminology Glossary": "<Approved product/domain terms that must stay con>",
  "Formatting Context": "<Channel (Slack, email, help docs, UI) and any ch>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Strip Idioms, Slang, and Regional Metaphors
  - Replace culturally bound idioms ('hit it out of the park', 'ballpark figure', 'boil the ocean', 'table this') with direct literal equivalents ('exceed target', 'rough estimate', 'postpone').
  - Remove regional pop-culture references, puns, and sarcastic humor that can be misread.

### Step 2: Standardize Dates, Times, Currencies, and Units
  - Convert ambiguous dates (`03/04/26`) to ISO (`2026-03-04`) or spelled-out month (`March 4, 2026`).
  - Attach explicit timezones (`14:00 UTC` / `9:00 AM ET`) and currency codes (`USD $50`, `EUR 50`) everywhere.

### Step 3: Simplify Phrasal Verbs and Complex Negatives
  - Swap ambiguous phrasal verbs ('put off', 'call off', 'run into') for single-word verbs ('delay', 'cancel', 'encounter').
  - Rewrite double negatives ('not uncommon', 'cannot fail to') into direct positive statements.

### Step 4: Enforce One-Term-One-Concept Consistency
  - Pick one canonical term for each feature or action (e.g., always 'Workspace', never alternating with 'Organization' or 'Account').
  - Spell out acronyms on first use and avoid Latin abbreviations (`e.g.`, `i.e.`, `etc.`) in UI/user-facing text ('for example', 'that is').

### Step 5: Check Localization Readiness
  - Avoid concatenated sentence fragments that assume English word order.
  - Flag any remaining text that may expand 30-40% in length when translated (for UI buttons/labels).

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Date Standard: Always use `YYYY-MM-DD` or `Month DD, YYYY` (never `MM/DD/YY` or `DD/MM/YY`).
- Time Standard: Always include timezone (`15:00 UTC`) or 24-hour/AM-PM clarity.
- Idiom-Free Check: If a non-native speaker cannot understand a phrase by looking up each word literally, rewrite it.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Using US sports idioms ('home run', 'Monday morning quarterback', 'move the goalposts') in global company memos.
- [!] Writing 'table the proposal' (which means 'postpone' in US English and 'put on the agenda' in UK English).
- [!] Listing '$100' without specifying USD, CAD, or AUD for international teams.

### Verification Checklist
- [ ] Adapted Global English text free of idioms, slang, and regional metaphors.
- [ ] All dates, times, currencies, and units standardized and unambiguous.
- [ ] Consistent terminology enforced across the entire document.
- [ ] Phrasal verbs and double negatives simplified for clarity and translation readiness.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/doc-cross-cultural-global-english.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\doc-cross-cultural-global-english` (Windows) or `~/.gemini/config/plugins/doc-cross-cultural-global-english` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/doc-cross-cultural-global-english/` into `.agents/skills/doc-cross-cultural-global-english` or `.claude/skills/doc-cross-cultural-global-english`.

### Repository Layout / Cấu trúc tệp
```text
doc-cross-cultural-global-english/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/doc-cross-cultural-global-english/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
