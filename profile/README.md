# Dialfar

Call mobiles and landlines abroad from your browser, with prepaid credit and the price shown before you dial: [dialfar.com](https://dialfar.com).

Dialfar has two developer interfaces. The full documentation is at [docs.dialfar.com](https://docs.dialfar.com).

| | Address | For |
|---|---|---|
| REST API | `https://dialfar.com/api/v1` | Your code. [Quickstart](https://docs.dialfar.com) · [API reference](https://docs.dialfar.com/api-reference) · [OpenAPI](https://docs.dialfar.com/api/openapi) |
| MCP server | `https://dialfar.com/api/mcp` | Claude, ChatGPT, Claude Code, Cursor. [Setup](https://docs.dialfar.com/mcp) · [Tools](https://docs.dialfar.com/tools) |

Both are free to use. Calls are paid from prepaid credit. Neither places a call for a program: a call starts when a person presses Call.

## What you get

- The price per minute of any phone number, and whether it can be reached from abroad
- How to dial each country
- The number a bank, an airline or a government office publishes for callers abroad, with its source
- Your Dialfar account: credit, calls, contacts, call lists, phone numbers and received texts

## Get a key

Create an account on [dialfar.com](https://dialfar.com), open **Settings → AI & MCP API keys** and create a key. It starts with `df_` and is shown only once.

```bash
export DIALFAR_API_KEY="df_..."
curl -G https://dialfar.com/api/v1/numbers/lookup \
  --data-urlencode "number=+44 20 7946 0958" \
  -H "Authorization: Bearer $DIALFAR_API_KEY"
```

## Examples

- [`examples/`](https://github.com/Dialfar/.github/tree/main/examples): the same three requests in curl, JavaScript and Python
- [`clients/`](https://github.com/Dialfar/.github/tree/main/clients): ready-made MCP configurations for Claude Code and Cursor

## Support

[support@dialfar.com](mailto:support@dialfar.com)
