import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { SkillAnalysis } from './skill-analysis';
import { CareerPaths } from './career-paths';

export default function ResultsPage({
  searchParams,
}: {
  searchParams: { skills?: string };
}) {
  const skills = searchParams.skills;

  if (!skills) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="space-y-4 mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">Your Career Analysis</h1>
        <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
          Based on your skills, here is your personalized analysis and a set of recommended career paths to explore.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1 space-y-8">
            <Suspense fallback={<SkillAnalysisSkeleton />}>
                <SkillAnalysis skills={skills} />
            </Suspense>
        </div>
        <div className="lg:col-span-2">
            <Suspense fallback={<CareerPathsSkeleton />}>
                <CareerPaths skills={skills} />
            </Suspense>
        </div>
      </div>
    </div>
  );
}

function SkillAnalysisSkeleton() {
  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle>Analyzing Your Skills...</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="font-semibold mb-2">Key Proficiencies</h3>
          <div className="space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Related Skills</h3>
          <div className="space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function CareerPathsSkeleton() {
    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold font-headline">Recommended Career Paths</h2>
            <div className="grid gap-6">
                {[...Array(2)].map((_, i) => (
                    <Card key={i}>
                        <CardHeader>
                            <Skeleton className="h-6 w-1/2 mb-2" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-3/4" />
                        </CardHeader>
                        <CardContent>
                            <Skeleton className="h-4 w-1/4 mb-2" />
                            <Skeleton className="h-4 w-full" />
                        </CardContent>
                        <CardFooter>
                            <Skeleton className="h-10 w-36" />
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    )
}
