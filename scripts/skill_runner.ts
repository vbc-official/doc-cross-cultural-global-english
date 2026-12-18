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
