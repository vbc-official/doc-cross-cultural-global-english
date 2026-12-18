#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
