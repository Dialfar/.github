# Dialfar

[Dialfar](https://dialfar.com) lets you call mobiles and landlines abroad from your browser. You pay from prepaid credit and see the price before you dial.

Dialfar has two developer interfaces. The full documentation is at [docs.dialfar.com](https://docs.dialfar.com).

| | Address | For |
|---|---|---|
| REST API | `https://dialfar.com/api/v1` | Your code. [Quickstart](https://docs.dialfar.com) · [API reference](https://docs.dialfar.com/api-reference) · [OpenAPI](https://docs.dialfar.com/api/openapi) |
| MCP server | `https://dialfar.com/api/mcp` | Claude, ChatGPT, Claude Code, Cursor. [Setup](https://docs.dialfar.com/mcp) · [Tools](https://docs.dialfar.com/tools) |

Both are free to use, and you pay for calls from prepaid credit. A call starts when you press Call, on dialfar.com or in the Dialfar phone inside your assistant. No program can place one for you.

## What you get

- The price per minute of any phone number, and whether it can be reached from abroad
- How to dial each country
- The number a bank, an airline or a government office publishes for callers abroad, with its source
- Your Dialfar account: credit, calls, contacts, call lists, phone numbers and received texts

## Get a key

Create an account on [dialfar.com](https://dialfar.com) and open **Settings**. Under **AI & MCP API keys** you create a key. It starts with `df_`, and we show it only once.

```bash
export DIALFAR_API_KEY="df_..."
curl -G https://dialfar.com/api/v1/numbers/lookup \
  --data-urlencode "number=+44 20 7946 0958" \
  -H "Authorization: Bearer $DIALFAR_API_KEY"
```

## Examples

The [`examples`](https://github.com/Dialfar/.github/tree/main/examples) folder has three requests in curl, JavaScript and Python. The [`clients`](https://github.com/Dialfar/.github/tree/main/clients) folder has the MCP setup for Claude Code and Cursor.

## Support

[support@dialfar.com](mailto:support@dialfar.com)
