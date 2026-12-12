import assert from 'node:assert/strict';
import test from 'node:test';

import { discountParameters } from './stripe.ts';

const christmas = { coupon: 'christmas-2026', endsAt: '2027-02-01T08:00:00Z' };

test('until the discount ends, checkout carries its coupon and no code field', () => {
  assert.deepEqual(discountParameters(christmas, new Date('2027-02-01T07:59:59Z')), {
    'discounts[0][coupon]': 'christmas-2026',
  });
});

test('once the discount ends, checkout offers the code field again', () => {
  assert.deepEqual(discountParameters(christmas, new Date('2027-02-01T08:00:00Z')), {
    allow_promotion_codes: 'true',
  });
});
