# MCP client configurations

The server is at `https://dialfar.com/api/mcp` (streamable HTTP). You need a Dialfar account with a confirmed email address.

Claude, ChatGPT, Claude Code, Cursor, Codex and other clients with MCP authorization sign in through the browser, so the address is all they need. For CI, servers and clients without sign-in, use [an API key](#with-an-api-key).

## Claude Code

```bash
claude mcp add --transport http dialfar https://dialfar.com/api/mcp
```

Then run `/mcp`, choose `dialfar` and **Authenticate**. Add `--scope user` to the command to use Dialfar in every project.

## Claude on the web and Claude Desktop

Open **Customize → Connectors**, click **+** and **Add custom connector**. Enter `https://dialfar.com/api/mcp`, click **Connect** and sign in.

## ChatGPT

Dialfar is not in ChatGPT's public directory yet. You add it in Developer mode, with the steps in the [docs](https://docs.dialfar.com/mcp#chatgpt).

## Cursor

Add this to `~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json` (one project). Cursor then asks you to sign in. If no browser window opens, use [an API key](#with-an-api-key).

```json
{
  "mcpServers": {
    "dialfar": { "url": "https://dialfar.com/api/mcp" }
  }
}
```

## VS Code

Run **MCP: Add Server**, choose **HTTP**, enter `https://dialfar.com/api/mcp` and name it `dialfar`.

## Codex

```bash
codex mcp add dialfar --url https://dialfar.com/api/mcp
codex mcp login dialfar   # only if the sign-in didn't open
```

Gemini CLI, Windsurf and other clients are in the [docs](https://docs.dialfar.com/mcp#other-clients).

## With an API key

Create a key on [dialfar.com](https://dialfar.com) in **Settings** under **AI & MCP API keys** and export it as `DIALFAR_API_KEY`.

```bash
# Claude Code
claude mcp add --transport http dialfar https://dialfar.com/api/mcp \
  --header "Authorization: Bearer $DIALFAR_API_KEY"

# Codex
codex mcp add dialfar --url https://dialfar.com/api/mcp \
  --bearer-token-env-var DIALFAR_API_KEY
```

For Cursor, copy [`cursor.mcp.json`](cursor.mcp.json) and put your key in it. Keep that file out of version control.

## Documentation server

A second, read-only server lets an assistant search and read the Dialfar docs. It needs no account and no key.

```bash
claude mcp add --transport http dialfar-docs https://docs.dialfar.com/api/mcp
```

## Where calls happen

In Claude and ChatGPT, the Dialfar phone opens in the chat and you press **Call**. Claude Code, Cursor and other clients that can't show it give you a link that opens the call on dialfar.com.
