# Dialfar developer files

Quickstart scripts for Dialfar's REST API, and the text of our GitHub page. The documentation lives at [docs.dialfar.com](https://docs.dialfar.com).

| Path | Contents |
|---|---|
| [`examples/`](examples) | Three API requests in curl, JavaScript and Python, without an SDK |
| [`profile/README.md`](profile/README.md) | The text shown on [github.com/dialfar](https://github.com/dialfar) |

## Run the quickstart

Create a key on [dialfar.com](https://dialfar.com). You find it in **Settings** under **AI & MCP API keys**. Then run:

```bash
export DIALFAR_API_KEY="df_..."
sh examples/quickstart.sh
```

The script prints your balance, the price of a call to one UK number and an estimate for two planned calls. `examples/quickstart.mjs` and `examples/quickstart.py` make the same requests.

## SDKs, CLI and MCP

For your own project, use an official package. Each has one call for every API endpoint.

| Package | Install | Needs |
|---|---|---|
| [TypeScript SDK](https://github.com/Dialfar/sdk) | `npm install @dialfar/sdk` | Node.js 22 |
| [Python SDK](https://github.com/Dialfar/sdk-python) | `pip install dialfar` | Python 3.11 |
| [CLI](https://github.com/Dialfar/cli) | `npm install -g @dialfar/cli` | Node.js 22 |

To connect an AI assistant, see [dialfar-mcp](https://github.com/Dialfar/dialfar-mcp).

## Questions

Write to [support@dialfar.com](mailto:support@dialfar.com), or open an issue here.

## Licence

[MIT](LICENSE). Copy the examples into your own project.
