import { SkillsForm } from '@/components/skills-form';
import { Wand2 } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="w-full">
      <section className="container mx-auto px-4 md:px-6 py-12 md:py-24 lg:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
              Powered by Generative AI
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter font-headline">
              Unlock Your Career Potential
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
              SkillScape analyzes your unique skills, experiences, and interests to chart a personalized course for your professional journey.
            </p>
            <div className="bg-card p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Wand2 className="text-accent" />
                Start Your Analysis
              </h2>
              <p className="text-muted-foreground mb-4">
                List your skills, past experiences, and interests below. Be as detailed as you like! The more you share, the better the recommendations.
              </p>
              <SkillsForm />
            </div>
          </div>
          <div className="hidden md:block">
            <Image
              src="https://picsum.photos/seed/compass-guidance/600/600"
              alt="An abstract image representing career paths and guidance with a compass"
              data-ai-hint="career guidance compass map"
              width={600}
              height={600}
              className="rounded-xl shadow-2xl"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
