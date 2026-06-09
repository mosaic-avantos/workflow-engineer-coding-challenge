import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { beneficiarySchema, type BeneficiaryFormValues } from './schema';

export type BeneficiaryFormProps = {
  initialData?: Partial<BeneficiaryFormValues>;
  readOnly?: boolean;
  onSubmit?: (values: BeneficiaryFormValues) => void;
};

const DEFAULTS: BeneficiaryFormValues = {
  beneficiary: {
    name: '',
    relationship: 'spouse',
    percentage: 0,
    ssn: '',
  },
};

/**
 * TODO: Complete this form.
 *
 * - Wire react-hook-form with zodResolver(beneficiarySchema)
 * - Show inline field errors
 * - Honor readOnly (disable inputs when true)
 * - Call onSubmit with validated values on submit
 */
export function BeneficiaryForm({
  initialData,
  readOnly = false,
  onSubmit,
}: BeneficiaryFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BeneficiaryFormValues>({
    defaultValues: { ...DEFAULTS, ...initialData },
    resolver: zodResolver(beneficiarySchema),
    mode: 'onTouched',
  });

  return (
    <form
      onSubmit={handleSubmit((values) => onSubmit?.(values))}
      style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 420 }}
    >
      <fieldset disabled={readOnly}>
        <legend>Beneficiary</legend>

        <label>
          Name
          <input {...register('beneficiary.name')} />
          {errors.beneficiary?.name && (
            <span role="alert">{errors.beneficiary.name.message}</span>
          )}
        </label>

        <label>
          Relationship
          <select {...register('beneficiary.relationship')}>
            <option value="spouse">Spouse</option>
            <option value="child">Child</option>
            <option value="parent">Parent</option>
            <option value="sibling">Sibling</option>
            <option value="other">Other</option>
          </select>
          {errors.beneficiary?.relationship && (
            <span role="alert">{errors.beneficiary.relationship.message}</span>
          )}
        </label>

        <label>
          Percentage
          <input
            type="number"
            {...register('beneficiary.percentage', { valueAsNumber: true })}
          />
          {errors.beneficiary?.percentage && (
            <span role="alert">{errors.beneficiary.percentage.message}</span>
          )}
        </label>

        {/* TODO: Add SSN field — required when relationship is spouse */}
      </fieldset>

      {!readOnly && <button type="submit">Save beneficiary</button>}
    </form>
  );
}
