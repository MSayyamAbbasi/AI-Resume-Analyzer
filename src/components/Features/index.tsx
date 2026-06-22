import {
  TbFileAnalytics,
  TbTargetArrow,
  TbZoomCode,
  TbBulb,
  TbMap2,
  TbRobot,
} from 'react-icons/tb';
import { SectionTitle } from '../SectionTitle';
import { FeatureCard } from '../cards/FeatureCard';
import { FEATURE_DATA } from '../../data';
import { Feature } from '../../types';

const ICONS = [
  <TbFileAnalytics />,
  <TbTargetArrow />,
  <TbZoomCode />,
  <TbBulb />,
  <TbMap2 />,
  <TbRobot />,
];

const FEATURES: Feature[] = FEATURE_DATA.map((f, i) => ({
  ...f,
  icon: ICONS[i],
}));

export function Features() {
  return (
    <section id="features" className="section-padding relative">
      <div className="absolute inset-0 bg-dark-800/50" />
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Capabilities"
          title="Powerful"
          highlight="Features"
          subtitle="Everything you need to optimize your resume and land your next opportunity."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.id} {...feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
