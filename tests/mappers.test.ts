import { describe, expect, it } from 'vitest';

import { mapLookupResponseToForm } from '../src/api/beneficiaryLookup';
import { toApiPayload } from '../src/mappers/toApiPayload';
import type { BeneficiaryLookupResponse } from '../src/types';

describe('mapLookupResponseToForm', () => {
  it('maps custodian lookup response to form values', () => {
    const response: BeneficiaryLookupResponse = {
      data: {
        holder: {
          full_name: 'Jane Doe',
          relation_code: 'SPOUSE',
          allocation_pct: 50,
          tax_id: '123-45-6789',
        },
      },
    };

    expect(mapLookupResponseToForm(response)).toEqual({
      beneficiary: {
        name: 'Jane Doe',
        relationship: 'spouse',
        percentage: 50,
        ssn: '123-45-6789',
      },
    });
  });

  it('maps CHILD relation code to child relationship', () => {
    const response: BeneficiaryLookupResponse = {
      data: {
        holder: {
          full_name: 'Alex Doe',
          relation_code: 'CHILD',
          allocation_pct: 25,
        },
      },
    };

    expect(mapLookupResponseToForm(response)).toEqual({
      beneficiary: {
        name: 'Alex Doe',
        relationship: 'child',
        percentage: 25,
        ssn: undefined,
      },
    });
  });

  it.todo('handles unknown relation_code without coercing to form enum');
});

describe('toApiPayload', () => {
  it('maps form values to custodian submit payload', () => {
    expect(
      toApiPayload({
        beneficiary: {
          name: 'Jane Doe',
          relationship: 'spouse',
          percentage: 50,
          ssn: '123-45-6789',
        },
      }),
    ).toEqual({
      holder_name: 'Jane Doe',
      relation_code: 'SPOUSE',
      allocation_pct: 50,
      tax_id: '123-45-6789',
    });
  });

  it('omits tax_id when SSN is not provided', () => {
    expect(
      toApiPayload({
        beneficiary: {
          name: 'Alex Doe',
          relationship: 'child',
          percentage: 25,
        },
      }),
    ).toEqual({
      holder_name: 'Alex Doe',
      relation_code: 'CHILD',
      allocation_pct: 25,
    });
  });
});
