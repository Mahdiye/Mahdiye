# Portfolio design

## Direction

A personal portfolio for a senior product designer. Lead with the kind of
work Mahdieh does, then let product screens, role descriptions and documented
decisions support it. Use the project’s actual format: a brief or snapshot
should not read like a measured case study.

- [Awesome Design](https://awesome-design.de/): use descriptive project
  titles, show the work prominently, and make the next step easy to find.
- [Awesome DESIGN.md’s Stripe analysis](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/stripe/DESIGN.md):
  borrow the use of an atmospheric opening surface, a single primary action
  per section and a quieter canvas for product evidence. Keep the portfolio’s
  own palette, typography and imagery.

## Portfolio tokens

[Working token definitions](src/app/tokens.css) drive the homepage, project collection and case studies. Use the same names in CSS and the Tailwind aliases in `@theme inline`. The CS project’s [exported JSON](src/lib/cs-tokens.json) belongs to its interactive examples.

### Color

| Role | Token | Use |
| --- | --- | --- |
| Paper | `--background` | Warm white page canvas |
| Ink | `--foreground` | Headings and high-emphasis copy |
| Umber | `--muted-foreground` | Reading text, metadata and captions |
| Espresso | `--primary`, `--primary-foreground` | Primary buttons, contact panel and code sample backgrounds with light type |
| Terracotta | `--accent`, `--accent-foreground` | Labels, selected controls, hover, caption rules and links |
| Focus | `--ring`, `--inverse-accent` | Terracotta on light surfaces, peach on espresso |
| Sand | `--neutral`, `--border`, `--control-border` | Tags, separators and outlined actions |
| Clay | `--feature`, `--muted` | Supporting panels and selected options |
| Mist | `--media-surface` | Product frames across work cards, chapters and galleries |
| Product identity | `--ekb-violet` | The #6F3BFF rule on EKB’s platform context panel |

Keep the portfolio palette consistent across routes. Keep the artwork, Figma frames, mobile demos and CS specimens in their original colors. Product identity belongs to those examples. A new case study inherits the same text, navigation and focus styles without its own color overrides.

### Type and layout

Use Inter for all portfolio text and monospace for code. The type scale is fluid. Use `.display` for one page title, `.section-title` for chapter headings, `.lead` for reading text and `.evidence-caption` for figures. Use `--type-title` for card headings and `--type-label` for project metadata. The home hero and project introductions share the display size, weight and tracking.

Keep content within the 76rem `.shell`. Use `--page-space` between major regions, `--section-space` between chapters, `--column-gap` across split layouts and `--frame-padding` around evidence. On narrow screens, stack the image below the introduction and keep the reading order in the DOM.

### Controls and surfaces

- Use `.action-link` for an espresso primary action or add `.action-link--secondary` for an outlined one. Use `--control-radius` for both.
- Use pill shapes for filters, chapter shortcuts and radio options. Keep selected states visible through the current label, native radio or pressed state. Use the 44px `--target-size` for touch controls.
- Use `--surface-radius` for media frames and `--panel-radius` for larger groups. Use the same neutral media surface in the work grid and at full size.
- Keep keyboard focus visible on light and dark backgrounds. Verify text at 4.5 to 1 contrast or higher, desktop and phone wrapping, native keyboard controls and reduced motion when changing tokens.

## Page patterns

- **Home:** state the focus and experience first. Follow with filterable
  projects with alternating featured rows and a two-column grid on desktop.
  Stack images above the copy in a single column on mobile. Show project
  format, design contribution and real product visuals. Close with About and
  a clear contact panel.
- **Project:** pair the challenge with an opening image, then show role, scope and collaboration.
  Use the cover by default or set `introImage` for a different opening image. Use chapter links
  where there are several sections. Keep images, demos and captions with the
  decisions they support.
- **EKB collection:** give the four projects a common entry point. Keep
  publishing-platform scale separate from personal contribution or impact.
- **Interaction:** use visible keyboard focus and textual action labels; do
  not rely on an arrow or color alone. Preserve project links, deep links,
  video controls, and filter history.
