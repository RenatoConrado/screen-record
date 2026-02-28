import arcjet from '@arcjet/next';

if (!process.env.ARCJET_KEY)
  throw new Error('Arcjet env not configured');

const arcjetInstance = arcjet({
  key: process.env.ARCJET_KEY,
  rules: []
});

export default arcjetInstance;
