import { analyzeSkillsAndMapToOntology } from '@/ai/flows/analyze-skills-and-map-to-ontology';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Lightbulb, Rows } from 'lucide-react';

export async function SkillAnalysis({ skills }: { skills: string }) {
  const analysis = await analyzeSkillsAndMapToOntology({ skills });

  const renderList = (text: string) => (
    <div className="flex flex-wrap gap-2">
      {text.split(/,|- /).map(item => item.trim()).filter(Boolean).map((item, index) => (
        <Badge key={index} variant="secondary" className="text-sm">{item}</Badge>
      ))}
    </div>
  );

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
          <h3 className="font-semibold text-lg mb-2 text-primary">Key Proficiencies</h3>
          {renderList(analysis.keyProficiencies)}
        </div>
        <Separator />
        <div>
          <h3 className="font-semibold text-lg mb-2 text-primary">Related Skills to Explore</h3>
          {renderList(analysis.relatedSkills)}
        </div>
        <Separator />
        <div>
          <h3 className="font-semibold text-lg mb-2 text-primary">Potential Career Areas</h3>
          {renderList(analysis.potentialCareerPaths)}
        </div>
      </CardContent>
    </Card>
  );
}
