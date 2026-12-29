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

`using-craft` stays out because it is a router too, and sends every request to Craft first. The `craft@craft` plugin injects it into every session; if it is active, the person removes it with `claude plugin uninstall craft@craft`. Installed as plugins, the skills change name: `/craft:craft`, `/emil:break-ui`.
