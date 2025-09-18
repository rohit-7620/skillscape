import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Download, PlusCircle, Trash2 } from "lucide-react";

export default function ResumePage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="space-y-2 mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-headline">Resume Builder</h1>
        <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
          Create a professional resume tailored to your target career path.
        </p>
      </div>

      <Card className="max-w-4xl mx-auto shadow-lg">
        <CardHeader>
          <CardTitle>Your Professional Resume</CardTitle>
          <CardDescription>Fill in the sections below. Your data is saved automatically.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-xl font-semibold border-b pb-2">Personal Information</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input id="fullName" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john.doe@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" type="tel" placeholder="(123) 456-7890" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="linkedin">LinkedIn Profile</Label>
                <Input id="linkedin" placeholder="linkedin.com/in/johndoe" />
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-xl font-semibold border-b pb-2">Professional Summary</h3>
             <div className="space-y-2">
                <Label htmlFor="summary">Summary</Label>
                <Textarea id="summary" placeholder="A brief summary of your career objectives and key skills." />
              </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold border-b pb-2">Work Experience</h3>
            <div className="space-y-6 p-4 border rounded-lg">
                 <div className="grid md:grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <Label>Job Title</Label>
                        <Input placeholder="Software Engineer" />
                    </div>
                     <div className="space-y-2">
                        <Label>Company</Label>
                        <Input placeholder="Tech Corp" />
                    </div>
                     <div className="space-y-2">
                        <Label>Location</Label>
                        <Input placeholder="San Francisco, CA" />
                    </div>
                    <div className="flex items-end gap-2">
                        <div className="space-y-2 w-full">
                            <Label>Start Date</Label>
                            <Input type="month" />
                        </div>
                        <div className="space-y-2 w-full">
                            <Label>End Date</Label>
                            <Input type="month" />
                        </div>
                    </div>
                </div>
                <div className="space-y-2">
                    <Label>Responsibilities & Achievements</Label>
                    <Textarea placeholder="- Developed and maintained web applications..."/>
                </div>
                 <div className="text-right">
                    <Button variant="ghost" size="icon" className="text-destructive">
                        <Trash2 className="w-4 h-4"/>
                        <span className="sr-only">Delete Experience</span>
                    </Button>
                </div>
            </div>
            <Button variant="outline" className="w-full">
                <PlusCircle className="mr-2 h-4 w-4" /> Add Experience
            </Button>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-xl font-semibold border-b pb-2">Skills</h3>
             <div className="space-y-2">
                <Label htmlFor="skills">Key Skills</Label>
                <Textarea id="skills" placeholder="List your technical and soft skills, separated by commas." />
              </div>
          </div>

        </CardContent>
        <CardFooter>
          <Button>
            <Download className="mr-2 h-4 w-4" /> Download as PDF
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
