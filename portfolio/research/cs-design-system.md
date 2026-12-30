# CS Design System — portfolio research and evidence

This review informed the portfolio draft. It is not a record of what Mahdieh researched during the original project, except where explicitly noted.

## Portfolio case studies

| Case study | Narrative and visuals | Technical depth and senior hiring signal |
| --- | --- | --- |
| [Pavel Bukengolts — Enterprise Design System for Global Scale](https://pavel.ux.business/work/enterprise-design-system/) | Leads with scope and ownership, then makes platform decisions visible through cross-brand production screens and labeled reconstructions. | Shows what was shared versus themed, how the coded system connected to AEM, and how rollout and vendor governance were staged. Separates portfolio-wide scope from pilot results. |
| [Ryan Breault — JCPenney Lincoln Design System](https://ryanbreaultdesign.com/work-jcp.html) | Uses an inventory of live buttons to show fragmentation before introducing library and contribution diagrams. | Responsive templates and component documentation make the system tangible; the transition from sole maintainer to shared contribution shows leadership. Clearly says the coded library was not built. |
| [William Huynh — Thrive Design System](https://williamnhuynh.com/thrive-design-system.html) | Connects a screen audit and inconsistent-menu screenshots to fixes and final product screens. | Specifies focus and accessible name fixes and how tokens map to code. Labels savings as estimates instead of presenting them as measurement. |
| [Danny Cheung — Credit Suisse Wealth Management Design System](https://www.dannyckm.com/works/credit-suisse-design-system) | Starts with stakeholder needs, then pairs a roadmap with an accordion component deep dive. | Traces base, purpose and component tokens alongside Figma variants and accessibility criteria; adoption is distinguished from efficiency. |
| [Kevin Quiec — Uizard Alchemy](https://kevin-quiec.fr/project/uizard-designsystem) | A preview gallery leads into the specific problem that light and dark greys could not simply be inverted. | Explains naming tokens by use and how designers in multiple squads could contribute while keeping review ownership explicit. |
| [Adham Dannaway — William Hill Lean Design System](https://www.adhamdannaway.com/portfolio/creating-a-lean-design-system) | Uses the absence of a dedicated team as a constraint; a button audit and composed screens show the work. | Old-to-new mapping and incremental replacement show migration judgment. A planned coded system is distinguished from the delivered library. |

For CS, lead with actual ownership and one specific decision, not a generic process timeline. The updated case study uses a genuine CS Button set and a verified alias trace. The [follow-up audit](cs-system-audit.md) separates CS library findings, EKB product context and pending runtime checks.

## Architecture benchmark

| Reference | What the reference documents | What to verify in CS |
| --- | --- | --- |
| [Untitled UI — Figma color styles](https://www.untitledui.com/components/color-styles) | Raw palette and purpose-based text, background, border and foreground variables, with light and dark values. This was an original project reference. | Compare actual names by function, noting where any themes differ in intent rather than just value. |
| [Adobe Spectrum — Design tokens](https://spectrum.adobe.com/page/design-tokens) | Global, alias and component-specific roles; prefers semantic tokens where applicable. | Trace the layers and ask which component-level overrides justify an additional token. |
| [IBM Carbon — Color tokens](https://www.carbondesignsystem.com/building-blocks/foundations/color/tokens) | Shared roles remain stable across themes; component tokens are separated from core ones. | Check whether a role still means the same thing across modes and where component-specific values diverge. |
| [Atlassian — Design tokens explained](https://atlassian.design/foundations/tokens/design-tokens) | Names communicate foundation, property and modifier; matching current values do not imply matching intent. | Look for names that hide the property or state, or for multiple names doing the same job. |
| [Figma — Collections and variables](https://help.figma.com/hc/en-us/articles/15145852043927-Create-and-manage-variables-and-collections), [modes](https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables) and [Dev Mode](https://help.figma.com/hc/en-us/articles/27882809912471-Variables-in-Dev-Mode) | Same-type aliases, scopes, code syntax, per-mode values, inheritance and Dev Mode alias tracing. | Inspect collections and modes, trace aliases to their resolved values, and check whether code expressions or export data match the Figma bindings. |

## Evidence status

- **Author-provided:** EKB’s production design system and the later CS evolution; research on token naming and structure (including YouTube and established systems); Untitled UI as a reference; AI-oriented component descriptions; iterative AI review and feedback.
- **Verified in CS Figma:** local collections and modes, sampled color alias chains, Button properties and states, and examples from the Rule page.
- **New for the portfolio:** a curated crop of the Button set, a variant explorer using actual CS exports, an alias diagram, and a proposed AI review workflow.
- **Still open:** related product files, EKB–CS library parity, actual runtime accessibility and localization, and AI review outcomes. No original Figma file was modified.

## Input field and token examples

- Mahdieh described studying Untitled UI’s React buttons and Figma styles, adapting these to CS and using shadcn/ui as the implementation starting point. The portfolio demo illustrates the design decisions. It does not establish how any specific production form behaves.
- On the [Inputs page](https://www.figma.com/design/Yx9bCVc9J9AzAHLVqKo3B3/CS-Design-System?node-id=126-2), the base set `135:7873` has 18 variants across nine types and two Destructive values. Each of the 74 components in `135:7991` contains a nested instance from that base. The set adds State. Avoid assuming that all possible property combinations exist.
- The demo uses the Default base variants `135:7874` and `135:7892`. Filled and Focused-Filled correspond to `135:8120` and `135:8184` with Destructive off, and `135:8124` and `135:8188` with it on. The examples use new copy and hide the optional counter.
- [Token examples](../src/lib/cs-tokens.json) contain selected Figma bindings and verified Light and Dark alias paths. The JSON structure, sample conditions, usage guidance and focused button review were created for the portfolio. The examples cover a subset of valid uses.


## Shared system and button colors

Mahdieh confirmed that both EKB and CS used the design system, with small refinements for CS. The specific examples and color values here are from CS. No equivalence between the two libraries’ individual bindings is assumed.

The [CS Button set](https://www.figma.com/design/Yx9bCVc9J9AzAHLVqKo3B3/CS-Design-System?node-id=163-2772) was checked at Size md, Hierarchy Primary and Icon Trailing. In order of Default, Hover, Focused, Disabled and Loading, the Default surface nodes are `163:3109`, `163:3253`, `163:3205`, `163:3157` and `194:9120`. The onBrand nodes are `1236:1286`, `1236:1304`, `1236:1298`, `1236:1292` and `1236:1308`. The Focused onBrand stroke uses the same token as its fill. Both Loading variants use the solid hover fill.
