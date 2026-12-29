# UI skill guide: Craft + Emil

For people. The route the agent follows lives in [`skills/ui-router/SKILL.md`](../skills/ui-router/SKILL.md): when a rule changes, change it there first.

Checked on 2026-12-29 against `diego3g/craft` 0.8.0 and `emilkowalski/skills` 2.0.0. Every skill here is public and MIT-licensed. The paid aiforui.dev course has 26 exclusive skills; nothing here depends on them.

## By phase

| Phase | Craft | Emil |
|---|---|---|
| Discover | `craft-setup` | `ui-research`, `animation-vocabulary` |
| Decide | `craft-explore`, `craft-states` | `prototype`, `pick-ui-library` |
| Draw | `craft`, `craft-system`, `craft-sync` | |
| Build | | `emil-design-eng`, `choreograph`, `gestures`, `apple-design`, `ask-sonner` |
| Check | `craft-critique` | `break-ui`, `fix-layout-shift`, `mobile-native`, `improve-animations` |
| Learn | `DESIGN.md` Decisions log | `learn-taste` |

## Craft

| Skill | Moment | What you get | Pair with |
|---|---|---|---|
| `craft-setup` | A project with no brief | An interview and `DESIGN.md` | `ui-research` |
| `craft` | A new screen or flow | Screens with every state, already reviewed | `emil-design-eng` in code |
| `craft-states` | Before drawing | An approved list of states | `break-ui`, which tests that list |
| `craft-explore` | Open direction | Three directions and a recommendation | `prototype` |
| `craft-system` | A token or component | Foundations, states matrix, audit | `pick-ui-library` |
| `craft-sync` | Code and design tool differ | A guide in the design tool, or a diff in code | `craft-system` |
| `craft-critique` | A finished or odd-looking screen | Problems ranked by impact | `improve-animations review` |

## Emil

**You type it** means the agent can't start that skill by itself.

| Skill | Moment | What you get | Pair with |
|---|---|---|---|
| `ui-research` | Others have solved this | One recommendation, with values and sources | `craft` |
| `prototype` (**you type it**) | It only settles by using it | Working versions behind a switcher | after `craft-explore` |
| `pick-ui-library` | Build or install? | One library, with the reason | `craft-system` |
| `animation-vocabulary` | You lack the effect's name | The exact term to ask for | `emil-design-eng` |
| `emil-design-eng` | One animation, or the finish of a piece | The code, or a before/after table | `craft-system` tokens |
| `choreograph` | Several elements together | Order and timing for each | `emil-design-eng` |
| `gestures` | A finger drives it | A drag that follows the finger | `mobile-native` |
| `apple-design` | An iOS feel | Springs, momentum, materials | `gestures` |
| `ask-sonner` | Toasts with Sonner | Setup, styling, fixes | the system's toast |
| `mobile-native` | A web app on a phone | Hover, zoom, notch and 100vh fixed | `gestures` |
| `break-ui` | Before shipping | Worst-case data behind a dev toggle | the `craft-states` list |
| `fix-layout-shift` | Something jumps | The cause fixed; before and after video | the system's skeletons |
| `improve-animations` | Motion that exists | Depends on the mode, below | `emil-design-eng` |
| `learn-taste` (**you type it**) | End of a session | Your corrections turned into rules | `DESIGN.md` |
| `ask-emil` (**you type it**) | A second opinion | Which Emil skill to use | |
| `animate-expo` | React Native or Expo | Native animation | native projects only |

| `improve-animations` mode | Question | Edits code? |
|---|---|---|
| `review` | Is this motion right? | No |
| `audit` | What to tackle first across the app? | Writes plans only |
| `find` | What should animate? | No |
| `remove` | What animates and shouldn't? | Yes, only to subtract |
| `interrupt` | What jumps when I click halfway? | Yes |
| `performance` | Why does it drop frames? | Only if you ask |

## Phrase → skill

| You say | Goes to |
|---|---|
| "Create the settings screen" | `craft` |
| "These two screens look like different apps" | `craft-system` |
| "This page feels off" | `craft-critique` |
| "Make the filters open from the bottom and close by dragging" | `gestures` |
| "The button moved right as I clicked" | `fix-layout-shift` |
| "Fine in Chrome, wrong on the iPhone" | `mobile-native` |
| "What if the name is huge?" | `break-ui` |
| "Too much is moving" | `improve-animations remove` |
| "Modal or page? I want to try both" | you type `/prototype` |

## Sources

- https://github.com/diego3g/craft
- https://github.com/emilkowalski/skills
- https://aiforui.dev/skills
