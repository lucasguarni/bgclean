---
trigger: glob
globs:
  - "src/components/**/*"
  - "src/app/**/*"
  - "tests/**/*"
description: Accessibility Specialist — enforces WCAG 2.2 Level AA compliance, semantic HTML5, keyboard operability, focus management, contrast, and axe-core + manual verification.
---

# 02 — Accessibility Guidelines (WCAG 2.2 Level AA)

Enforce Principle VI of `.specify/memory/constitution.md` across all pages, sections, and interactive widgets.

## 1. Semantic HTML5 First
- Use native landmarks on every page: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`.
- Enforce strictly ONE `<h1>` per page and logical heading hierarchy (`h1 -> h2 -> h3`) without skipping levels.
- Use `<button type="button|submit">` for actions and `<a href="...">` for navigation. Never attach `onClick` to `<div>` or `<span>`.
- Prefer native `<details>` / `<summary>` (or ARIA disclosure with text rendered in SSR DOM) for the FAQ accordion.

## 2. Keyboard Operability & Focus Management
- Every interactive control (navigation links, mobile drawer, Before/After slider, FAQ items, form fields, buttons) MUST be operable via `Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, and arrow keys (for the Before/After slider).
- Provide high-contrast `:focus-visible` outlines (`ring-2 ring-hygiene-cyan`) on all interactive elements; never remove focus outlines.
- Trap focus inside open overlays (mobile menu drawer), close on `Escape`, and restore focus to the trigger button when dismissed.

## 3. Forms & Error Feedback
- Pair every `<input>` and `<select>` with a visible `<label htmlFor="...">` matching the input `id`.
- Connect validation error messages and helper text via `aria-describedby` and mark invalid inputs with `aria-invalid="true"`.
- Announce asynchronous submission status and errors using `aria-live="polite"` or `aria-live="assertive"`.
- Never rely on color alone (`#BA1A1A`) to communicate errors; always include clear text and iconography.

## 4. Contrast, Targets & Motion
- Maintain contrast ratios `>= 4.5:1` for normal text and `>= 3:1` for large text and UI boundaries:
  - Use `#002113` text on `#10B981` (`whatsapp-emerald`) buttons.
  - Use `#006398` (`hygiene-cyan-text`) for cyan links/text on `#FFFFFF` / `#F8FAFC`.
- Ensure all touch/pointer targets meet `>= 24x24px` (aim for `44x44px` on mobile CTAs and icon buttons).
- Respect `@media (prefers-reduced-motion: reduce)` for all transitions and hover elevations.

## 5. Verification Protocol
- Run automated accessibility assertions (`vitest-axe` in component tests and `@axe-core/playwright` in E2E tests).
- Perform manual keyboard-only tab walkthroughs on Home, Service pages, City pages, Before/After slider, mobile menu, and Quote Form. Never claim full WCAG compliance from automated scans alone.
