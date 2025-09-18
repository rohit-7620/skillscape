
'use client';

import { analyzeSkillsAndMapToOntology, AnalyzeSkillsOutput } from '@/ai/flows/analyze-skills-and-map-to-ontology';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Lightbulb, LoaderCircle, Volume2, BarChart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Bar, BarChart as RechartsBarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { Skeleton } from '@/components/ui/skeleton';


// Define the structure of the analysis outside of the component for reuse.
const getAnalysisStructure = (analysis: AnalyzeSkillsOutput) => [
  {
    title: 'Related Skills to Explore',
    text: analysis.relatedSkills,
  },
  {
    title: 'Potential Career Areas',
    text: analysis.potentialCareerPaths,
  },
];

const renderList = (text: string) => (
    <div className="flex flex-wrap gap-2">
      {text.split(/,|- /).map(item => item.trim()).filter(Boolean).map((item, index) => (
        <Badge key={index} variant="secondary" className="text-sm">{item}</Badge>
      ))}
    </div>
);

export function SkillAnalysis({ skills }: { skills: string }) {
  const [analysis, setAnalysis] = useState<AnalyzeSkillsOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);

  useEffect(() => {
    async function getAnalysis() {
      try {
        const result = await analyzeSkillsAndMapToOntology({ skills });
        setAnalysis(result);
      } catch (error) {
        console.error("Failed to fetch skill analysis:", error);
      } finally {
        setLoading(false);
      }
    }
    getAnalysis();
  }, [skills]);

  const handleTextToSpeech = async () => {
    if (!analysis) return;

    setIsGeneratingAudio(true);
    try {
      const proficiencyText = analysis.keyProficiencies.map(p => `${p.skill} at ${p.proficiency} percent proficiency.`).join(' ');
      const analysisSections = getAnalysisStructure(analysis);
      const textToRead = `Key Proficiencies: ${proficiencyText}. ` + analysisSections.map(section => `${section.title}. ${section.text}`).join('\n\n');
      
      const result = await textToSpeech(textToRead);
      setAudioUrl(result.media);
    } catch (error)
     {
      console.error("Failed to generate speech:", error);
    } finally {
      setIsGeneratingAudio(false);
    }
  };
  
  if (loading) {
    return <SkillAnalysisSkeleton />;
  }

  if (!analysis) {
    return (
        <Card className="sticky top-24 shadow-lg">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="text-accent" />
                    Your Skill DNA
                </CardTitle>
                <CardDescription>Could not load analysis.</CardDescription>
            </CardHeader>
        </Card>
    );
  }
  
  const analysisSections = getAnalysisStructure(analysis);

  return (
    <Card className="sticky top-24 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Lightbulb className="text-accent" />
            Your Skill DNA
        </CardTitle>
        <CardDescription>An AI-powered breakdown of your profile.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="font-semibold text-lg mb-4 text-primary flex items-center gap-2">
            <BarChart />
            Key Proficiencies
          </h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
                <RechartsBarChart
                    data={analysis.keyProficiencies}
                    layout="vertical"
                    margin={{ left: 10, right: 10, top: 10, bottom: 10 }}
                >
                    <XAxis type="number" hide />
                    <YAxis
                        dataKey="skill"
                        type="category"
                        width={80}
                        tickLine={false}
                        axisLine={false}
                        tick={{ fontSize: 12, fill: 'hsl(var(--foreground))' }}
                    />
                    <Tooltip
                        cursor={{ fill: 'hsl(var(--muted))' }}
                        contentStyle={{
                            backgroundColor: 'hsl(var(--background))',
                            borderColor: 'hsl(var(--border))',
                            borderRadius: 'var(--radius)',
                        }}
                        labelStyle={{ color: 'hsl(var(--foreground))' }}
                    />
                    <Bar dataKey="proficiency" radius={[0, 4, 4, 0]} fill="hsl(var(--primary))" />
                </RechartsBarChart>
            </ResponsiveContainer>
          </div>
          <Separator className="my-6" />
        </div>
        {analysisSections.map(section => (
            <div key={section.title}>
                <h3 className="font-semibold text-lg mb-2 text-primary">{section.title}</h3>
                {renderList(section.text)}
                <Separator className="mt-6" />
            </div>
        ))}
      </CardContent>
      <CardFooter className="flex-col items-start gap-4">
        <Button onClick={handleTextToSpeech} disabled={isGeneratingAudio}>
            {isGeneratingAudio ? (
                <>
                    <LoaderCircle className="animate-spin" /> Generating Audio...
                </>
            ) : (
                <>
                    <Volume2 /> Read Aloud
                </>
            )}
        </Button>
        {audioUrl && (
            <audio controls autoPlay className="w-full">
                <source src={audioUrl} type="audio/wav" />
                Your browser does not support the audio element.
            </audio>
        )}
      </CardFooter>
    </Card>
  );
}


function SkillAnalysisSkeleton() {
  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle className='flex items-center gap-2'>
            <Lightbulb className="text-accent" />
            Analyzing Your Skills...
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="font-semibold mb-4">Key Proficiencies</h3>
           <div className="h-[250px] w-full">
                <Skeleton className="h-full w-full" />
           </div>
        </div>
        <Separator />
        <div>
          <h3 className="font-semibold mb-2">Related Skills</h3>
          <div className="space-y-2">
            <Badge variant="secondary" className="text-sm w-3/4 h-5 animate-pulse"></Badge>
            <Badge variant="secondary" className="text-sm w-1/2 h-5 animate-pulse"></Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
