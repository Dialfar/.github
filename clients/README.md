# MCP client configurations

The server is at `https://dialfar.com/api/mcp` (streamable HTTP). Claude and ChatGPT sign in through the browser; the steps are in the [docs](https://docs.dialfar.com/mcp). Other clients send an API key.

## Claude Code

```bash
claude mcp add --transport http dialfar https://dialfar.com/api/mcp \
  --header "Authorization: Bearer $DIALFAR_API_KEY"
```

## Cursor

Copy [`cursor.mcp.json`](cursor.mcp.json) to `~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json` (one project) and put your key in it. Keep the file out of version control.
