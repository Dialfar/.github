# Dialfar

**Call mobiles and landlines abroad from your browser.** You pay from prepaid credit and see the price before you dial. Your code and your AI assistant can look up what a call costs, find a number that works from abroad and read your Dialfar account.

[dialfar.com](https://dialfar.com) · [Docs](https://docs.dialfar.com) · [Quickstart](https://docs.dialfar.com/quickstart) · [MCP](https://docs.dialfar.com/mcp) · [API reference](https://docs.dialfar.com/api-reference) · [Changelog](https://docs.dialfar.com/changelog)

## Pick your interface

```bash
# Any MCP client, here Claude Code. Then run /mcp, choose dialfar and sign in
claude mcp add --transport http dialfar https://dialfar.com/api/mcp
```

```ts
// TypeScript (npm install @dialfar/sdk)
import { createDialfar } from "@dialfar/sdk";
const dialfar = createDialfar({ apiKey: process.env.DIALFAR_API_KEY! });
const { data } = await dialfar.lookupNumber({ query: { number: "+44 20 7946 0958" }, throwOnError: true });
console.log(data.data.reachableFromAbroad, data.data.rateUsdPerMinute);
```

```python
# Python (pip install dialfar)
import os
from dialfar import Dialfar
number = Dialfar(os.environ["DIALFAR_API_KEY"]).numbers.lookup(number="+44 20 7946 0958")
print(number["reachableFromAbroad"], number["rateUsdPerMinute"])
```

```bash
# Terminal (npm install -g @dialfar/cli)
dialfar auth:login
dialfar numbers:lookup --number "+44 20 7946 0958"
```

```bash
# Plain HTTP
curl -G https://dialfar.com/api/v1/numbers/lookup \
  --data-urlencode "number=+44 20 7946 0958" \
  -H "Authorization: Bearer $DIALFAR_API_KEY"
```

## What you can do

- **Numbers and prices:** the price per minute of any phone number, whether it can be reached from abroad, and how to dial each country
- **Support numbers:** the number a bank, an airline or a government office publishes for callers abroad, with its source
- **Estimates:** what a list of planned calls costs, compared with your credit
- **Your account:** credit, calls and why one failed, contacts, call lists, phone numbers and received texts

The REST API has 17 endpoints and the MCP server has [16 tools](https://docs.dialfar.com/mcp/tools). Once your assistant is connected, ask it something like:

- "What does it cost to call +44 20 7946 0958, and what time is it there?"
- "My Chase card is frozen and I'm abroad. Which number can I call from here?"
- "Why did my last call fail?"

## A person starts every call

No program can place a call for you. It starts when you press **Call**, on dialfar.com or in the Dialfar phone inside Claude or ChatGPT. Other assistants give you a link that opens the dial pad with the number filled in.

Dialfar can't call emergency numbers. Use a local phone for those.

## Packages and integrations

| Repository | What it is | Get it |
| --- | --- | --- |
| [sdk](https://github.com/Dialfar/sdk) | TypeScript SDK ([docs](https://docs.dialfar.com/sdks/typescript)) | `npm install @dialfar/sdk` |
| [sdk-python](https://github.com/Dialfar/sdk-python) | Python SDK, sync and async ([docs](https://docs.dialfar.com/sdks/python)) | `pip install dialfar` |
| [cli](https://github.com/Dialfar/cli) | The `dialfar` command ([docs](https://docs.dialfar.com/cli)) | `npm install -g @dialfar/cli` |
| [dialfar-mcp](https://github.com/Dialfar/dialfar-mcp) | MCP setup for every client ([docs](https://docs.dialfar.com/mcp)) | `https://dialfar.com/api/mcp` |
| [openclaw-skill](https://github.com/Dialfar/openclaw-skill) | Skill for OpenClaw agents ([docs](https://docs.dialfar.com/integrations/openclaw)) | `openclaw skills install @markolo10/dialfar` |

Without a repository of their own:

- **REST API:** `https://dialfar.com/api/v1`, with a [reference](https://docs.dialfar.com/api-reference) and an [OpenAPI document](https://dialfar.com/api/v1/openapi.json)
- **MCP server for the docs:** `https://docs.dialfar.com/api/mcp`, read-only, [no key needed](https://docs.dialfar.com/mcp#documentation-mcp-server)
- **Agent skill:** [`SKILL.md`](https://dialfar.com/.well-known/agent-skills/dialfar/SKILL.md) teaches an agent to use the API

Both MCP servers are in the [MCP Registry](https://registry.modelcontextprotocol.io/v0/servers?search=com.dialfar), as `com.dialfar/mcp` and `com.dialfar/docs`.

## Get a key

MCP clients that can sign in through the browser don't need a key, and `dialfar auth:login` creates one for the CLI. For everything else:

1. Create an account on [dialfar.com](https://dialfar.com) and confirm your email address.
2. Open **Settings** and create a key under **AI & MCP API keys**. It starts with `df_`, and we show it only once.
3. Export it as `DIALFAR_API_KEY`.

The [`examples`](https://github.com/Dialfar/.github/tree/main/examples) folder has a first script in curl, JavaScript and Python.

## Pricing

The API, the SDKs, the CLI and the MCP servers are free. You pay for calls, at the same price as on dialfar.com.

- No subscription and no connection fee. Credit starts at $5 and does not expire.
- Calls are billed per started minute. Unanswered calls are free.
- A new account gets one free minute for its first call, to numbers that cost up to $0.80 a minute, except in India.

See the [rates](https://dialfar.com/rates) for each country and [Prices and Billing](https://docs.dialfar.com/pricing) for the details.

## Support

Write to [support@dialfar.com](mailto:support@dialfar.com), or open an issue in the repository it belongs to.
