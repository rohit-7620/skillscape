'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { ArrowRight, LoaderCircle } from 'lucide-react';

export function SkillsForm() {
  const [skills, setSkills] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!skills.trim()) return;
    setIsLoading(true);
    router.push(`/results?skills=${encodeURIComponent(skills)}`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Textarea
        placeholder="e.g., React, project management, public speaking, graphic design..."
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
        rows={5}
        className="w-full text-base"
        disabled={isLoading}
      />
      <Button type="submit" className="w-full md:w-auto" disabled={isLoading || !skills.trim()}>
        {isLoading ? (
          <>
            <LoaderCircle className="animate-spin" />
            Analyzing...
          </>
        ) : (
          <>
            Chart My Career Path
            <ArrowRight />
          </>
        )}
      </Button>
    </form>
  );
}
