import Hero from '../components/Hero';
import Trust from '../components/Trust';
import Courses from '../components/Courses';
import Features from '../components/Features';
import DashboardPreview from '../components/DashboardPreview';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <Trust />
      <Courses />
      <Features />
      <DashboardPreview />
      <Testimonials />
      <CTA />
    </div>
  );
}
