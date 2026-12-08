/**
 * Case workflow state machine with role gating.
 */

export const STAGES = [
  "RECEIVED",
  "LEGAL_REVIEW",
  "INVESTIGATION",
  "PROSECUTION",
  "COURT",
  "VERDICT",
  "CLOSED",
];

export const TRANSITIONS = {
  RECEIVED: {
    LEGAL_REVIEW: ["LEGAL", "SUPER_ADMIN"],
    CLOSED: ["ADMIN", "SUPER_ADMIN"],
  },
  LEGAL_REVIEW: {
    RECEIVED: ["LEGAL", "SUPER_ADMIN"],
    INVESTIGATION: ["LEGAL", "SUPER_ADMIN"],
    CLOSED: ["SUPER_ADMIN"],
  },
  INVESTIGATION: {
    PROSECUTION: ["INVESTIGATION", "SUPER_ADMIN"],
    CLOSED: ["ADMIN", "SUPER_ADMIN"],
  },
  PROSECUTION: {
    COURT: ["PROSECUTION", "SUPER_ADMIN"],
    CLOSED: ["ADMIN", "SUPER_ADMIN"],
  },
  COURT: {
    VERDICT: ["COURT", "SUPER_ADMIN"],
  },
  VERDICT: {
    CLOSED: ["COURT", "ADMIN", "SUPER_ADMIN"],
  },
  CLOSED: {},
};

export function isTransitionAllowed(fromStage, toStage, roles) {
  if (!TRANSITIONS[fromStage]) return false;
  const required = TRANSITIONS[fromStage][toStage];
  if (!required) return false;
  if (roles.indexOf("SUPER_ADMIN") !== -1) return true;
  for (const r of required) {
    if (roles.indexOf(r) !== -1) return true;
  }
  return false;
}

export function allowedNextStages(fromStage, roles) {
  if (!TRANSITIONS[fromStage]) return [];
  const allowed = [];
  for (const to of Object.keys(TRANSITIONS[fromStage])) {
    if (isTransitionAllowed(fromStage, to, roles)) allowed.push(to);
  }
  return allowed;
}