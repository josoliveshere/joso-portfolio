import { PortfolioPage } from '@/components/portfolio-page';
import { isLockedSlug } from '@/lib/locked-pages';
import { withLockedCaseStudiesStripped } from '@/lib/portfolio-utils';
import { getCvContent, getPortfolioContent, getSpeakingContent } from '@/sanity/lib';
import { getThoughtsPage } from '@/sanity/lib/thoughts-content';

export const revalidate = 60;

export default async function Home() {
  const [content, cvData, speakingData, thoughts] = await Promise.all([
    getPortfolioContent(),
    getCvContent(),
    getSpeakingContent(),
    getThoughtsPage()
  ]);
  return <PortfolioPage content={withLockedCaseStudiesStripped(content, isLockedSlug)} cvData={cvData} speakingData={speakingData} thoughtsLabel={thoughts?.heading} />;
}
