# CSS Unit Converter

A lightweight, accessible CSS unit converter built with vanilla JavaScript. Enter any value, select your starting unit, and instantly see the result in every other CSS unit at once.

**[Live Demo](https://krisowens93.github.io/css-unit-converter/)**

---

![CSS Unit Converter - Light Mode](screenshot-light.png)
![CSS Unit Converter - Dark Mode](screenshot-dark.png)

---

## Features

- Converts between 9 CSS units simultaneously
- Live conversion as you type — no button needed
- Adjustable base settings for accurate relative unit conversions
- Auto-detects your browser's viewport dimensions on load
- Light and dark mode toggle
- Fully accessible — keyboard navigable, screen reader friendly

---

## Supported Units

| Unit | Type | Description |
|------|------|-------------|
| `px` | Absolute | Pixels |
| `rem` | Relative | Relative to root font size |
| `em` | Relative | Relative to parent font size* |
| `pt` | Absolute | Points (1pt = 1/72 inch) |
| `cm` | Absolute | Centimeters |
| `mm` | Absolute | Millimeters |
| `in` | Absolute | Inches |
| `vw` | Relative | Percentage of viewport width |
| `vh` | Relative | Percentage of viewport height |

*`em` conversions use root font size as the base. In practice, `em` is relative to the nearest parent element's font size and is context-dependent.

---

## Base Settings

Relative units depend on context. The base settings panel lets you customize:

- **Root Font Size** — used for `rem` and `em` conversions (default: 16px)
- **Viewport Width** — used for `vw` conversions (auto-filled from your browser)
- **Viewport Height** — used for `vh` conversions (auto-filled from your browser)

Adjusting these values updates all conversions instantly, making it easy to convert for any target environment.

---

## Accessibility

- Semantic HTML5 structure
- `aria-live="polite"` on the results region for screen reader announcements
- Full keyboard navigation support
- `:focus-visible` styles on all interactive elements
- WCAG 2.1 AA compliant color contrast in both light and dark modes
- Theme toggle `aria-label` updates dynamically to reflect current action

---

## Tech Stack

- HTML5
- CSS3 (Custom Properties, CSS Grid, Flexbox)
- Vanilla JavaScript (ES6+)

---

## Local Development

No build tools or dependencies required.

```bash
git clone https://github.com/krisowens93/css-unit-converter.git
cd css-unit-converter
open index.html
```

---

## License

MIT
