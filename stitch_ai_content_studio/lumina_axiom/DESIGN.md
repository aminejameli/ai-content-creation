# Design System Specification: High-End Editorial AI

## 1. Overview & Creative North Star
**Creative North Star: "The Obsidian Architect"**

This design system is not a utility; it is a statement. Moving beyond the "standard SaaS" look, we aim for a signature visual identity that feels like a curated gallery rather than a dashboard. Inspired by the precision of high-end Swiss watchmaking and the ethereal nature of modern AI, "The Obsidian Architect" focuses on **Tonal Depth** and **Asymmetric Balance**.

To achieve this, we eschew traditional borders in favor of "light-leak" gradients and structural layering. We treat the interface as a digital monolith—seamless, sophisticated, and deeply intentional. Dark mode is the primary canvas, where UI elements emerge from the shadows through luminosity rather than structural lines.

---

## 2. Colors & Surface Philosophy

### Surface Hierarchy & Nesting
We define depth through physical layering. Imagine sheets of obsidian stacked atop one another. Use the `surface-container` tiers to guide the eye without a single line of ink.

*   **Foundation (`surface` / `#0f131e`):** The infinite void. Used for the furthest background layer.
*   **The Podium (`surface-container-low` / `#171b27`):** Large structural areas (e.g., sidebars or main content wells).
*   **The Artifact (`surface-container` / `#1b1f2b`):** Primary interactive cards and main workspace elements.
*   **The Highlight (`surface-container-highest` / `#313441`):** Floating menus, tooltips, or active states.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to section content. 
Separation must be achieved via:
1.  **Background Shifts:** Placing a `surface-container-low` element against a `surface` background.
2.  **Shadow/Glow:** A subtle `surface-bright` glow to define the edge of a container.
3.  **Negative Space:** Using our 4px spacing scale to create "rivers" of background color.

### Signature Textures
*   **AI Pulse Gradient:** Use a linear transition from `tertiary-container` (#a078ff) to `primary` (#c0c1ff) for AI-generated content or features.
*   **Glassmorphism:** For overlays, use `surface-container-highest` at 70% opacity with a `24px` backdrop-blur. This ensures the "Obsidian" depth is maintained even when elements overlap.

---

## 3. Typography
Our type system bridges the gap between technical precision and editorial elegance. We pair **Manrope** for high-impact displays with **Inter** for functional clarity.

| Level | Token | Font | Size | Weight | Intent |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display** | `display-lg` | Manrope | 3.5rem | 700 | Hero moments; AI insights. |
| **Headline** | `headline-md`| Manrope | 1.75rem | 600 | Page headers; Section starts. |
| **Title** | `title-lg` | Inter | 1.375rem| 600 | Card titles; Subsection leads. |
| **Body** | `body-md` | Inter | 0.875rem| 400 | Primary reading; Default text. |
| **Label** | `label-sm` | Inter | 0.6875rem| 500 | Metadata; Micro-copy; All-caps. |

**Editorial Note:** Always use `on-surface-variant` (#c7c4d7) for body text to reduce eye strain, reserving `on-surface` (#dfe2f2) for high-contrast headlines.

---

## 4. Elevation & Depth

### The Layering Principle
Instead of a flat grid, stack surfaces. A `surface-container-lowest` card nested within a `surface-container-low` section creates a "recessed" look, suggesting the card is an integrated part of the machine.

### Ambient Shadows & "Glow-Edges"
*   **Dark Mode Elevation:** Do not use black shadows. Use a subtle outer glow with the `primary` color at 4-8% opacity for "floating" elements.
*   **The Ghost Border:** If a boundary is strictly required for accessibility, use `outline-variant` (#464554) at **15% opacity**. It should be felt, not seen.
*   **Corner Radii:** 
    *   **Main Containers:** `xl` (1.5rem / 24px) to create a soft, premium feel.
    *   **Interactive Controls:** `md` (0.75rem / 12px) for buttons and inputs.

---

## 5. Components

### Buttons: The "Solid & Light" Approach
*   **Primary:** A solid fill using the `primary_container` (#8083ff). No border. Hover state should transition to `primary`.
*   **Secondary:** No fill. Use the "Ghost Border" (15% opacity `outline-variant`) with `on-surface` text.
*   **AI Action:** Use the AI Pulse Gradient as a background. Add a `2px` inner glow to make the button feel "charged" with intelligence.

### Input Fields: The "Recessed" Look
Inputs should not sit on top of the UI. Use `surface-container-lowest` with a `12px` radius. On focus, do not change the border color; instead, add a subtle `10%` glow of the `primary` color and shift the background to `surface-container`.

### Cards & Lists: The "No-Divider" Mandate
Forbid the use of horizontal rules (`<hr>`). 
*   **Lists:** Separate items using 8px of vertical padding and a background shift (`surface-container-low` on hover).
*   **Cards:** Use `24px` internal padding (Scale: 6x4px) to let the typography define the boundaries.

### Additional Signature Component: The "Intelligence Badge"
A small, semi-transparent chip using `tertiary-container` with a `4px` backdrop-blur and a subtle pulse animation. Used to denote where AI is currently processing or suggesting data.

---

## 6. Do's and Don'ts

### Do
*   **DO** use extreme whitespace. If a layout feels "full," increase the padding by 12px.
*   **DO** use `surface-bright` (#353945) for very subtle hover states on dark backgrounds.
*   **DO** lean into asymmetry. Align text to the left but allow imagery or data visualizations to bleed off the right edge of the grid.

### Don't
*   **DON'T** use 100% white text (#FFFFFF). It breaks the "Obsidian" aesthetic. Always use the `on-surface` tokens.
*   **DON'T** use hard shadows. If you can clearly see where the shadow ends, it is too opaque.
*   **DON'T** use default icons. Use thin-stroke (1px or 1.5px) SVG icons to match the refined typography.