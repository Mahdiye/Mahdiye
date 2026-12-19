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

For CS, lead with actual ownership and a product decision, not a generic process timeline. The updated case study uses an existing EKB Quick View crop to ground an example of component guidance. The [follow-up audit](cs-system-audit.md) separates product-level observations from pending library checks.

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
- **New for the portfolio:** cover, an EKB-backed component guidance example, external benchmark, and proposed AI review and validation workflows. The product screenshots do not document CS bindings or adoption.
- **Not inspected:** the CS library and related product files. The session had no authenticated Figma connector, and unauthenticated requests did not return file content. No original file was modified. Internal Figma links are not reproduced here.
- **Open audit items:** foundation inventory, collections and modes, naming and aliases, component bindings/variants/states, contrast, documentation, reuse across screens, scaling trade-offs and code mapping. Obtain read-only access or approved exports, then follow a real component from palette to product before replacing the illustration or building a playground.
