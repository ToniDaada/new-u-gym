import type { AuthSession } from '@/types/auth';

/**
 * Mock auth until the gym backend exists. Swap the bodies for `apiClient`
 * calls; the signatures are what the screens depend on.
 */
const delay = (ms = 700) => new Promise((resolve) => setTimeout(resolve, ms));

export async function login(phone: string, password: string): Promise<AuthSession> {
  await delay();
  if (password.length < 6) throw new Error('Incorrect phone number or password.');
  return {
    token: `mock-token-${phone}`,
    user: { id: `m_${phone}`, firstName: 'Toni', lastName: 'Daada', phone },
  };
}

export type SignUpInput = {
  firstName: string;
  lastName: string;
  phone: string;
  password: string;
};

export async function signUp(input: SignUpInput): Promise<AuthSession> {
  await delay();
  return {
    token: `mock-token-${input.phone}`,
    user: {
      id: `m_${input.phone}`,
      firstName: input.firstName,
      lastName: input.lastName,
      phone: input.phone,
    },
  };
}
