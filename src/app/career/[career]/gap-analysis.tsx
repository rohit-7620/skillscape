import { analyzeSkillGaps } from '@/ai/flows/analyze-skill-gaps';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Target } from 'lucide-react';

interface GapAnalysisProps {
  userSkills: string;
  desiredCareerPath: string;
}

export async function GapAnalysis({ userSkills, desiredCareerPath }: GapAnalysisProps) {
  const analysis = await analyzeSkillGaps({ userSkills, desiredCareerPath });
  
  const renderSkillsList = (skills: string) => (
    <div className="flex flex-wrap gap-2">
      {skills.split(/,|- /).map(s => s.trim()).filter(Boolean).map((skill, index) => (
        <Badge key={index} variant="default" className="bg-accent text-accent-foreground hover:bg-accent/80 text-sm">{skill}</Badge>
      ))}
    </div>
  );

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-3xl">
          <Target className="text-primary w-8 h-8" />
          Skill Gap Analysis
        </CardTitle>
        <CardDescription>
          Here's what you need to bridge the gap between your current skills and a career in {desiredCareerPath}.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="font-semibold text-xl mb-3 text-primary">Identified Gaps</h3>
          <p className="text-muted-foreground leading-relaxed">
            {analysis.skillGaps}
          </p>
        </div>
        <Separator />
        <div>
          <h3 className="font-semibold text-xl mb-3 text-primary">Key Skills to Learn</h3>
          {renderSkillsList(analysis.suggestedSkillsToLearn)}
        </div>
      </CardContent>
    </Card>
  );
}
