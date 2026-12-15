const tickets = [
  {
    id: "HD-1001",
    title: "Unable to connect to office Wi-Fi",
    description: "Laptop connects but cannot reach internal tools.",
    requester: "Maya Patel",
    priority: "HIGH",
    status: "IN_PROGRESS",
    createdAt: "2026-12-10T09:15:00.000Z",
  },
  {
    id: "HD-1002",
    title: "Request access to the design repository",
    description: "Please grant read access to the product design repository.",
    requester: "Noah Williams",
    priority: "MEDIUM",
    status: "OPEN",
    createdAt: "2026-12-11T14:30:00.000Z",
  },
  {
    id: "HD-1003",
    title: "Email client crashes on startup",
    description: "The desktop email client closes immediately after launch.",
    requester: "Ava Chen",
    priority: "LOW",
    status: "RESOLVED",
    createdAt: "2026-12-12T08:05:00.000Z",
  },
];

const validPriorities = ["LOW", "MEDIUM", "HIGH", "URGENT"];
const validStatuses = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"];
let nextTicketNumber = 1004;

/**
 * @typedef {object} Ticket
 * @property {string} id Unique helpdesk ticket ID.
 * @property {string} title Short summary of the issue.
 * @property {string} description Details about the issue.
 * @property {string} requester Name of the person who submitted the ticket.
 * @property {string} priority Ticket priority: LOW, MEDIUM, HIGH, or URGENT.
 * @property {string} status Ticket status: OPEN, IN_PROGRESS, RESOLVED, or CLOSED.
 * @property {string} createdAt Ticket creation time in ISO 8601 format.
 */

class HelpdeskTicketManager {
  /**
   * Create a support ticket.
   * @param {string} title Short summary of the issue.
   * @param {string} description Details about the issue.
   * @param {string} requester Name of the person submitting the ticket.
   * @param {string} priority Priority: LOW, MEDIUM, HIGH, or URGENT.
   * @returns {string} The newly created ticket as a JSON string.
   */
  static createTicket(title, description, requester, priority) {
    if (![title, description, requester].every((value) => typeof value === "string" && value.trim())) {
      throw new Error("Title, description, and requester are required.");
    }

    const normalizedPriority = String(priority).trim().toUpperCase();
    if (!validPriorities.includes(normalizedPriority)) {
      throw new Error(`Priority must be one of: ${validPriorities.join(", ")}.`);
    }

    const ticket = {
      id: `HD-${nextTicketNumber++}`,
      title: title.trim(),
      description: description.trim(),
      requester: requester.trim(),
      priority: normalizedPriority,
      status: "OPEN",
      createdAt: new Date().toISOString(),
    };
    tickets.push(ticket);
    return JSON.stringify(ticket);
  }

  /**
   * List tickets, optionally filtering by status and priority.
   * Pass ALL for either filter to include every value.
   * @param {string} status Status filter: OPEN, IN_PROGRESS, RESOLVED, CLOSED, or ALL.
   * @param {string} priority Priority filter: LOW, MEDIUM, HIGH, URGENT, or ALL.
   * @returns {string} Matching tickets as a JSON array string, newest tickets last.
   */
  static listTickets(status, priority) {
    const normalizedStatus = String(status).trim().toUpperCase();
    const normalizedPriority = String(priority).trim().toUpperCase();

    if (normalizedStatus !== "ALL" && !validStatuses.includes(normalizedStatus)) {
      throw new Error(`Status must be one of: ${validStatuses.join(", ")}, ALL.`);
    }
    if (normalizedPriority !== "ALL" && !validPriorities.includes(normalizedPriority)) {
      throw new Error(`Priority must be one of: ${validPriorities.join(", ")}, ALL.`);
    }

    const matches = tickets
      .filter((ticket) => normalizedStatus === "ALL" || ticket.status === normalizedStatus)
      .filter((ticket) => normalizedPriority === "ALL" || ticket.priority === normalizedPriority)
      .map((ticket) => ({ ...ticket }));
    return JSON.stringify(matches);
  }

  /**
   * Find one ticket by its ID.
   * @param {string} id Ticket ID, for example HD-1001.
   * @returns {string} The matching ticket as a JSON string.
   * @throws {Error} If no ticket has the supplied ID.
   */
  static getTicketById(id) {
    const ticket = tickets.find((item) => item.id === String(id).trim().toUpperCase());
    if (!ticket) {
      throw new Error(`Ticket ${id} was not found.`);
    }
    return JSON.stringify(ticket);
  }

  /**
   * Change a ticket's status, except to CLOSED (use closeTicket for that).
   * @param {string} id Ticket ID.
   * @param {string} status New status: OPEN, IN_PROGRESS, or RESOLVED.
   * @returns {string} The updated ticket as a JSON string.
   * @throws {Error} If the ticket is missing, closed, or the status is invalid.
   */
  static updateTicketStatus(id, status) {
    const ticket = tickets.find((item) => item.id === String(id).trim().toUpperCase());
    if (!ticket) {
      throw new Error(`Ticket ${id} was not found.`);
    }
    if (ticket.status === "CLOSED") {
      throw new Error(`Ticket ${ticket.id} is closed and cannot be updated.`);
    }

    const normalizedStatus = String(status).trim().toUpperCase();
    if (!["OPEN", "IN_PROGRESS", "RESOLVED"].includes(normalizedStatus)) {
      throw new Error("Status must be OPEN, IN_PROGRESS, or RESOLVED. Use closeTicket to close a ticket.");
    }

    ticket.status = normalizedStatus;
    return JSON.stringify(ticket);
  }

  /**
   * Close a ticket. Closing an already closed ticket is safe and returns it unchanged.
   * @param {string} id Ticket ID.
   * @returns {string} The closed ticket as a JSON string.
   * @throws {Error} If no ticket has the supplied ID.
   */
  static closeTicket(id) {
    const ticket = tickets.find((item) => item.id === String(id).trim().toUpperCase());
    if (!ticket) {
      throw new Error(`Ticket ${id} was not found.`);
    }

    ticket.status = "CLOSED";
    return JSON.stringify(ticket);
  }
}

module.exports = { HelpdeskTicketManager };
