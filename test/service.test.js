const test = require("node:test");
const assert = require("node:assert/strict");
const { HelpdeskTicketManager } = require("../index");

test("lists the seeded helpdesk tickets and filters by status and priority", () => {
  assert.equal(JSON.parse(HelpdeskTicketManager.listTickets("ALL", "ALL")).length, 3);
  assert.deepEqual(
    JSON.parse(HelpdeskTicketManager.listTickets("open", "medium")).map((ticket) => ticket.id),
    ["HD-1002"],
  );
});

test("creates tickets with normalized priority and rejects invalid input", () => {
  const ticket = JSON.parse(HelpdeskTicketManager.createTicket(
    " VPN access ",
    "Cannot connect to the company VPN.",
    "Jordan Lee",
    "urgent",
  ));

  assert.match(ticket.id, /^HD-\d+$/);
  assert.equal(ticket.title, "VPN access");
  assert.equal(ticket.priority, "URGENT");
  assert.equal(ticket.status, "OPEN");
  assert.throws(
    () => HelpdeskTicketManager.createTicket("", "Issue details", "Jordan Lee", "LOW"),
    /required/,
  );
});

test("retrieves, updates, and closes tickets with clear missing-ticket errors", () => {
  const id = "HD-1002";
  assert.equal(JSON.parse(HelpdeskTicketManager.getTicketById(id)).id, id);
  assert.equal(JSON.parse(HelpdeskTicketManager.updateTicketStatus(id, "resolved")).status, "RESOLVED");
  assert.equal(JSON.parse(HelpdeskTicketManager.closeTicket(id)).status, "CLOSED");
  assert.throws(() => HelpdeskTicketManager.updateTicketStatus(id, "OPEN"), /is closed/);
  assert.throws(() => HelpdeskTicketManager.getTicketById("HD-9999"), /not found/);
});
