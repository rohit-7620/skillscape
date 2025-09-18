import { recommendCareerPaths } from '@/ai/flows/recommend-career-paths';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Briefcase } from 'lucide-react';
import Link from 'next/link';

export async function CareerPaths({ skills }: { skills: string }) {
  const paths = await recommendCareerPaths({ skills });

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold font-headline flex items-center gap-2">
        <Briefcase className="text-primary w-8 h-8"/>
        Recommended Career Paths
      </h2>
      {paths.length > 0 ? (
        <div className="grid gap-6">
          {paths.map((path, index) => (
            <Card key={index} className="transition-all hover:shadow-xl hover:-translate-y-1">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">{path.title}</CardTitle>
                <CardDescription>{path.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Trending Opportunities</h4>
                  <p className="text-sm text-muted-foreground">{path.trendingOpportunities}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Example Positions</h4>
                  <p className="text-sm text-muted-foreground">{path.examplePositions}</p>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild>
                  <Link href={`/career/${encodeURIComponent(path.title)}?skills=${encodeURIComponent(skills)}`}>
                    Analyze Skill Gaps
                    <ArrowRight />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
            <CardContent className="pt-6">
                <p className="text-muted-foreground">Could not generate career paths. Please try refining your skills.</p>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
