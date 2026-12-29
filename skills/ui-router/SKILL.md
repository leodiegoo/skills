---
name: ui-router
description: UI router that picks and orders the Craft and Emil Kowalski skills. Use when creating or changing anything visible on screen, reviewing or polishing an interface, touching the design system, animating, or fixing a screen that jumps, stutters or breaks on a phone.
---

# ui-router

A **route** is the ordered list of skills for one UI request. **Craft** decides what the screen is: brief, states, design system, drawing, critique. **Emil** decides how it behaves in code: motion, touch, worst-case data, stability. This route takes the place of `using-craft`, `ask-emil` and `impeccable`.

## Steps

### 1. Classify the request

Take the first row that matches. When torn between an exact edit and a later row, take the later one.

| Request | Do |
|---|---|
| Nothing visual | Leave this skill |
| A question about how or which (a verdict on a screen is a review) | Consult the skill named under [Single skills](#single-skills), answer, finish |
| **Exact edit**: the person gave the value, the text or the size | Make it, finish. A new colour goes in as a token. A shared piece changes where it is defined; if that reaches screens the person didn't mention, list them and ask first. Warn if contrast breaks |
| New motion or a new gesture for something that exists | Route: **motion** |
| A new screen or flow, or a whole new structure for one | Route: **new screen** |
| A reusable piece asked for on its own, outside any one screen | Route: **new component** |
| A field, section, element or behaviour added to a screen that exists | Route: **screen change** |
| Getting something ready to ship | Route: **ship** |
| Motion feels wrong across the whole app | Route: **motion cleanup** |
| Setting up a design system | Route: **design system** |
| Anything else, including one animation that stutters or jumps | The matching row under [Single skills](#single-skills) |

A reported defect ("the drawer stutters") is a request to fix it, so pass that on to the skill; deliver only a report when the person asks for one.

A mixed request (endpoint plus screen) gets normal backend work, and a route for the visual part only.

**Done when** the request sits on exactly one row. Leaving, answering and exact edits end here; every other row continues.

### 2. Check the brief

Read `DESIGN.md` at the project root.

- **It has a `## Product` section:** go on.
- **The file or that section is missing, and the route is new screen or design system:** the route starts with `craft-setup`, using the current file as a source.
- **Missing, on any other route:** go on with what exists.

**Done when** you know whether `craft-setup` is in the route.

### 3. Announce the route

One line, before the first skill: `UI route: craft → emil-design-eng → break-ui`.

**Done when** every stage is on that line, and every stage you cut is there with its reason.

### 4. Walk the route

Load each skill when its turn comes, one leading at a time. Apply a stage's fixes before opening the next.

A Craft **stop** (scope, states list, foundations, picking an option) belongs to the person: ask through the agent's question tool, or end the turn with the question, and wait.

**Done when** every announced stage is finished or listed as skipped with its reason.

### 5. Close

When the route changed design or code, confirm each item, or name the ones left unchecked:

- every approved state exists in code
- every colour, size and icon comes from the system
- the screen was rendered and looked at, at the widths `DESIGN.md` names (390px and 1280px when it names none)
- keyboard, visible focus and reduced motion work
- new decisions are in the `DESIGN.md` Decisions log

**Done when** the reply ends with `Route: … · Skipped: … (reason) · Your call: …`.

## Routes

| Route | Order |
|---|---|
| **new screen** | `craft` → code → `emil-design-eng` (or `choreograph` / `gestures`) → `break-ui` → `fix-layout-shift` → `mobile-native` if it runs on phones → `improve-animations review` |
| **new component** | `craft-system` → `pick-ui-library` if it needs a base → `emil-design-eng` (or `gestures` when a finger drives it) → `break-ui` |
| **screen change** | `craft-states` for the touched states → `craft-system` if the system lacks a value or piece → code with system pieces → `craft-critique` in self-check mode → `break-ui` if content changed → `fix-layout-shift` if something appears or disappears |
| **motion** | `craft-system` if the system lacks the piece → `pick-ui-library` if it needs a base → `gestures`, `choreograph` or `emil-design-eng` → `mobile-native` if it is touch → `improve-animations review` |
| **ship** | `break-ui` → `fix-layout-shift` → `mobile-native` if it runs on phones → `improve-animations review` → `emil-design-eng` |
| **motion cleanup** | `improve-animations`: `remove` → `audit` → `find` → `interrupt` → `performance` |
| **design system** | `craft-setup` → `craft-system`; when the code already has a system, `craft-setup` → `craft-sync` (import) |

## Single skills

### Decide and draw

| Situation | Skill |
|---|---|
| Define the style, brand or guidelines | `craft-setup` |
| Which states are missing; is it ready for dev | `craft-states` |
| Options, "I don't like it", rethink | `craft-explore` |
| A token, guideline or component; standardise; audit | `craft-system` |
| Move the design system between code and the design tool | `craft-sync` |
| Review, "what's wrong with it" | `craft-critique` in review mode: the report is the deliverable |
| Improve, fix the look, "feels off" | `craft-critique` in refine mode: list, fix what it listed, render again |

### Research and choose

| Situation | Skill |
|---|---|
| How the best products solve this | `ui-research` |
| A base for a dropdown, dialog, drawer, toast, OTP, chart, drag and drop or huge list | `pick-ui-library` |
| A choice that only settles by using the real thing | `prototype` |
| The name of an effect the person describes | `animation-vocabulary` |

### Build

| Situation | Skill |
|---|---|
| One animation, hover or press, or the finish of one piece | `emil-design-eng` |
| Several elements move on one event; an item enters or leaves and the list adjusts | `choreograph` |
| A finger drives it: build a drag, swipe, hold or bottom sheet, or fix one that doesn't follow the finger | `gestures` |
| Apple-style springs, materials and depth | `apple-design` |
| Toasts, with Sonner in `package.json` | `ask-sonner` |
| React Native or Expo | `animate-expo` |

### Break and check

| Situation | Skill |
|---|---|
| Huge names, empty lists, big numbers, missing fields | `break-ui` |
| Content jumps on load or on click | `fix-layout-shift` |
| Right in Chrome, wrong on the phone | `mobile-native` |
| Motion that already exists | `improve-animations`: `review` (a diff, component or page), `audit` (whole app), `find` (what's missing), `remove` (too much), `interrupt` (jumps on fast clicks), `performance` (stutters or drops frames, drags included) |
| End of a session where the person corrected the design | `learn-taste` |

## Design system

Read `DESIGN.md` and the tokens before writing when the request touches:

- **a value:** colour, contrast, theme, font, spacing, radius, border, shadow, icon, breakpoint, z-index, duration, easing
- **a piece:** button, input, select, checkbox, badge, card, table, tabs, menu, modal, drawer, toast, banner, skeleton
- **a state:** empty, hover, focus, disabled, loading, selected
- **a comparison:** "standard", "consistent", "like the other screen"

A missing value or piece enters through `craft-system` before any code uses it, on every route and single skill. Design and code move together through `craft-sync`. Literal colours (hex, `rgb()`, `bg-[#…]`) live in the token file; screens use the token.

## Skills only the person can start

The Skill tool refuses `prototype`, `learn-taste`, `pick-ui-library` and `ask-emil`, because they set `disable-model-invocation`.

- `pick-ui-library`: read `../pick-ui-library/SKILL.md` and follow it, as Emil's other skills do.
- `prototype` and `learn-taste`: end the turn with the command ready to type, such as `/prototype filters as a drawer or as their own page`.

## Authority

The person's decision → `DESIGN.md`, tokens and guide → Craft on the still image → Emil on motion, touch and code.

## Read when

- **Craft and Emil ask for opposite things** (press, shadows, reduced motion, options, `learn-taste` writing to `DESIGN.md`): [references/tie-breaks.md](references/tie-breaks.md).
- **A Craft skill is about to draw in, read or sync the design tool**: [references/openpencil.md](references/openpencil.md), the adapter for the default tool, OpenPencil.
- **A skill in the route is not installed**: [references/install.md](references/install.md).
