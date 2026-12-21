export type AuthUser = {
  id: string;
  firstName: string;
  lastName: string;
  /** Phone number without the leading 0, e.g. 8012345678 */
  phone: string;
};

export type AuthSession = { token: string; user: AuthUser };
