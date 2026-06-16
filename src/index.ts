// Core Financial & Profitability
export { ruleOf40 } from "./financial/rule-of-40.js";
export type { RuleOf40Options } from "./financial/rule-of-40.js";

export { ruleOfX } from "./financial/rule-of-x.js";
export type { RuleOfXOptions } from "./financial/rule-of-x.js";

export { grossMargin } from "./financial/gross-margin.js";
export type { GrossMarginOptions, GrossMarginResult } from "./financial/gross-margin.js";

export { ebitdaMargin } from "./financial/ebitda-margin.js";
export type { EbitdaMarginOptions } from "./financial/ebitda-margin.js";

export { fcfMargin } from "./financial/fcf-margin.js";
export type { FcfMarginOptions } from "./financial/fcf-margin.js";

export { revenueGrowth } from "./financial/revenue-growth.js";
export type { RevenueGrowthOptions } from "./financial/revenue-growth.js";

export { revenuePerEmployee } from "./financial/revenue-per-employee.js";
export type { RevenuePerEmployeeOptions } from "./financial/revenue-per-employee.js";

export { burnMultiple } from "./financial/burn-multiple.js";
export type { BurnMultipleOptions } from "./financial/burn-multiple.js";

export { runway } from "./financial/runway.js";
export type { RunwayOptions } from "./financial/runway.js";

export { quickRatio } from "./financial/quick-ratio.js";
export type { QuickRatioOptions } from "./financial/quick-ratio.js";

// SaaS Revenue & Retention
export { arrFromMrr, mrrFromArr, arpa } from "./revenue/recurring-revenue.js";
export type {
  ArrFromMrrOptions,
  MrrFromArrOptions,
  ArpaOptions,
} from "./revenue/recurring-revenue.js";

export { nrr } from "./revenue/nrr.js";
export type { NrrOptions } from "./revenue/nrr.js";

export { grr } from "./revenue/grr.js";
export type { GrrOptions } from "./revenue/grr.js";

export { logoChurn, grossRevenueChurn, netRevenueChurn } from "./revenue/churn.js";
export type {
  LogoChurnOptions,
  GrossRevenueChurnOptions,
  NetRevenueChurnOptions,
} from "./revenue/churn.js";

export { netNewArr } from "./revenue/net-new-arr.js";
export type { NetNewArrOptions } from "./revenue/net-new-arr.js";

export { cac } from "./revenue/cac.js";
export type { CacOptions } from "./revenue/cac.js";

export { cacPayback } from "./revenue/cac-payback.js";
export type { CacPaybackOptions } from "./revenue/cac-payback.js";

export { ltv } from "./revenue/ltv.js";
export type { LtvOptions } from "./revenue/ltv.js";

export { ltvToCac } from "./revenue/ltv-to-cac.js";
export type { LtvToCacOptions } from "./revenue/ltv-to-cac.js";

export { magicNumber } from "./revenue/magic-number.js";
export type { MagicNumberOptions } from "./revenue/magic-number.js";

// GTM & Sales Efficiency
export { salesCapacity } from "./gtm/sales-capacity.js";
export type { SalesCapacityOptions } from "./gtm/sales-capacity.js";

export { rampedQuotaCoverage } from "./gtm/ramped-quota-coverage.js";
export type { RampedQuotaCoverageOptions } from "./gtm/ramped-quota-coverage.js";

// Pricing & GTM Diagnostic
export { topSegmentShare, herfindahlIndex } from "./pricing/segment-concentration.js";
export type {
  TopSegmentShareOptions,
  HerfindahlIndexOptions,
} from "./pricing/segment-concentration.js";

export { coverage, topIntegrationAttachRate } from "./pricing/integration-coverage.js";
export type {
  IntegrationCoverageOptions,
  TopIntegrationAttachRateOptions,
} from "./pricing/integration-coverage.js";

export { priceRealization } from "./pricing/price-realization.js";
export type { PriceRealizationOptions } from "./pricing/price-realization.js";

export { discountWaterfall } from "./pricing/discount-waterfall.js";
export type {
  DiscountWaterfallOptions,
  DiscountWaterfallResult,
} from "./pricing/discount-waterfall.js";
