export type Relationship =
  | 'spouse'
  | 'child'
  | 'parent'
  | 'sibling'
  | 'other';

export type BeneficiaryValues = {
  beneficiary: {
    name: string;
    relationship: Relationship;
    percentage: number;
    ssn?: string;
  };
};

/** Shape returned by GET /v1/accounts/:id/beneficiary */
export type BeneficiaryLookupResponse = {
  data: {
    holder: {
      full_name: string;
      relation_code: string;
      allocation_pct: number;
      tax_id?: string;
    };
  };
};

/** Shape expected by POST /v1/beneficiaries */
export type BeneficiarySubmitPayload = {
  holder_name: string;
  relation_code: string;
  allocation_pct: number;
  tax_id?: string;
};
