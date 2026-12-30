// The offline migration uses this complete synchronous lookup. Each browser route imports its group separately.
import { getPmFundamentalsContent } from './blog-content-pm-fundamentals';
import { getPmStrategyContent } from './blog-content-pm-strategy';
import { getDataDrivenContent } from './blog-content-data-driven';
import { getAiPmContent } from './blog-content-ai-pm';
import { getGrowthContent } from './blog-content-growth';
import { getExecutionContent } from './blog-content-execution';
import { getCareerContent } from './blog-content-career';

import { BLOG_CONTENT } from './blog-content-core';
export { BLOG_CONTENT };

export function getPostContent(slug: string): string | undefined {
  return (
    BLOG_CONTENT[slug] ??
    getPmFundamentalsContent(slug) ??
    getPmStrategyContent(slug) ??
    getDataDrivenContent(slug) ??
    getAiPmContent(slug) ??
    getGrowthContent(slug) ??
    getExecutionContent(slug) ??
    getCareerContent(slug)
  );
}
