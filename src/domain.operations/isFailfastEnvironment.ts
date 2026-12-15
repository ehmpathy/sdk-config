import type { SdkConfigEnvironment } from '@/src/domain.objects/SdkConfigEnvironment';

/**
 * .what = determines if environment should failfast on validation errors
 * .why = test/prep and prod-local should failfast; prod-cloud should warn only
 *
 * rationale:
 * - test/prep: always failfast to catch issues early
 * - prod/local: failfast because developer can fix immediately
 * - prod/cloud: warn only to avoid service crash on schema drift
 *
 * .note = prod/cloud warn-only is intentional per the vision's "validation"
 *         env-behavior table (schema drift warns in prod/cloud, never crashes)
 */
export const isFailfastEnvironment = (input: {
  environment: SdkConfigEnvironment;
}): boolean => {
  // test/prep environments always failfast
  if (input.environment.config === 'test') return true;
  if (input.environment.config === 'prep') return true;

  // extract server tier from 'local@unix' or 'cloud@aws.lambda' format
  const serverTier = input.environment.server.split('@')[0];

  // prod/local failfasts (developer can fix immediately)
  if (input.environment.config === 'prod' && serverTier === 'local')
    return true;

  // prod/cloud: warn only (service should not crash on schema drift)
  return false;
};
