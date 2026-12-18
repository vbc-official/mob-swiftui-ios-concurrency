#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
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
