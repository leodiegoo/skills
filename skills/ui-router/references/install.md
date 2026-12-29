# Installing the skills in the route

Name the missing skill, show the command, and install after the person's yes. If it leads the main stage, wait for the install; otherwise go on and list it as skipped.

From the project root:

```bash
npx skills@latest add diego3g/craft --skill '*' --exclude using-craft -a claude-code
npx skills@latest add emilkowalski/skills --skill '*' --exclude write-swift animate-expo -a claude-code
```

- **Just one:** `npx skills@latest add emilkowalski/skills --skill break-ui -a claude-code`
- **Another agent:** replace `claude-code` with `codex`, `cursor` or `opencode`.
- **React Native or Expo:** take `animate-expo` out of `--exclude`.
- **Non-interactive:** add `-y`.

## OpenPencil

The free design app where Craft draws. It needs Node 22.12 or later. Check with `openpencil --version` and `claude mcp list`; ask before installing.

```bash
npm install -g @open-pencil/cli @open-pencil/mcp
claude mcp add --scope user open-pencil -- openpencil-mcp
```

- **App:** `brew install --cask openpencil` on macOS, or the [releases page](https://github.com/open-pencil/open-pencil/releases/latest) for Windows and Linux. Optional: the CLI draws without it, but the person needs it to see and edit the boards.
- **Order:** open the app and a document first, then start the agent session. The MCP server answers only while a document is open.
- **Folder:** add the project under Settings › MCP › MCP folders, so saving doesn't ask every time.

## The other router

`using-craft` stays out because it is a router too, and sends every request to Craft first. The `craft@craft` plugin injects it into every session; if it is active, the person removes it with `claude plugin uninstall craft@craft`. Installed as plugins, the skills change name: `/craft:craft`, `/emil:break-ui`.
