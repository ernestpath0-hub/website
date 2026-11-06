import type { CourseCurriculum } from '@/types/academy';
import { positioning_portfolioLessons } from './lessons';
import { pricing_pitchingLessons } from './lessons';
import { finding_keeping_clientsLessons } from './lessons';

export const digitalMarketingCurriculum: CourseCurriculum = {
  courseSlug: "digital-marketing-freelance",
  title: "30-Day Digital Marketing for Freelancers",
  description: "A practical 30-lesson freelance pathway: understand marketing and positioning, build a credible portfolio, price and pitch services, find clients and deliver work that earns repeat business.",
  modules: [
    { slug: "positioning-portfolio", title: "Positioning & Portfolio", description: "Build the foundations of a freelance service business and present work credibly.", lessons: positioning_portfolioLessons },
    { slug: "pricing-pitching", title: "Pricing & Pitching", description: "Price services responsibly and communicate value through proposals and outreach.", lessons: pricing_pitchingLessons },
    { slug: "finding-keeping-clients", title: "Finding & Keeping Clients", description: "Find suitable opportunities, deliver work professionally and create repeat business.", lessons: finding_keeping_clientsLessons },
  ],
};
