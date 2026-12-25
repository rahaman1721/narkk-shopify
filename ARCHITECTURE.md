# Architecture Overview — narkk-shopify

> **Project:** 🪵 NARKK — Modular Furniture & Architectural Pegboard Shopify Storefront  
> **Maintainer:** Obaidhur Rahaman A  
> **Classification:** Shopify OS 2.0 / E-Commerce Storefront Theme  
> **Last Verified:** 2026-12-25

## 1. System Structure
- **Repository Footprints:** Organized across top-level directories:
- `.github/` (`workflows/hygiene.yml`)
- `assets/` (Animated banner SVG)
- `docs/` & `documentation/`
- `theme/` (Shopify OS 2.0 Liquid sections, templates, snippets & assets)
- **Detected Stack & Libraries:** Shopify OS 2.0 Liquid · HTML5 · CSS3 · JavaScript ES6+
- **Automation & CI:** Active repository hygiene validation workflow (`.github/workflows/hygiene.yml`)

## 2. Logical Data & Control Flow

```mermaid
flowchart LR
    User["User / Reviewer Client"] --> Surface["Presentation / Entry Layer (narkk-shopify)"]
    Surface --> Core["Core Processing / Static Assets / Domain Rules"]
    Core --> Storage["Persistence / Output Layer"]
```

## 3. Architectural Boundaries & Design Principles
- **Separation of Concerns:** UI views, domain logic, configuration templates, and security documentation live in distinct directories with zero mixed secret material.
- **Configuration Hygiene:** Runtime credentials (where applicable) are excluded via `.gitignore` and injected solely through server/build environment variables—never bundled into tracked source files.
- **Verification Discipline:** Repository changes follow branch-based PR review and automated status checks before landing on `main`.
