# Native iOS Development with SwiftUI and Structured Concurrency (Phát triển iOS Native với SwiftUI và Structured Concurrency)

> **Category / Danh mục:** Mobile, Desktop & Extensions | **Repository:** `vbc-official/mob-swiftui-ios-concurrency` | **License:** MIT

- **EN:** Builds responsive native iOS applications using SwiftUI, Observation framework, Swift Concurrency actors, and cancellation-safe async/await pipelines.
- **VI:** **Phát triển iOS Native với SwiftUI và Structured Concurrency** - Xây dựng ứng dụng iOS native phản hồi nhanh bằng SwiftUI, Observation framework, Swift Concurrency actors và luồng async/await hỗ trợ hủy tác vụ an toàn.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Native iOS Development with SwiftUI and Structured Concurrency** (**Phát triển iOS Native với SwiftUI và Structured Concurrency**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Developing iOS 17+ features with SwiftUI and @Observable view models.
- Replacing legacy completion handlers and Combine chains with async/await and TaskGroup.
- Resolving MainActor data races and Swift 6 strict concurrency compiler warnings.

**Sample Prompts (EN / VI):**
- *"Use `mob-swiftui-ios-concurrency` to execute Native iOS Development with SwiftUI and Structured Concurrency for my current project."*
- *"Áp dụng skill `mob-swiftui-ios-concurrency` (Phát triển iOS Native với SwiftUI và Structured Concurrency) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Native iOS Development with SwiftUI and Structured Concurrency."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Isolate all UI state mutations to @MainActor while offloading heavy parsing and I/O to actors or detached tasks.
- Use structured concurrency (.task, async let, withTaskGroup) so tasks cancel automatically with view lifecycles.
- Keep SwiftUI views lightweight value types driven by @Observable models.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Minimum iOS Target** | Minimum iOS deployment target (e.g., iOS 16 or iOS 17+) and Swift language mode. |
| **Data & Networking Layer** | URLSession endpoints, Codable models, and SwiftData or Core Data needs. |
| **Navigation Architecture** | NavigationStack path model, sheets, and tab-based coordinator requirements. |
| **Concurrency Constraints** | Strict concurrency checking level (minimal, targeted, or complete). |

**Sample JSON Payload (`input.json`):**
```json
{
  "Minimum iOS Target": "<Minimum iOS deployment target (e.g., iOS 16 or i>",
  "Data & Networking Layer": "<URLSession endpoints, Codable models, and SwiftD>",
  "Navigation Architecture": "<NavigationStack path model, sheets, and tab-base>",
  "Concurrency Constraints": "<Strict concurrency checking level (minimal, targ>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Design @Observable State Models
  - Annotate view models with @MainActor @Observable and expose explicit ViewState enums.
  - Inject protocol-backed service dependencies via initializers or SwiftUI Environment.

### Step 2: Build Actor-Isolated Services
  - Implement network and cache coordinators as Swift actors to guarantee Sendable thread safety.
  - Use URLSession async/await APIs with explicit timeout, retry, and CancellationError handling.

### Step 3: Bind Lifecycle-Aware Tasks in Views
  - Use .task(id:) modifiers in SwiftUI so async work starts on appear and cancels on disappear or ID change.
  - Coordinate parallel requests with async let or withThrowingTaskGroup instead of nested Tasks.

### Step 4: Implement Typed NavigationStack Routing
  - Define a Hashable Route enum and manage NavigationPath inside a dedicated router object.
  - Handle deep links by mapping URLs into typed Route arrays.

### Step 5: Verify Thread Safety and Memory Behavior
  - Enable Strict Concurrency Checking = Complete and resolve all Sendable warnings.
  - Profile view body re-evaluations and retain cycles with Instruments.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Always check Task.isCancelled or catch CancellationError without surfacing cancellation as a user-facing error.
- Do not perform JSON decoding or image resizing on @MainActor; decode inside actor or background helper functions.
- Avoid Task.detached unless intentionally breaking actor inheritance and priority propagation.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Using ObservableObject with @Published on iOS 17+ where @Observable prevents unnecessary view invalidations.
- [!] Capturing self strongly in long-lived AsyncStream loops without weak references or task cancellation.
- [!] Ignoring Sendable conformance on DTOs passed across actor boundaries.

### Verification Checklist
- [ ] @MainActor @Observable view models with explicit ViewState handling.
- [ ] Actor-isolated networking and persistence services with cancellation support.
- [ ] Typed NavigationStack routing and .task(id:) lifecycle bindings.
- [ ] Zero Swift 6 strict concurrency warnings and passing XCTest/Swift Testing suite.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/mob-swiftui-ios-concurrency.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\mob-swiftui-ios-concurrency` (Windows) or `~/.gemini/config/plugins/mob-swiftui-ios-concurrency` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/mob-swiftui-ios-concurrency/` into `.agents/skills/mob-swiftui-ios-concurrency` or `.claude/skills/mob-swiftui-ios-concurrency`.

### Repository Layout / Cấu trúc tệp
```text
mob-swiftui-ios-concurrency/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/mob-swiftui-ios-concurrency/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
