# Adapter: OpenPencil

OpenPencil ([open-pencil/open-pencil](https://github.com/open-pencil/open-pencil), free, MIT) is the default design tool. Craft ships no adapter for it, so this file is the one its `craft-*` skills use: wherever they say "the adapter", read this table instead of `references/adapters/`.

The design lives in one `.fig` file in the repository: the path `DESIGN.md` names, or `design/ui.fig`. Record the path in `DESIGN.md` when you create it.

When the project already draws in another tool, stay there with Craft's own adapter: `figma.md`, `paper.md`, `penpot.md`, `html.md`, or `pen.md` for pen.dev.

## Pick the way in

1. **App open:** the `open-pencil` MCP server. Call `list_documents`; if the design file isn't there, `open_document` with its absolute path. The person watches the drawing happen.
2. **App closed or unreachable:** the CLI runs the same tools on the file: `openpencil tool call <tool> design/ui.fig --args-file args.json --write --json`. Without `--write` the change is discarded. `--page "<name>"` picks a page.
3. **Neither installed:** ask whether to install ([install.md](install.md)) or go on with Craft's `html.md`.

Use one way per file at a time. A file open in the app is changed through the MCP only: the CLI writes to disk, and the app would later save over it.

## Verbs

| Craft verb | In OpenPencil |
|---|---|
| Start | `get_authoring_reference` once, before the first `render`. The CLI doesn't have it: read `$(npm root -g)/@open-pencil/cli/node_modules/@open-pencil/design-jsx/src/reference/authoring.md` instead. No file yet: `create_document`, then `save_document` with the full path. From the CLI: `echo '<i></i>' > ui.html && openpencil import ui.html -o design/ui.fig` |
| Read the design system | `list_variables`, `list_collections` and `list_components`; guide frames by name with `query_nodes` (`//FRAME[starts-with(@name,'Guide')]`) |
| Read exact values | `get_node`, `get_bindings` (which token each property uses) and `get_bounds`. Never estimate from an image |
| Register tokens | First read what exists. New collection: `defineVars` and `defineMode` inside a `render`. New token in an existing collection: `create_variable`, then `set_variable` for each other mode. Types cover `COLOR`, `FLOAT`, `STRING`, `TIMING` (`160ms`) and `EASING` (`cubic-bezier(…)`). Shadows are written on the foundations board |
| Create a board | `render` a root `Frame` named `<n> · <page> · <state>` with `w`, `h`, `flex="col"`, a token background, and `x`/`y` in the call. A row per page, 80 px between boards |
| Build a section | `render` with `parent_id`, one visual group per call. Every value that has a token is `designVar('<name>')`; a font token goes in as `bind={{ fontFamily: designVar('<name>') }}`. Name every frame. Row divider: `strokeWeights={{ top: 0, right: 0, bottom: 1, left: 0 }}`. One line with an ellipsis: `maxLines={1} truncate`. Read `warnings` in every answer, and run `get_bindings` on one frame and one text after the first section |
| Reuse a piece | `<Instance of="Button" State="Default" Label="Save" w="fill" />`, with the names `list_components` gives. A component with no properties takes `overrides={{ 'Label:text': 'Save', 'Icon:visible': false }}`, keyed by layer name and field |
| Make a state variant of a board | `clone_nodes`, then `update_node` for its `name`, `x` and `y` (the clone lands on top of the original). Change only what the state changes: `visible`, `text`, or an instance re-rendered with `replace_id`. For a theme, `set_variable_mode` on the clone |
| Draw a component | `<ComponentSet name="Button">` with one `<Component name="State=Hover">` per state. Text people change is `text={property('Label', 'Save')}`. A new state joins the set through `render` with `parent_id` set to the set |
| Look at it | MCP: `export_image` on the smallest node that shows the change. CLI: `openpencil export design/ui.fig -f png --node <id> -o out.png`, then open the picture |
| Fix clipping | `h="hug"` on the board, then `analyze_overlaps` |
| Temporary exploration area | `create_page` named `Exploration · <topic>`, options side by side. It stays until the person says to delete it |
| Export to code | `export_design_tokens` (`css`, `tailwind` or `dtcg`) for tokens; `get_jsx` and `get_node` for a component's structure |
| Finish | `lint` with the `recommended` preset on the boards you touched, then `save_document`. With the CLI, `--write` already saved |

## Traps

- **`defineVars` overwrites.** Declaring a token that exists replaces its value without a warning, on every board. `get_jsx` prints `defineVars` at the top, so drop those lines before you render its output again, and use `designVar('<name>')`.
- **An unknown prop is only a warning.** The render still goes through, and `--write` still saves it, without that prop. Fix it with `replace_id`.
- **`font={designVar(…)}` fails in silence:** the text falls back to Inter with no binding. Use `bind`.
- **Conflicting values** between code and the file are the person's decision: show both.
- **Ids change between files.** Find nodes by name with `query_nodes`; refer to boards by name when you talk to the person.
- **`.fig` is binary.** Git can't merge it, so only one branch at a time draws in a file.
- **File access:** the app may ask the person to allow the folder. "Path is outside the allowed roots" means the folder is missing from Settings › MCP › MCP folders.
- **"App is not connected":** the app is closed or has no document open. Use the CLI, or ask the person to open it.
- **`eval`** may be off in the MCP, and no verb depends on it. It saves calls in bulk edits: `openpencil.bindVariable(node, 'fontFamily', variable)` binds, while Figma's `setBoundVariable` can do nothing in silence.
- **The person draws too.** Read a node again before changing it.

## Coming from a `.pen` file

OpenPencil reads `.pen` and saves `.fig`. Convert once, and the `.pen` stays as it was:

```bash
openpencil convert design/ui.pen -o design/ui.fig
```

Tokens, themes, components and instances come over; script, shader and note layers don't. Compare the token and component counts with the original, look at a board or component, and update the path in `DESIGN.md`. Components keep their full name (`Button/Large/Default`) and have no text properties, so reuse them with `overrides`. When the file lacks a basic token, such as background, text or border, `craft-system` adds it, with its usual stop. From then on, `.fig` is the source: changes made in the `.pen` don't follow.
