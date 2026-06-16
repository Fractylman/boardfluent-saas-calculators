export interface IntegrationCoverageOptions {
  /** Number of integrations live and available to customers. Must be non-negative. */
  liveIntegrations: number;
  /** Number of integrations the market or ICP expects. Must be positive. */
  expectedIntegrations: number;
}

export interface TopIntegrationAttachRateOptions {
  /** Number of accounts using the top integration. Must be non-negative. */
  accountsWithTopIntegration: number;
  /** Total number of active accounts. Must be positive. */
  totalAccounts: number;
}

/**
 * Integration Coverage
 *
 * Definition: liveIntegrations / expectedIntegrations. The fraction of integrations
 * the ICP expects that the product actually delivers. A low score is a common blocker
 * in competitive deals and a leading indicator of churn in integration-dependent workflows.
 *
 * Where teams go wrong: counting integrations that exist in name (documented in the API)
 * but are not functional, maintained, or used by any customer. Only count live, supported
 * integrations in the numerator.
 *
 * Healthy ranges:
 *   - Below 60%: meaningful coverage gap; likely appearing in loss reasons
 *   - 60-80%: adequate for most ICPs; prioritize the remaining gaps by deal volume
 *   - 80%+: strong; the roadmap gaps are niche or strategic
 */
export function coverage({
  liveIntegrations,
  expectedIntegrations,
}: IntegrationCoverageOptions): number {
  if (liveIntegrations === undefined || liveIntegrations === null) {
    throw new Error("coverage: liveIntegrations is required");
  }
  if (liveIntegrations < 0) {
    throw new Error("coverage: liveIntegrations must be non-negative");
  }
  if (!expectedIntegrations && expectedIntegrations !== 0) {
    throw new Error("coverage: expectedIntegrations is required");
  }
  if (expectedIntegrations <= 0) {
    throw new Error("coverage: expectedIntegrations must be positive");
  }
  return liveIntegrations / expectedIntegrations;
}

/**
 * Top Integration Attach Rate
 *
 * Definition: accountsWithTopIntegration / totalAccounts. The fraction of the customer
 * base using the most strategically important integration. High attach rates create
 * switching costs and deepen product stickiness.
 *
 * Where teams go wrong: measuring attach rate on a feature that customers must enable
 * but rarely actually use. Ensure the numerator counts accounts with active, meaningful
 * usage, not just those who have toggled the integration on.
 *
 * Healthy ranges:
 *   - Below 20%: the integration is not driving adoption; investigate why
 *   - 20-40%: developing; grow through onboarding and in-product prompts
 *   - 40-60%: solid; this integration is part of the core workflow for many customers
 *   - 60%+: strong; this integration is a meaningful retention driver
 */
export function topIntegrationAttachRate({
  accountsWithTopIntegration,
  totalAccounts,
}: TopIntegrationAttachRateOptions): number {
  if (accountsWithTopIntegration === undefined || accountsWithTopIntegration === null) {
    throw new Error("topIntegrationAttachRate: accountsWithTopIntegration is required");
  }
  if (accountsWithTopIntegration < 0) {
    throw new Error("topIntegrationAttachRate: accountsWithTopIntegration must be non-negative");
  }
  if (!totalAccounts && totalAccounts !== 0) {
    throw new Error("topIntegrationAttachRate: totalAccounts is required");
  }
  if (totalAccounts <= 0) {
    throw new Error("topIntegrationAttachRate: totalAccounts must be positive");
  }
  if (accountsWithTopIntegration > totalAccounts) {
    throw new Error(
      "topIntegrationAttachRate: accountsWithTopIntegration cannot exceed totalAccounts"
    );
  }
  return accountsWithTopIntegration / totalAccounts;
}
