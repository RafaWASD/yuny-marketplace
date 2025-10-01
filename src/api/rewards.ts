import type { MockUser } from './auth';

function delay(ms = 300) { return new Promise((r) => setTimeout(r, ms)); }

export type Reward = { id: number; title: string; points: number };

const DEFAULT_REWARDS: Reward[] = [
  { id: 1, title: 'Cashback R$ 50', points: 50 },
  { id: 2, title: 'Fone Bluetooth Premium', points: 80 },
  { id: 3, title: 'Vale Compras R$ 100', points: 100 },
  { id: 4, title: 'Experiência Gastronômica', points: 150 },
];

export async function listRewards(): Promise<Reward[]> {
  await delay();
  return DEFAULT_REWARDS;
}

// Mock redeem: checks token and deducts points from stored yuny_user if present
export async function redeem(rewardId: number): Promise<{ success: boolean; remaining?: number }> {
  await delay();
  const token = localStorage.getItem('auth_token');
  if (!token) throw new Error('Not authenticated');
  const raw = localStorage.getItem('yuny_user');
  if (!raw) throw new Error('User not loaded');
  const user: MockUser = JSON.parse(raw);
  const reward = DEFAULT_REWARDS.find((r) => r.id === rewardId);
  if (!reward) throw new Error('Reward not found');
  if (user.points < reward.points) return { success: false };
  user.points -= reward.points;
  localStorage.setItem('yuny_user', JSON.stringify(user));
  return { success: true, remaining: user.points };
}
