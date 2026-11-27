import { Hero } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { MadeInJcw } from '@/components/MadeInJcw';
import { Products } from '@/components/Products';
import { Reels } from '@/components/Reels';
import { Story } from '@/components/Story';
import { Industries } from '@/components/Industries';
import { India } from '@/components/India';
import { Sustainability } from '@/components/Sustainability';
import { CaseStudies } from '@/components/CaseStudies';
import { Contact } from '@/components/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <MadeInJcw />
      <Products />
      <Reels />
      <Story />
      <Industries />
      <India />
      <Sustainability />
      <CaseStudies />
      <Contact />
    </>
  );
}
