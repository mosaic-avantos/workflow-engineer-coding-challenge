import type { BeneficiaryLookupResponse, BeneficiaryValues } from '../types';

/**
 * Maps a custodian lookup response into form values.
 *
 * BUG: This mapper does not match the contract in requirements.md.
 * Fix field paths and relation_code → relationship mapping.
 */
export function mapLookupResponseToForm(
  response: BeneficiaryLookupResponse,
): BeneficiaryValues {
  const holder = response.data.holder;

  return {
    beneficiary: {
      name: holder.full_name,
      relationship: holder.relation_code as BeneficiaryValues['beneficiary']['relationship'],
      percentage: holder.allocation_pct,
      ssn: holder.tax_id,
    },
  };
}
