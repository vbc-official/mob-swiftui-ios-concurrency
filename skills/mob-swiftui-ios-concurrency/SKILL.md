---
name: mob-swiftui-ios-concurrency
description: >-
  Use when: Developing iOS 17+ features with SwiftUI and @Observable view models. Builds responsive native iOS applications using SwiftUI, Observation framework, Swift Concurrency actors, and cancellation-safe async/await pipelines. Produces: @MainActor @Observable view models with explicit ViewState handling. | Kích hoạt khi cần: Phát triển iOS Native với SwiftUI và Structured Concurrency - Xây dựng ứng dụng iOS native phản hồi nhanh bằng SwiftUI, Observation framework, Swift Concurrency actors và luồng async/await hỗ trợ hủy tác vụ an toàn..
---

# Native iOS Development with SwiftUI and Structured Concurrency (Phát triển iOS Native với SwiftUI và Structured Concurrency)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Mobile, Desktop & Extensions | **Repository:** `vbc-official/mob-swiftui-ios-concurrency`
> **VI Summary:** Xây dựng ứng dụng iOS native phản hồi nhanh bằng SwiftUI, Observation framework, Swift Concurrency actors và luồng async/await hỗ trợ hủy tác vụ an toàn.

## 1. When to Use / Khi nào kích hoạt
- Developing iOS 17+ features with SwiftUI and @Observable view models.
- Replacing legacy completion handlers and Combine chains with async/await and TaskGroup.
- Resolving MainActor data races and Swift 6 strict concurrency compiler warnings.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Isolate all UI state mutations to @MainActor while offloading heavy parsing and I/O to actors or detached tasks.
- Use structured concurrency (.task, async let, withTaskGroup) so tasks cancel automatically with view lifecycles.
- Keep SwiftUI views lightweight value types driven by @Observable models.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Minimum iOS Target** | Minimum iOS deployment target (e.g., iOS 16 or iOS 17+) and Swift language mode. |
| **Data & Networking Layer** | URLSession endpoints, Codable models, and SwiftData or Core Data needs. |
| **Navigation Architecture** | NavigationStack path model, sheets, and tab-based coordinator requirements. |
| **Concurrency Constraints** | Strict concurrency checking level (minimal, targeted, or complete). |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Always check Task.isCancelled or catch CancellationError without surfacing cancellation as a user-facing error.
- Do not perform JSON decoding or image resizing on @MainActor; decode inside actor or background helper functions.
- Avoid Task.detached unless intentionally breaking actor inheritance and priority propagation.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Using ObservableObject with @Published on iOS 17+ where @Observable prevents unnecessary view invalidations.
- [!] Capturing self strongly in long-lived AsyncStream loops without weak references or task cancellation.
- [!] Ignoring Sendable conformance on DTOs passed across actor boundaries.

### Verification Checklist
- [ ] @MainActor @Observable view models with explicit ViewState handling.
- [ ] Actor-isolated networking and persistence services with cancellation support.
- [ ] Typed NavigationStack routing and .task(id:) lifecycle bindings.
- [ ] Zero Swift 6 strict concurrency warnings and passing XCTest/Swift Testing suite.
