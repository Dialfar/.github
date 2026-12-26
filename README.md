# Dialfar developer files

Quickstart scripts and client configurations for Dialfar's REST API and MCP server. The documentation lives at [docs.dialfar.com](https://docs.dialfar.com).

| Path | Contents |
|---|---|
| [`examples/`](examples) | Three API requests in curl, JavaScript and Python |
| [`clients/`](clients) | MCP setup for Claude Code and Cursor |
| [`server.json`](server.json) | The MCP server's entry for the MCP registry |
| [`profile/README.md`](profile/README.md) | The text shown on [github.com/dialfar](https://github.com/dialfar) |

## Run the quickstart

Create a key on [dialfar.com](https://dialfar.com). You find it in **Settings** under **AI & MCP API keys**. Then run:

```bash
export DIALFAR_API_KEY="df_..."
sh examples/quickstart.sh
```

The script prints your balance, the price of a call to one UK number and an estimate for two planned calls. `examples/quickstart.mjs` and `examples/quickstart.py` make the same requests.

## Questions

Write to [support@dialfar.com](mailto:support@dialfar.com), or open an issue here.

## Licence

[MIT](LICENSE). Copy the examples into your own project.
