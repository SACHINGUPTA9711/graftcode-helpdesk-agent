# IT Helpdesk Ticket Manager

**Hackathon:** Build with GraftCode  
**Selected track:** **Track 1: AI Agents & MCP (PS11)**

This project exposes helpdesk ticket operations as MCP tools through Graftcode Gateway (`gg`). It uses Node.js and stores sample and newly created tickets in memory for the lifetime of the running Gateway process.

## Architecture

`index.js` exports the `HelpdeskTicketManager` class, whose five public static methods implement ticket creation, listing/filtering, lookup, status updates, and closure. Graftcode Gateway analyzes the Node.js module and exposes its callable methods over MCP at `http://localhost:81/mcp`. The method JSDoc describes argument and return types; each method returns a JSON-encoded string (an object or array) for portable MCP output. There are no Express/FastAPI routes, REST controllers, or custom MCP server wrappers.

The service starts with three sample records. Changes exist only in the current process and reset when Gateway restarts. The Gateway also hosts Graftcode Vision for inspecting and trying the discovered methods.

## Requirements

- Windows PowerShell
- Node.js 20+ (for `node --test`)
- The included `gg.exe`
- A Graftcode Project Key from [Graftcode Portal](https://portal.graftcode.com/) for project registration and portal visibility. The Gateway can also run locally without a key.

## Local setup

From the project directory:

1. Gateway is included as `gg.exe`. If you need to install the Graftcode CLI separately, run `iwr grft.dev/get | iex` in PowerShell, then reopen the terminal.

2. Create `.env` from the example only if it does not already exist, then add or verify your Project Key:

   ```powershell
   if (-not (Test-Path .env)) { Copy-Item .env.example .env }
   notepad .env
   ```

   Replace the placeholder value with your key. Keep `.env` private; it is ignored by Git.

3. Load the key from `.env` into the current PowerShell process and start Gateway:

   ```powershell
   $keyLine = Get-Content .env | Where-Object { $_ -match '^GC_PROJECT_KEY=' } | Select-Object -First 1
   $env:GC_PROJECT_KEY = ($keyLine -replace '^GC_PROJECT_KEY=', '').Trim().Trim('"').Trim("'")
   if (-not $env:GC_PROJECT_KEY -or $env:GC_PROJECT_KEY -eq 'your_graftcode_project_key_here') { throw 'Set a real GC_PROJECT_KEY in .env before starting Gateway.' }
   .\gg.exe . --runtime nodejs
   ```

   Gateway reads `GC_PROJECT_KEY` from its process environment; it does not load `.env` files itself. `gg.exe .` hosts the current package with its default HTTP port (81) and WebSocket/Vision port (80). To run without portal registration, omit the first two PowerShell lines and run `.\gg.exe . --runtime nodejs`.

4. Confirm the methods are discovered in [Graftcode Vision](http://localhost:80/GV). Its “Try it out” action can call the methods directly.

5. Connect an MCP client to `http://localhost:81/mcp`:

   - **Cursor:** Add the contents of [`mcp-config.example.json`](./mcp-config.example.json) under Cursor's MCP server configuration, then reload the MCP server.
   - **Claude Desktop:** Add the same `mcpServers` entry to Claude Desktop's MCP configuration and restart Claude Desktop. If your installed Desktop version supports only stdio servers, use this equivalent bridge configuration:

     ```json
     {
       "mcpServers": {
         "graftcode-helpdesk": {
           "command": "npx",
           "args": ["-y", "mcp-remote", "http://localhost:81/mcp"]
         }
       }
     }
     ```

6. Run the local service tests in another terminal:

   ```powershell
   npm test
   ```

## Example agent prompts

- “List all open helpdesk tickets, showing their IDs, priorities, and requesters.”
- “Create a high-priority ticket for Priya Shah: the shared printer is offline on the third floor.”
- “Move ticket HD-1002 to in progress, then show me the updated ticket.”
- “Close ticket HD-1003 and confirm its final status.”

## MCP tools

- `createTicket(title, description, requester, priority)`
- `listTickets(status, priority)` — both arguments are required; use `ALL` for either filter to include all values.
- `getTicketById(id)`
- `updateTicketStatus(id, status)` — statuses: `OPEN`, `IN_PROGRESS`, `RESOLVED`; use `closeTicket` to close.
- `closeTicket(id)`
