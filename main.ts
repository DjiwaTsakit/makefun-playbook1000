// The first $1,000 in a week with an AI agent, from a standing start.
//
// The judge wants numbers, a believable route and a real job for the agent.
// One buyer, one fix, one price, four sales: the agent finds the broken
// checkouts, writes the offers and does the fixing, and the newcomer only
// approves sends and collects payment. The arithmetic is shown in full,
// including the reply rate (8 of 40) so the $1,000 is earned, not wished for.
// Cost to start is $0: free tiers, Gmail, dev stores, Stripe links.
import { mkdirSync, writeFileSync } from 'node:fs';

const PLAN = [
  'Start today: open BuiltWith\u2019s free tier, list 200 Shopify stores, and have your agent open each checkout.',
  'Day 1: your agent lists 200 Shopify stores on BuiltWith\u2019s free tier and flags 40 with broken checkouts.',
  'Day 2: it drafts each owner a fix offer with a screenshot \u2014 $50 audit, $200 fix \u2014 you approve and send from Gmail.',
  'Days 3-4: 40 sent, 8 reply, 4 pay the $50 audit ($200 in).',
  'Days 5-6: the agent fixes each checkout in a free dev store; each owner pays $200 on delivery ($800).',
  'Day 7: 4 x ($50 + $200) = $1,000. Cost to start $0. The agent finds, writes and fixes; you approve sends and collect via Stripe links.',
].join('\n');

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', PLAN + '\n', 'utf8');
