# IT Helpdesk Ticket Manager

**Hackathon:** Build with GraftCode  
**Selected Track:** Track 1 – AI Agents & MCP (PS11)

## Overview

This project exposes IT helpdesk ticket management operations as MCP tools through GraftCode Gateway.

Built using Node.js, it allows users to create, list, filter, retrieve, update, and close helpdesk tickets through MCP-compatible clients.

The application currently stores sample and newly created tickets in memory during the lifetime of the running Gateway process.

## Architecture

`index.js` exports the `HelpdeskTicketManager` class, which provides five public static methods:

- `createTicket()` – Create a new helpdesk ticket.
- `listTickets()` – List and filter tickets by status and priority.
- `getTicketById()` – Retrieve a ticket using its ID.
- `updateTicketStatus()` – Update an existing ticket's status.
- `closeTicket()` – Close a helpdesk ticket.

GraftCode Gateway analyzes the Node.js module and discovers its callable methods, exposing them as MCP tools.

Each method uses JSDoc documentation to describe its arguments and return values. Responses are returned as JSON-encoded strings.

There are no Express/FastAPI routes, REST controllers, or custom MCP server wrappers.

### Data Storage

The application starts with three sample tickets. New tickets and modifications are stored in memory and reset when the Gateway process restarts.

## Requirements

- Windows PowerShell
- Node.js 20+
- npm
- GraftCode Gateway CLI
- GraftCode Project Key (optional for local execution)

## Local Setup

### 1. Clone the Repository

```bash
git clone https://github.com/SACHINGUPTA9711/graftcode-helpdesk-agent.git
cd graftcode-helpdesk-agent
```

### 2. Install GraftCode CLI

Open PowerShell and execute:

```powershell
iwr grft.dev/get | iex
```

Reopen your terminal after installation.

### 3. Install Project Dependencies

```powershell
npm install
```

### 4. Configure Environment Variables (Optional)

If you have a GraftCode Project Key, create your `.env` file:

```powershell
Copy-Item .env.example .env
notepad .env
```

Add your Project Key:

```env
GC_PROJECT_KEY=your_graftcode_project_key_here
```

Keep `.env` private. Never commit it to GitHub.

### 5. Start GraftCode Gateway

For local execution without portal registration:

```powershell
gg . --runtime nodejs --port 8090
```

If using a Project Key, load it into the current PowerShell session first:

```powershell
$keyLine = Get-Content .env | Where-Object { $_ -match '^GC_PROJECT_KEY=' } | Select-Object -First 1
$env:GC_PROJECT_KEY = ($keyLine -replace '^GC_PROJECT_KEY=', '').Trim().Trim('"').Trim("'")

gg . --runtime nodejs --port 8090
```

The port 8090 was used in the development environment because port 80 was occupied.

### 6. Open Graftcode Vision

Visit:

http://localhost:8090

Use Graftcode Vision to inspect and execute the discovered methods.

### 7. Run Tests

Open another terminal in the project directory:

```powershell
npm test
```

## MCP Configuration

The MCP endpoint in the original project configuration is:

```text
http://localhost:81/mcp
```

Example configuration:

```json
{
  "mcpServers": {
    "graftcode-helpdesk": {
      "url": "http://localhost:81/mcp"
    }
  }
}
```

Use this configuration in an MCP-compatible client after confirming that the MCP endpoint is available.

## Example Agent Prompts

Try these prompts with an MCP-compatible AI client:

- List all open helpdesk tickets, showing their IDs, priorities, and requesters.
- Create a high-priority ticket for Priya Shah: the shared printer is offline on the third floor.
- Move ticket HD-1002 to in progress, then show me the updated ticket.
- Close ticket HD-1003 and confirm its final status.

## Available MCP Tools

| Tool | Description |
|---|---|
| `createTicket(title, description, requester, priority)` | Creates a new ticket |
| `listTickets(status, priority)` | Lists and filters tickets |
| `getTicketById(id)` | Retrieves a ticket |
| `updateTicketStatus(id, status)` | Updates ticket status |
| `closeTicket(id)` | Closes a ticket |

### Supported Priorities

- LOW
- MEDIUM
- HIGH
- URGENT

### Supported Statuses

- OPEN
- IN_PROGRESS
- RESOLVED
- CLOSED

## Testing

The project includes automated tests using Node.js's built-in test runner.

Run:

```powershell
npm test
```

**Latest test results:**
- Total tests: 3
- Passed: 3
- Failed: 0

## Limitations

- Ticket data is stored in memory.
- Data resets when Gateway restarts.
- No persistent database is currently configured.

## Author

Sachin Gupta

**GitHub:** https://github.com/SACHINGUPTA9711
