// Mock auth service used in front-end while backend is in development.
// This module simulates login and /me.
export type MockUser = {
  id: string;
  name: string;
  email: string;
  points: number;
};

const MOCK_USERS: Record<string, MockUser> = {
  joao: { id: 'joao', name: 'João da Silva', email: 'joao@yuny.com', points: 12345 },
  maria: { id: 'maria', name: 'Maria Souza', email: 'maria@yuny.com', points: 67890 },
};

function delay(ms = 400) {
  return new Promise((res) => setTimeout(res, ms));
}

export async function login(username: string, _password?: string) {
  await delay();
  const found = MOCK_USERS[username];
  if (!found) throw new Error('Invalid credentials');
  // In a real backend you'd receive a token. We'll store a mock token.
  const token = `mock-token-${username}`;
  try { localStorage.setItem('auth_token', token); } catch (e) { /* ignore */ }
  return { token, user: found };
}

export async function me() {
  await delay();
  const token = localStorage.getItem('auth_token');
  if (!token) throw new Error('Not authenticated');
  const username = token.replace('mock-token-', '');
  const user = MOCK_USERS[username];
  if (!user) throw new Error('User not found');
  return user;
}

export function logout() {
  try { localStorage.removeItem('auth_token'); } catch (e) { /* ignore */ }
}
