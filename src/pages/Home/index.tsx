import { Hero } from '../../components/Hero';
import { Features } from '../../components/Features';
import { About } from '../../components/About';
import { Steps } from '../../components/Steps';
import { FAQ } from '../../components/FAQ';

interface HomeProps {
  onOpenModal: () => void;
}

export function Home({ onOpenModal }: HomeProps) {
  return (
    <main>
      <Hero onOpenModal={onOpenModal} />
      <Features />
      <About />
      <Steps />
      <FAQ />
    </main>
  );
}
