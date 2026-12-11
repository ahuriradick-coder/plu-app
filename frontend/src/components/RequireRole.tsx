import { Navigate } from "react-router-dom";
import { useAuth } from "../lib/auth";

interface RequireRoleProps {
  children: React.ReactNode;
  allowedRoles: ("admin" | "reviewer" | "staff")[];
}

export function RequireRole({ children, allowedRoles }: RequireRoleProps) {
  const { member } = useAuth() as any;

  const userRoles: string[] = [];
  if (member?.isAdmin) userRoles.push("admin");
  if (member?.isReviewer) userRoles.push("reviewer");
  if (member?.role === "STAFF" || member?.isStaff) userRoles.push("staff");

  const hasAccess = allowedRoles.some(r => userRoles.includes(r));

  if (!hasAccess) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}
