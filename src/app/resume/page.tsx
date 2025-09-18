
'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Download, PlusCircle, Trash2, Wand2 } from "lucide-react";
import { generateWorkExperience } from "@/ai/flows/generate-work-experience";

type WorkExperience = {
  id: number;
  jobTitle: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  responsibilities: string;
};

export default function ResumePage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [summary, setSummary] = useState("");
  const [skills, setSkills] = useState("");
  const [workExperiences, setWorkExperiences] = useState<WorkExperience[]>([
    { id: 1, jobTitle: "", company: "", location: "", startDate: "", endDate: "", responsibilities: "" },
  ]);
  const [generatingExperienceId, setGeneratingExperienceId] = useState<number | null>(null);

  const addExperience = () => {
    setWorkExperiences([
      ...workExperiences,
      { id: Date.now(), jobTitle: "", company: "", location: "", startDate: "", endDate: "", responsibilities: "" },
    ]);
  };

  const removeExperience = (id: number) => {
    setWorkExperiences(workExperiences.filter((exp) => exp.id !== id));
  };

  const handleExperienceChange = (id: number, field: keyof Omit<WorkExperience, 'id'>, value: string) => {
    setWorkExperiences(
      workExperiences.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp))
    );
  };
  
  const handleGenerateExperience = async (id: number) => {
    const experience = workExperiences.find(exp => exp.id === id);
    if (!experience || !experience.jobTitle || !experience.company) {
        // Maybe show a toast message to the user
        alert("Please fill in Job Title and Company first.");
        return;
    }
    setGeneratingExperienceId(id);
    try {
        const result = await generateWorkExperience({ jobTitle: experience.jobTitle, company: experience.company });
        handleExperienceChange(id, 'responsibilities', result.responsibilities);
    } catch (error) {
        console.error("Failed to generate work experience:", error);
        alert("Sorry, we couldn't generate the description. Please try again.");
    } finally {
        setGeneratingExperienceId(null);
    }
  };

  const handlePrint = () => {
    window.print();
  }


  return (
    <div className="container mx-auto px-4 md:px-6 py-12 print:py-0">
      <div className="space-y-2 mb-12 text-center print:hidden">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">Resume Builder</h1>
        <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
          Create a professional resume tailored to your target career path.
        </p>
      </div>

      <Card className="max-w-4xl mx-auto shadow-lg print:shadow-none print:border-none print:max-w-none">
        <CardHeader className="print:hidden">
          <CardTitle>Your Professional Resume</CardTitle>
          <CardDescription>Fill in the sections below. Your data is saved as you type.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-xl font-semibold border-b pb-2">Personal Information</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input id="fullName" placeholder="John Doe" value={fullName} onChange={e => setFullName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john.doe@example.com" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" type="tel" placeholder="(123) 456-7890" value={phone} onChange={e => setPhone(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="linkedin">LinkedIn Profile</Label>
                <Input id="linkedin" placeholder="linkedin.com/in/johndoe" value={linkedin} onChange={e => setLinkedin(e.target.value)} />
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-xl font-semibold border-b pb-2">Professional Summary</h3>
             <div className="space-y-2">
                <Label htmlFor="summary">Summary</Label>
                <Textarea id="summary" placeholder="A brief summary of your career objectives and key skills." value={summary} onChange={e => setSummary(e.target.value)} />
              </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold border-b pb-2">Work Experience</h3>
            {workExperiences.map((exp, index) => (
              <div key={exp.id} className="space-y-6 p-4 border rounded-lg relative print:border-none print:p-0">
                   <div className="grid md:grid-cols-2 gap-4">
                       <div className="space-y-2">
                          <Label>Job Title</Label>
                          <Input placeholder="Software Engineer" value={exp.jobTitle} onChange={e => handleExperienceChange(exp.id, 'jobTitle', e.target.value)} />
                      </div>
                       <div className="space-y-2">
                          <Label>Company</Label>
                          <Input placeholder="Tech Corp" value={exp.company} onChange={e => handleExperienceChange(exp.id, 'company', e.target.value)} />
                      </div>
                       <div className="space-y-2">
                          <Label>Location</Label>
                          <Input placeholder="San Francisco, CA" value={exp.location} onChange={e => handleExperienceChange(exp.id, 'location', e.target.value)} />
                      </div>
                      <div className="flex items-end gap-2">
                          <div className="space-y-2 w-full">
                              <Label>Start Date</Label>
                              <Input type="month" value={exp.startDate} onChange={e => handleExperienceChange(exp.id, 'startDate', e.target.value)} />
                          </div>
                          <div className="space-y-2 w-full">
                              <Label>End Date</Label>
                              <Input type="month" value={exp.endDate} onChange={e => handleExperienceChange(exp.id, 'endDate', e.target.value)} />
                          </div>
                      </div>
                  </div>
                  <div className="space-y-2">
                      <Label>Responsibilities & Achievements</Label>
                      <Textarea 
                          placeholder="- Developed and maintained web applications..." 
                          value={exp.responsibilities} 
                          onChange={e => handleExperienceChange(exp.id, 'responsibilities', e.target.value)}
                          rows={5}
                      />
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="mt-2 print:hidden"
                        onClick={() => handleGenerateExperience(exp.id)}
                        disabled={generatingExperienceId === exp.id}
                      >
                          <Wand2 className="mr-2 h-4 w-4" />
                          {generatingExperienceId === exp.id ? 'Generating...' : 'Generate with AI'}
                      </Button>
                  </div>
                   {workExperiences.length > 1 && (
                      <div className="absolute top-2 right-2 print:hidden">
                          <Button variant="ghost" size="icon" className="text-destructive" onClick={() => removeExperience(exp.id)}>
                              <Trash2 className="w-4 h-4"/>
                              <span className="sr-only">Delete Experience</span>
                          </Button>
                      </div>
                   )}
              </div>
            ))}
            <Button variant="outline" className="w-full print:hidden" onClick={addExperience}>
                <PlusCircle className="mr-2 h-4 w-4" /> Add Experience
            </Button>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-xl font-semibold border-b pb-2">Skills</h3>
             <div className="space-y-2">
                <Label htmlFor="skills">Key Skills</Label>
                <Textarea id="skills" placeholder="List your technical and soft skills, separated by commas." value={skills} onChange={e => setSkills(e.target.value)} />
              </div>
          </div>

        </CardContent>
        <CardFooter className="print:hidden">
          <Button onClick={handlePrint}>
            <Download className="mr-2 h-4 w-4" /> Download as PDF
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
