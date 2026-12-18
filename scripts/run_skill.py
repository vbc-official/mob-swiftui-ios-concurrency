#!/usr/bin/env python3
"""Python runner and input validator for mob-swiftui-ios-concurrency."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
