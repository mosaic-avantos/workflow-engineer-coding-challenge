import type { Relationship } from '../types';

/** Maps custodian API relation codes to internal form enum values. */
export const RELATION_CODE_TO_FORM: Record<string, Relationship> = {
  SPOUSE: 'spouse',
  CHILD: 'child',
  PARENT: 'parent',
  SIBLING: 'sibling',
  OTHER: 'other',
};

/** Maps internal form enum values to custodian API relation codes. */
export const FORM_TO_RELATION_CODE: Record<Relationship, string> = {
  spouse: 'SPOUSE',
  child: 'CHILD',
  parent: 'PARENT',
  sibling: 'SIBLING',
  other: 'OTHER',
};

export function toFormRelationship(
  relationCode: string,
): Relationship | undefined {
  return RELATION_CODE_TO_FORM[relationCode];
}

export function toRelationCode(relationship: Relationship): string {
  return FORM_TO_RELATION_CODE[relationship];
}
