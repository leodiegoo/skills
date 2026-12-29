# skills

Skills for coding agents.

| Skill | What it does |
|---|---|
| [`ui-router`](skills/ui-router/SKILL.md) | Picks and orders the right design skills for any UI work, combining [Craft](https://github.com/diego3g/craft) and [Emil Kowalski's skills](https://github.com/emilkowalski/skills) |

## ui-router

Craft is good at deciding what a screen is: the brief, every state, the design system, the critique. Emil's skills are good at how it behaves in code: motion, gestures, worst-case data, layout shift. Installed side by side, they compete for the same requests.

`ui-router` puts them in one order. You ask for a screen, a fix or a polish, and the agent classifies the request, announces a route and walks it:

```
UI route: craft → emil-design-eng → break-ui → fix-layout-shift → improve-animations review
```

- Exact edits ("make the button 4px taller") skip the process.
- Craft's stops stay yours: scope, states, foundations, options.
- When Craft and Emil disagree, your `DESIGN.md` wins, and [tie-breaks](skills/ui-router/references/tie-breaks.md) cover the rest.

### Install

From your project root:

```bash
npx skills@latest add leodiegoo/skills --skill ui-router -a claude-code
npx skills@latest add diego3g/craft --skill '*' --exclude using-craft -a claude-code
npx skills@latest add emilkowalski/skills --skill '*' --exclude write-swift animate-expo -a claude-code
```

For Codex, Cursor or OpenCode, change `-a claude-code`. [install.md](skills/ui-router/references/install.md) explains why `using-craft` is left out, and what to do if you use the Craft plugin.

Then add this to your `CLAUDE.md` or `AGENTS.md`:

```markdown
Before creating, editing or reviewing any UI, load the ui-router skill and follow its route.
```

### Design tool

Craft draws before it codes. `ui-router` brings an adapter for [OpenPencil](https://github.com/open-pencil/open-pencil), a free, open source design editor that saves `.fig` files and opens `.pen` ones. The agent draws through its MCP server with the app open, or through its CLI without it.

```bash
npm install -g @open-pencil/cli @open-pencil/mcp
claude mcp add --scope user open-pencil -- openpencil-mcp
```

The [adapter](skills/ui-router/references/openpencil.md) was tested on OpenPencil 0.19.0, through the CLI and through the MCP server with the web editor open. Figma, Paper, Penpot, pen.dev and plain HTML keep working with Craft's own adapters.

### Use

Ask as usual, in any language, or start it by hand with `/ui-router`. The [skill guide](docs/skill-guide.md) shows when each skill comes in and what you get from it.

### Optional guard (Claude Code)

An instruction can be skipped; a hook can't be forgotten. [`ui-guard.mjs`](skills/ui-router/hook/ui-guard.mjs):

- blocks the first UI edit or drawing of a session until `ui-router` is loaded;
- tells the agent when a literal colour lands outside the token file.

The script ships with the skill. To turn it on, merge [`settings-snippet.json`](skills/ui-router/hook/settings-snippet.json) into your project's `.claude/settings.json`. To turn it off, remove those entries.

Limits:

- Edits made through shell commands, the OpenPencil CLI included, go unseen.
- It proves the router was loaded, not that every stage was followed.
- It recognises the token file by name (`token`, `theme`, `variables`, `globals.css`, `tailwind.config`); adjust `TOKEN_FILE` if yours differs.
- It has been tested with simulated hook input, not yet in a live session.

## Credits

`ui-router` was written with [`writing-for-agents`](https://github.com/mattpocock/skills/tree/main/skills/productivity/writing-for-agents) by Matt Pocock. It routes to skills by [Diego Fernandes](https://github.com/diego3g/craft) and [Emil Kowalski](https://github.com/emilkowalski/skills); none of their content is copied here, and neither is affiliated with this repository.

## License

[MIT](LICENSE)
