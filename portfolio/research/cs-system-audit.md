# EKB → CS: design system audit and evolution

This combines a targeted, read-only CS Figma audit with earlier EKB product evidence. It is not an exhaustive audit, a report of shipped changes, or a WCAG conformance assessment. The original Figma file was not edited.

## CS library findings

| Check | Verified evidence | Recommended next step |
| --- | --- | --- |
| Foundations | Five local collections: `typography` (56), `dimensions-semantic` (43), `color-primitives` (215), `color-semantic` (144) and `dimensions-primitives` (68). Semantic dimensions have Desktop, Tablet and Mobile modes; semantic color has Light and Dark. Primitive collections and typography each have one Value mode. | Preserve the split. Check actual reflow and mode selection in consuming files before claiming responsive or theme coverage. |
| Color bindings | The sampled Primary button binds its fill to `bg/brand/primary/solid/base` (`brand/primary/500` in Light, `brand/primary/400` in Dark). `text/on-brand` aliases `base/white` and `grayscale/950`, respectively. Neither sampled role had Web code syntax set. | P2: verify the existing code mapping and add Web syntax only if it matches the implementation. Check every relevant state and background, not just this pair. |
| Button architecture | The set `163:2772` contains 364 variant components across five axes: size, hierarchy, icon, state and surface; it also exposes a text label and left/right icon toggles. Its set-level description is empty. | P2: add a concise selection rule and a reference to existing guidance if the owner approves. Surface (`Default`/`onBrand`) and state are separate; don't assume every combination is supported. |
| Button loading | For the sampled medium Primary trailing-icon variant on the Default surface, Default is 173 × 40 and Loading is 155 × 40. | P1 candidate, not a defect: verify that the running interface doesn't shift neighboring actions, lose focus, or allow accidental duplicate submission. Severity depends on runtime evidence. |
| Rules | The Rule page records concrete choices for reader-facing versus admin sorting, naming, pagination and number formatting. | Keep those rules as the reference; link the applicable rules from high-use components where discoverability is missing. Validate with designer-labeled tool tasks before claiming an improvement. |

## Current state and evidence

| Evidence | What it establishes | What it does not establish |
| --- | --- | --- |
| Author account | EKB was an existing production design system that Mahdieh co-led. CS came later and used a similar approach. The team added component descriptions to aid AI tools; Mahdieh researched naming and used AI iteratively to review tokens. | The exact change log, library parity, version lineage, AI review transcripts or measured improvement. |
| `journal-list-quick-view.mp4` (~1.1s, 2.9s and 4.6s) and `quick-view.png` | Journal List separates publication timing from availability. Quick View puts schedule context beside the list and links to the editable record. | Whether the preview or labels bind to named library components, and their keyboard, responsive and state contracts. |
| `journal-details.mp4` and `journal-navigation.mp4` | The product walkthrough distinguishes a list preview from the editable record; the navigation before/after is an EKB product decision. | A Figma component change or any AI intervention. |
| `ekb-discovery-featured-2048.webp` | An EKB discovery design contains Arabic and English journal titles in one grid; title lengths and directions vary. | Mirroring, full RTL, responsive variants, reading order or assistive technology behavior. |
| Other files and prior AI feedback | The CS library was inspected via the official Figma MCP. The EKB source library, other CS product files and prior AI review transcripts were not audited. | Library parity, runtime behavior, documentation coverage and the exact impact of historical AI feedback. |

Preserve the established EKB visual identity and the distinction between timing and availability. On access, inventory the existing library and documentation first. Record the collection/component ID, version, current guidance and existing product instances; compare EKB and CS explicitly before proposing any consolidation or new token. Keep already approved descriptions where they answer the review questions.

## Findings and review queue

**Priority** describes the disposition if verified: P0 blocks a core task or creates a critical accessibility/usability barrier; P1 affects frequent or consequential work; P2 is documentation or maintainability; P3 is optional. No P0 library defect is verified. Code checks below are separate from screenshot inspection.

| ID / priority | Evidence and status | Proposed action and impact | Validation / approval |
| --- | --- | --- | --- |
| E1 · P1 | **Verified design distinction**, not a defect: the Journal List shows “Significantly Delayed” under Publish Info and “Enabled” under Status for the same record. Actual component and token names unknown. | Keep publication timing and availability separate in guidance and approved token roles if the library models both. Designers select the right meaning; developers avoid conflating data fields; AI can't substitute by color alone. | Trace one row with both labels from data to Figma binding and rendered output. Confirm text carries meaning independent of color. Owner approval before any library edit. |
| E2 · P2 | **Verified product boundary**, library documentation unverified: the Quick View screenshot links to the record; Details contains editable fields. | Compare the existing descriptions against the check-versus-edit rule. Add a use/don’t-use example only if the rule is absent or ambiguous. Designers and AI get a selection rule; developers get a reference for the transition. | Ask reviewers to choose the correct pattern for checking a delay and editing a record. Verify against the walkthrough and approved component docs. Designer approval before publishing. |
| Q1 · P1 candidate | **Unverified behavior:** a screenshot and a pointer walkthrough do not establish how Quick View opens, closes or handles focus by keyboard. | Classify the actual interaction before requiring modal-specific behavior. Test accessible name, operability, focus visibility/order and restoration as applicable; fix the shared component if an issue is confirmed. | Use keyboard and a screen reader in the running product, at narrow and wide supported widths. Escalate to P0 if a core task is blocked. Designer/engineering approval for behavior changes. |
| Q2 · P1 candidate | **Unverified localization:** EKB cards demonstrate mixed-language content, not full RTL or reflow. | Verify long titles, mixed Arabic/English and numbers, mirroring, truncation and reading/focus order. Document direction-aware behavior before creating another variant. This gives designers and AI reproducible examples and developers layout rules. | Compare real English and Arabic views with the same fixtures at supported widths; check zoom and keyboard order. Owner approval for behavior or component changes. |
| Q3 · P2 candidate | **Unverified architecture:** product media can show visual patterns but not collections, types, aliases, modes or bindings. | Inventory color, type scale, spacing, grid/breakpoints, borders, radius, elevation, iconography and only the themes that exist. Trace a semantic color and a spacing role; record scopes, code mappings and dependency chains. This makes changes traceable without replacing foundations. | Diff read-only exports and check Figma instances against rendered samples. Flag missing aliases, divergent roles and duplicate components only with evidence. Owner approves naming/migration. |
| Q4 · P2 candidate | **Unverified coverage:** existing assets do not establish hover/focus/disabled or error, empty, loading and success states. | Compare approved variants/properties, composition constraints, and screens that exercise the states. Distinguish a missing product behavior from an undocumented behavior; only add a variant when a documented use requires it. | Capture existing use cases first, then test each applicable state and role at WCAG 2.2 AA criteria where relevant. Designer/engineering approval for behavior changes. |
| Q5 · P3 | **Optional proposal:** a machine-readable view could duplicate the existing component documentation if maintained separately. | Consider a generated index of approved component IDs, names, descriptions and state references only after the pilot proves a need. Designers maintain one source; developers and tools consume the same version. | Compare indexed data to the actual library revision; reject stale or unresolvable links. Owner approval before introducing tooling. |

## Documentation pilot

Use the following fields on an existing component record, not a second hand-maintained library: stable ID, version, owner, description, use / don’t use, anatomy, approved variants and properties, states, dependencies and tokens, responsive behavior, LTR/RTL, accessibility, examples and source links. Leave unverifiable fields marked **unverified** rather than filling them with generic defaults.

| Pattern observed in EKB | Draft description and usage guidance | Verify before publishing |
| --- | --- | --- |
| Quick View | Read-only journal preview next to Journal List. Use it to inspect issue timing without leaving the list. Show the next issue period, last issue, delayed-issue count and frequency in Publish Info; route record edits to Journal Details. Don’t move record editing into the preview. | Actual component ID, required/optional slots, interaction type, states, widths and behavior in RTL and with keyboard. |
| Publication timing and journal availability labels | Timing answers whether an issue is delayed; availability answers whether a journal is enabled. Keep the two signals in their own fields. Don’t infer one from the other or choose a token because the current color looks similar. | Vocabulary and data mapping, component properties, semantic aliases, non-color cues, rendered contrast and handling of missing data. |
| Featured Journals card pattern | A preview that helps a reader compare titles before opening a journal page. Show the journal identity and available summary information; don’t turn the card into a replacement for the journal homepage. The existing example contains Arabic and English titles. | Actual required metadata, link semantics, variants, reading order, long-title behavior, direction, breakpoints and empty / loading cases where applicable. |

**Visual boards:** the portfolio page uses a real CS Button crop, an interactive view of five Figma state crops, a diagram using verified aliases and a proposed AI review flow. EKB product media remain in the EKB case studies. Further evidence should pair actual responsive and LTR/RTL instances with matching runtime screens. Record before/after pairs only for verified library changes; do not reconstruct missing values or variants from screenshots.

## AI review protocol

1. Provide the screen, intended user task, viewport, language/direction, the exact approved library version and readable component/token references. Mask any sensitive data before passing it to a tool.
2. Ask the tool to inventory likely UI patterns, then check only against provided specifications. Classify each observation as **system violation**, **optional UX improvement** or **needs evidence**. Never use visual similarity alone as proof of a binding or state. If keyboard behavior is not visible in the evidence, ask for a runtime check.
3. Use this review record: `issue · evidence (frame, rule or binding) · severity / provisional priority · affected component or token · correction using an approved pattern · designer approval required? · verification status`. Missing evidence means **not verified** even if the proposed check is high-priority.
4. Human review: confirm or dismiss each item with the source spec and runtime where appropriate; log the reason and route accepted changes through the component owner. The tool has no publish permission.

**Example record (proposed, not a historical AI finding):** Quick View keyboard behavior cannot be assessed from the pointer demo; evidence is the `journal-list-quick-view.mp4` walkthrough plus absence of runtime keyboard evidence; P1 candidate, not confirmed; affected pattern is Quick View (library ID unknown); verify open/close, focus and accessible name against the approved interaction; designer approval is required for any correction.

**Pilot evaluation:** create a designer-labeled set of anonymized screens with known violations, valid uses and deliberately missing context. Run the same review with and without the usage guidance at a fixed library version. Compare verified findings, false positives, missed issues and appropriate abstentions. Review failures before expanding; no results are assumed here.

## Governance and roadmap

| Order | Gate and deliverable |
| --- | --- |
| 1 · Baseline | Secure approved read-only access to EKB and CS, previous feedback, product recordings and any token exports. Identify owners, record evidence, diff existing documentation, and escalate any confirmed P0 issue before expanding scope. |
| 2 · Pilot | Trace Quick View and the two status roles to their implementation; validate keyboard/contrast and a multilingual journal pattern. Review draft guidance against the existing library; keep the approved name where it already works. |
| 3 · Publish only after approval | Component owner reviews intent and naming; engineering reviews behavior and mapping where relevant; designer signs off on the QA evidence. Keep visual and technical changes in a proposal copy until approval. Record reason, affected IDs, migration notes and compatibility in the change log. |
| 4 · Maintain | Use a proposed patch/minor/major convention for documentation fixes, backward-compatible additions and breaking changes. Deprecate with a replacement and migration window before removal. Re-check dependent screens and AI fixtures on release; schedule review of stale guidance and unresolved AI suggestions. |

Contribution path: **proposal → source evidence → review → regression checks → explicit owner approval → versioned release**. Prefer extending a verified pattern over introducing a competing one. An AI-generated proposal follows the same review path as any other contribution.
