import caseStudy from '@/sanity/schemas/documents/caseStudy';
import logoCard from '@/sanity/schemas/documents/logoCard';
import post from '@/sanity/schemas/documents/post';
import caseStudySlide from '@/sanity/schemas/objects/caseStudySlide';
import cvPage from '@/sanity/schemas/singletons/cvPage';
import portfolioPage from '@/sanity/schemas/singletons/portfolioPage';
import speakingPage from '@/sanity/schemas/singletons/speakingPage';
import thoughtsPage from '@/sanity/schemas/singletons/thoughtsPage';

export const schemaTypes = [portfolioPage, cvPage, speakingPage, thoughtsPage, post, logoCard, caseStudy, caseStudySlide];
