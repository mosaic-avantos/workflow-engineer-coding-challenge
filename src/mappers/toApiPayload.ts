import type { BeneficiaryFormValues } from '../schema';
import type { BeneficiarySubmitPayload } from '../types';

/**
 * TODO: Map validated form values to the outbound custodian API payload.
 *
 * See requirements.md for the POST /v1/beneficiaries contract.
 */
export function toApiPayload(
  values: BeneficiaryFormValues,
): BeneficiarySubmitPayload {
  return {
    holder_name: values.beneficiary.name,
    relation_code: values.beneficiary.relationship,
    allocation_pct: values.beneficiary.percentage,
  };
}
