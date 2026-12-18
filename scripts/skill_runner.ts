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
  "id": "078",
  "slug": "mob-swiftui-ios-concurrency",
  "title": "Native iOS Development with SwiftUI and Structured Concurrency",
  "description": "Builds responsive native iOS applications using SwiftUI, Observation framework, Swift Concurrency actors, and cancellation-safe async/await pipelines.",
  "category": "Mobile, Desktop & Extensions",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Minimum iOS Target",
      "detail": "Minimum iOS deployment target (e.g., iOS 16 or iOS 17+) and Swift language mode."
    },
    {
      "field": "Data & Networking Layer",
      "detail": "URLSession endpoints, Codable models, and SwiftData or Core Data needs."
    },
    {
      "field": "Navigation Architecture",
      "detail": "NavigationStack path model, sheets, and tab-based coordinator requirements."
    },
    {
      "field": "Concurrency Constraints",
      "detail": "Strict concurrency checking level (minimal, targeted, or complete)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Design @Observable State Models",
      "actions": [
        "Annotate view models with @MainActor @Observable and expose explicit ViewState enums.",
        "Inject protocol-backed service dependencies via initializers or SwiftUI Environment."
      ]
    },
    {
      "stepTitle": "Build Actor-Isolated Services",
      "actions": [
        "Implement network and cache coordinators as Swift actors to guarantee Sendable thread safety.",
        "Use URLSession async/await APIs with explicit timeout, retry, and CancellationError handling."
      ]
    },
    {
      "stepTitle": "Bind Lifecycle-Aware Tasks in Views",
      "actions": [
        "Use .task(id:) modifiers in SwiftUI so async work starts on appear and cancels on disappear or ID change.",
        "Coordinate parallel requests with async let or withThrowingTaskGroup instead of nested Tasks."
      ]
    },
    {
      "stepTitle": "Implement Typed NavigationStack Routing",
      "actions": [
        "Define a Hashable Route enum and manage NavigationPath inside a dedicated router object.",
        "Handle deep links by mapping URLs into typed Route arrays."
      ]
    },
    {
      "stepTitle": "Verify Thread Safety and Memory Behavior",
      "actions": [
        "Enable Strict Concurrency Checking = Complete and resolve all Sendable warnings.",
        "Profile view body re-evaluations and retain cycles with Instruments."
      ]
    }
  ],
  "rules": [
    "Always check Task.isCancelled or catch CancellationError without surfacing cancellation as a user-facing error.",
    "Do not perform JSON decoding or image resizing on @MainActor; decode inside actor or background helper functions.",
    "Avoid Task.detached unless intentionally breaking actor inheritance and priority propagation."
  ],
  "pitfalls": [
    "Using ObservableObject with @Published on iOS 17+ where @Observable prevents unnecessary view invalidations.",
    "Capturing self strongly in long-lived AsyncStream loops without weak references or task cancellation.",
    "Ignoring Sendable conformance on DTOs passed across actor boundaries."
  ],
  "checklist": [
    "@MainActor @Observable view models with explicit ViewState handling.",
    "Actor-isolated networking and persistence services with cancellation support.",
    "Typed NavigationStack routing and .task(id:) lifecycle bindings.",
    "Zero Swift 6 strict concurrency warnings and passing XCTest/Swift Testing suite."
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
