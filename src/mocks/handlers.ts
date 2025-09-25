// @ts-nocheck
import { rest } from 'msw';
import { login, me } from '../api/auth';
import { listRewards, redeem } from '../api/rewards';

export const handlers = [
  rest.post('/login', async (req, res, ctx) => {
    const body = await req.json();
    try {
      const { token, user } = await login(body.username, body.password);
      // store in localStorage for client-side mock
      try { localStorage.setItem('yuny_user', JSON.stringify(user)); } catch (e) {}
      return res(ctx.status(200), ctx.json({ token, user }));
    } catch (e: any) {
      return res(ctx.status(401), ctx.json({ message: e.message }));
    }
  }),

  rest.get('/me', async (req, res, ctx) => {
    try {
      const user = await me();
      return res(ctx.status(200), ctx.json(user));
    } catch (e: any) {
      return res(ctx.status(401), ctx.json({ message: e.message }));
    }
  }),

  rest.get('/rewards', async (req, res, ctx) => {
    const rewards = await listRewards();
    return res(ctx.status(200), ctx.json(rewards));
  }),

  rest.post('/rewards/:id/redeem', async (req, res, ctx) => {
    const id = Number(req.params.id);
    try {
      const result = await redeem(id);
      if (!result.success) return res(ctx.status(400), ctx.json({ message: 'Insufficient points' }));
      // respond with remaining points
      return res(ctx.status(200), ctx.json({ remaining: result.remaining }));
    } catch (e: any) {
      return res(ctx.status(401), ctx.json({ message: e.message }));
    }
  }),
];
