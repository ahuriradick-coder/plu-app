/**
 * Permission middleware — real backend enforcement of RBAC.
 * SUPER_ADMIN bypasses all permission checks.
 */
import prisma from "../lib/prisma.js";

async function loadPermissions(member) {
  if (member._permissions) return member._permissions;

  const userRoles = await prisma.userRole.findMany({
    where: { memberId: member.id },
    include: {
      role: {
        include: { rolePermissions: { include: { permission: true } } },
      },
    },
  });

  const roleNames = userRoles.map(function(ur) { return ur.role.name; });
  if (roleNames.indexOf("SUPER_ADMIN") !== -1) {
    member._permissions = new Set(["*"]);
    member._roles = roleNames;
    return member._permissions;
  }

  const permSet = new Set();
  for (const ur of userRoles) {
    for (const rp of ur.role.rolePermissions) {
      permSet.add(rp.permission.name);
    }
  }
  member._permissions = permSet;
  member._roles = roleNames;
  return permSet;
}

export function requirePermission(permission) {
  return async function(req, res, next) {
    try {
      if (!req.member) return res.status(401).json({ error: "Not authenticated" });
      const perms = await loadPermissions(req.member);
      if (perms.has("*") || perms.has(permission)) return next();
      return res.status(403).json({
        error: "Forbidden",
        required: permission,
        yourRoles: req.member._roles || [],
      });
    } catch (err) { next(err); }
  };
}

export function requireAnyRole() {
  const roleNames = Array.prototype.slice.call(arguments);
  return async function(req, res, next) {
    try {
      if (!req.member) return res.status(401).json({ error: "Not authenticated" });
      await loadPermissions(req.member);
      const roles = req.member._roles || [];
      if (roles.indexOf("SUPER_ADMIN") !== -1) return next();
      for (const r of roleNames) {
        if (roles.indexOf(r) !== -1) return next();
      }
      return res.status(403).json({ error: "Forbidden", requiredRoles: roleNames, yourRoles: roles });
    } catch (err) { next(err); }
  };
}