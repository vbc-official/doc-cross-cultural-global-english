#!/usr/bin/env python3
"""Python runner and input validator for doc-cross-cultural-global-english."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "420",
  "slug": "doc-cross-cultural-global-english",
  "title": "Writing Clear Global English for Distributed International Teams",
  "description": "Adapts internal docs, product copy, and team communications into clear Global English that is immediately understood by non-native speakers and distributed international teams.",
  "category": "Technical & Business Writing",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Source Content",
      "detail": "Draft document, UI copy, email, or announcement to adapt for global readers."
    },
    {
      "field": "Target Regions / Languages",
      "detail": "Key regions or whether the text will undergo translation/localization."
    },
    {
      "field": "Terminology Glossary",
      "detail": "Approved product/domain terms that must stay consistent."
    },
    {
      "field": "Formatting Context",
      "detail": "Channel (Slack, email, help docs, UI) and any character limits."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Strip Idioms, Slang, and Regional Metaphors",
      "actions": [
        "Replace culturally bound idioms ('hit it out of the park', 'ballpark figure', 'boil the ocean', 'table this') with direct literal equivalents ('exceed target', 'rough estimate', 'postpone').",
        "Remove regional pop-culture references, puns, and sarcastic humor that can be misread."
      ]
    },
    {
      "stepTitle": "Standardize Dates, Times, Currencies, and Units",
      "actions": [
        "Convert ambiguous dates (`03/04/26`) to ISO (`2026-03-04`) or spelled-out month (`March 4, 2026`).",
        "Attach explicit timezones (`14:00 UTC` / `9:00 AM ET`) and currency codes (`USD $50`, `EUR 50`) everywhere."
      ]
    },
    {
      "stepTitle": "Simplify Phrasal Verbs and Complex Negatives",
      "actions": [
        "Swap ambiguous phrasal verbs ('put off', 'call off', 'run into') for single-word verbs ('delay', 'cancel', 'encounter').",
        "Rewrite double negatives ('not uncommon', 'cannot fail to') into direct positive statements."
      ]
    },
    {
      "stepTitle": "Enforce One-Term-One-Concept Consistency",
      "actions": [
        "Pick one canonical term for each feature or action (e.g., always 'Workspace', never alternating with 'Organization' or 'Account').",
        "Spell out acronyms on first use and avoid Latin abbreviations (`e.g.`, `i.e.`, `etc.`) in UI/user-facing text ('for example', 'that is')."
      ]
    },
    {
      "stepTitle": "Check Localization Readiness",
      "actions": [
        "Avoid concatenated sentence fragments that assume English word order.",
        "Flag any remaining text that may expand 30-40% in length when translated (for UI buttons/labels)."
      ]
    }
  ],
  "rules": [
    "Date Standard: Always use `YYYY-MM-DD` or `Month DD, YYYY` (never `MM/DD/YY` or `DD/MM/YY`).",
    "Time Standard: Always include timezone (`15:00 UTC`) or 24-hour/AM-PM clarity.",
    "Idiom-Free Check: If a non-native speaker cannot understand a phrase by looking up each word literally, rewrite it."
  ],
  "pitfalls": [
    "Using US sports idioms ('home run', 'Monday morning quarterback', 'move the goalposts') in global company memos.",
    "Writing 'table the proposal' (which means 'postpone' in US English and 'put on the agenda' in UK English).",
    "Listing '$100' without specifying USD, CAD, or AUD for international teams."
  ],
  "checklist": [
    "Adapted Global English text free of idioms, slang, and regional metaphors.",
    "All dates, times, currencies, and units standardized and unambiguous.",
    "Consistent terminology enforced across the entire document.",
    "Phrasal verbs and double negatives simplified for clarity and translation readiness."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
