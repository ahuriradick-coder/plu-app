import { useAuth } from "./auth";
import { getUserRole, ROLE_HIERARCHY } from "../components/RoleGuard";

export function useRole() {
  const { member } = useAuth() as any;
  const role = getUserRole(member);
  const level = ROLE_HIERARCHY[role] ?? 0;
  return {
    role,
    level,
    isAdmin: level >= 80,
    isReviewer: level >= 30,
    member,
  };
}
