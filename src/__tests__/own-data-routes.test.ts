import { ownDataRoutes } from './helpers/own-data';

ownDataRoutes([
  { name: 'GET vip/membership', load: async () => (await import('@/app/api/bff/vip/membership/route')).GET, publicHalf: true },
], () => ({ data: { currentTier: 'FREE', tiers: [] } }));
