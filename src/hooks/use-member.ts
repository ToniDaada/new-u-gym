import { MOCK_MEMBER } from '@/lib/mock-member';
import { useAuthStore } from '@/stores/auth-store';
import type { Member } from '@/types/member';

/** The signed-in member: auth identity layered over plan data (mock for now). */
export function useMember(): Member {
  const user = useAuthStore((s) => s.user);
  return user
    ? { ...MOCK_MEMBER, id: user.id, firstName: user.firstName, lastName: user.lastName, phone: user.phone }
    : MOCK_MEMBER;
}
