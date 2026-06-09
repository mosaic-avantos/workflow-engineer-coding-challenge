import { z } from 'zod';

const relationshipSchema = z.enum([
  'spouse',
  'child',
  'parent',
  'sibling',
  'other',
]);

/**
 * TODO: Complete this schema.
 *
 * Requirements (see requirements.md):
 * - beneficiary.name: required, min 1 character
 * - beneficiary.relationship: required enum
 * - beneficiary.percentage: integer 1–100
 * - beneficiary.ssn: required when relationship === 'spouse'
 */
export const beneficiarySchema = z.object({
  beneficiary: z.object({
    name: z.string(),
    relationship: relationshipSchema,
    percentage: z.number(),
    ssn: z.string().optional(),
  }),
});

export type BeneficiaryFormValues = z.infer<typeof beneficiarySchema>;
