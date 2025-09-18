import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Target, GraduationCap, Briefcase } from 'lucide-react';
import { GapAnalysis } from './gap-analysis';
import { recommendLearningResources } from '@/ai/flows/recommend-learning-resources';
import { findJobListings } from '@/ai/flows/find-job-listings';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

export default function CareerPage({
  params,
  searchParams,
}: {
  params: { career: string };
  searchParams: { skills?: string };
}) {
  const career = decodeURIComponent(params.career);
  const skills = searchParams.skills;

  if (!skills) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="space-y-2 mb-12">
        <p className="text-primary font-semibold">Career Deep Dive</p>
        <h1 className="text-4xl md:text-5xl font-bold font-headline">{career}</h1>
      </div>

      <div className="grid gap-12">
        <section>
          <Suspense fallback={<GapAnalysisSkeleton />}>
            <GapAnalysis userSkills={skills} desiredCareerPath={career} />
          </Suspense>
        </section>

        <section className="space-y-6">
          <h2 className="text-3xl font-bold font-headline flex items-center gap-3">
            <GraduationCap className="text-primary w-8 h-8" />
            Personalized Learning Plan
          </h2>
          <Suspense fallback={<LearningPlanSkeleton />}>
            <LearningPlan desiredCareerPath={career} />
          </Suspense>
        </section>

        <section className="space-y-6">
          <h2 className="text-3xl font-bold font-headline flex items-center gap-3">
            <Briefcase className="text-primary w-8 h-8" />
            Relevant Open Positions
          </h2>
          <Suspense fallback={<JobSearchSkeleton />}>
            <JobSearch desiredCareerPath={career} />
          </Suspense>
        </section>
      </div>
    </div>
  );
}

async function LearningPlan({ desiredCareerPath }: { desiredCareerPath: string }) {
  const learningResources = await recommendLearningResources({ desiredCareerPath });
  const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);
  const imageIds = ['course-1', 'course-2', 'course-3', 'course-4'];

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {learningResources.map((resource, index) => {
        const image = getImage(imageIds[index % imageIds.length]);
        return (
        <Card key={index} className="overflow-hidden flex flex-col">
          {image && 
            <Image
              src={image.imageUrl}
              alt={image.description}
              data-ai-hint={image.imageHint}
              width={400}
              height={225}
              className="w-full h-auto aspect-video object-cover"
            />
          }
          <CardHeader>
            <CardTitle className="text-lg">{resource.title}</CardTitle>
          </CardHeader>
          <CardContent className="flex-grow">
            <Badge>{resource.type}</Badge>
            <p className="text-sm text-muted-foreground mt-2">{resource.provider}</p>
          </CardContent>
          <CardFooter>
              <Button variant="outline" asChild className="w-full">
                  <Link href={resource.url} target="_blank">View Resource</Link>
              </Button>
          </CardFooter>
        </Card>
      )})}
    </div>
  )
}

async function JobSearch({ desiredCareerPath }: { desiredCareerPath: string }) {
    const jobListings = await findJobListings({ desiredCareerPath });
    const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);
    const logoIds = ['logo-1', 'logo-2', 'logo-3', 'logo-4'];

    return (
        <Card>
            <CardContent className="p-0">
                <div className="divide-y">
                    {jobListings.map((job, index) => {
                        const logo = getImage(logoIds[index % logoIds.length]);
                        return (
                            <div key={index} className="p-4 grid grid-cols-[auto,1fr,auto] items-center gap-4 hover:bg-muted/50">
                                {logo ? 
                                    <Image src={logo.imageUrl} alt={`${job.company} logo`} data-ai-hint={logo.imageHint} width={48} height={48} className="rounded-md" /> 
                                    : <div className="w-12 h-12 rounded-md bg-muted"></div>
                                }
                                <div>
                                    <p className="font-semibold">{job.title}</p>
                                    <p className="text-sm text-muted-foreground">{job.company} &middot; {job.location}</p>
                                </div>
                                <Button asChild variant="secondary">
                                    <Link href={job.url} target="_blank">Apply</Link>
                                </Button>
                            </div>
                        )
                    })}
                </div>
            </CardContent>
        </Card>
    );
}


function GapAnalysisSkeleton() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
            <Target className="text-primary w-8 h-8" />
            Skill Gap Analysis
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="font-semibold text-lg mb-2">Skill Gaps</h3>
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-2">Suggested Skills to Learn</h3>
          <div className="space-y-2">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function LearningPlanSkeleton() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {[...Array(4)].map((_, i) => (
        <Card key={i}>
            <Skeleton className="w-full h-auto aspect-video" />
            <CardHeader><Skeleton className="h-5 w-3/4" /></CardHeader>
            <CardContent><Skeleton className="h-4 w-1/4" /></CardContent>
            <CardFooter><Skeleton className="h-10 w-full" /></CardFooter>
        </Card>
      ))}
    </div>
  )
}

function JobSearchSkeleton() {
    return (
        <Card>
            <CardContent className="p-0">
                <div className="divide-y">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="p-4 grid grid-cols-[auto,1fr,auto] items-center gap-4">
                            <Skeleton className="w-12 h-12 rounded-md" /> 
                            <div className="space-y-2">
                                <Skeleton className="h-5 w-3/4" />
                                <Skeleton className="h-4 w-1/2" />
                            </div>
                            <Skeleton className="h-10 w-24" />
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
