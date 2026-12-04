# DESIGN.md (źródło: Yamal7/hvac-baza-wiedzy)

Visual system for AI agents. Two variants.

## Variant A: Linear 2026 (internal / work tools)

Calm, dense, keyboard-first. Post-March 2026 refresh.

### Principles
- Sidebar darker than main content.
- Structure felt, not seen (soft hairlines).
- Fewer, smaller icons. No colored icon backgrounds.
- One accent used sparingly.

### Tokens
```css
--bg: #0a0b0c;
--bg-sidebar: #08090a;
--bg-elevated: #111213;
--fg: #f4f5f6;
--fg-muted: #8b9098;
--accent: #5e6ad2;
--border: rgba(255,255,255,0.05);
--radius: 6px;
```

Font: Inter Variable. Body 13–14px.

## Variant B: X / Grok (client-facing)

True black, high contrast, content-first.

### Tokens
```css
--bg: #000000;
--bg-elevated: #0a0a0a;
--fg: #e7e9ea;
--fg-muted: #71767b;
--accent: #1d9bf0;
--border: #2f3336;
--radius: 8px;
```

Font: Inter / system-ui. Body 15–16px.

## Shared rules

- Use semantic tokens only.
- Progressive disclosure for agent complexity.
- Plain language status ("Porównuję oferty…").
- Always provide stop / undo for agent runs.
- Empty, loading, and error states are required.
