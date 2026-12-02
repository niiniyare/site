/**
 * Maturity labels: the one place a status is decided.
 *
 * Every module, capability group, capability and connection on the site
 * carries one of these. "Available" is reserved for the owner: nothing on
 * the site uses it until the owner promotes an item here (see README,
 * "Modules and statuses").
 */
export const statuses = ["Available", "In development", "Planned"] as const;
export type Status = (typeof statuses)[number];

/** Connections also use "By design": built into the data model, with nothing to switch on. */
export type ConnectionStatus = Status | "By design";

export const statusHelp: Record<ConnectionStatus, string> = {
  Available: "Built and ready to use.",
  "In development": "Being built now. Ask the team for the current state before relying on it.",
  Planned: "On the roadmap. Not built yet.",
  "By design": "Part of how the system is designed. Ask the team how it applies to your setup.",
};

/**
 * Module-level statuses. Owner defaults, December 2026: every module is
 * In development except Connections, which is Planned.
 */
export const moduleStatus = {
  "erp-core": "In development",
  finance: "In development",
  inventory: "In development",
  "business-intelligence": "In development",
  "multi-branch": "In development",
  "data-ownership": "In development",
  "point-of-sale": "In development",
  "restaurant-kitchen": "In development",
  "forecourt-management": "In development",
  connections: "Planned",
} as const satisfies Record<string, Status>;

export type ModuleSlug = keyof typeof moduleStatus;
