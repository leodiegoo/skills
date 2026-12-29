# Pencil (pen.dev)

Pencil is now called pen.dev; its MCP server is still `pencil`. Craft's adapter is `pen.md` inside each `craft-*` skill.

- **Before drawing**, confirm the MCP offers `execute` and `read_skill`, and that the right document is open. If the tools are missing, the person needs to open or update the app and turn the MCP on in Settings › MCP.
- **MCP unreachable:** ask whether to open the app or go on with the `html.md` adapter.
- **The `.pen` file** is read and changed only through the MCP, and reaches the disk only on save: call `save`, or ask for Cmd/Ctrl+S.
- **Shadows, durations and easings** can't be pen.dev variables. Write them on the foundations board; the value in code is the real one.
