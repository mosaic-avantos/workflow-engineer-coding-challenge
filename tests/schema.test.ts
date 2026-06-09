import { describe, expect, it } from 'vitest';

import { beneficiarySchema } from '../src/schema';

describe('beneficiarySchema', () => {
  it('accepts a valid spouse beneficiary with SSN', () => {
    const result = beneficiarySchema.safeParse({
      beneficiary: {
        name: 'Jane Doe',
        relationship: 'spouse',
        percentage: 50,
        ssn: '123-45-6789',
      },
    });

    expect(result.success).toBe(true);
  });

  it('rejects spouse beneficiary without SSN', () => {
    const result = beneficiarySchema.safeParse({
      beneficiary: {
        name: 'Jane Doe',
        relationship: 'spouse',
        percentage: 50,
      },
    });

    expect(result.success).toBe(false);
  });

  it('rejects percentage outside 1–100', () => {
    const result = beneficiarySchema.safeParse({
      beneficiary: {
        name: 'Jane Doe',
        relationship: 'child',
        percentage: 0,
      },
    });

    expect(result.success).toBe(false);
  });

  it.todo('rejects empty beneficiary name');
});
