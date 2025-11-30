import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";

interface ResumeData {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    location: string;
    title: string;
  };
  summary: string;
  experience: Array<{
    company: string;
    position: string;
    duration: string;
    description: string;
  }>;
  education: Array<{
    institution: string;
    degree: string;
    duration: string;
    details: string;
  }>;
  skills: string[];
  certifications: string[];
}

interface ResumeEditorProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

const ResumeEditor = ({ data, onChange }: ResumeEditorProps) => {
  const updateField = (section: keyof ResumeData, field: string, value: any, index?: number) => {
    const newData = { ...data };
    
    if (index !== undefined) {
      (newData[section] as any)[index] = {
        ...(newData[section] as any)[index],
        [field]: value,
      };
    } else if (section === "personalInfo") {
      newData.personalInfo = { ...newData.personalInfo, [field]: value };
    } else {
      (newData as any)[section] = value;
    }
    
    onChange(newData);
  };

  const addItem = (section: "experience" | "education") => {
    const newData = { ...data };
    if (section === "experience") {
      newData.experience.push({
        company: "",
        position: "",
        duration: "",
        description: "",
      });
    } else {
      newData.education.push({
        institution: "",
        degree: "",
        duration: "",
        details: "",
      });
    }
    onChange(newData);
  };

  const removeItem = (section: "experience" | "education", index: number) => {
    const newData = { ...data };
    newData[section].splice(index, 1);
    onChange(newData);
  };

  const updateSkills = (value: string) => {
    onChange({ ...data, skills: value.split(",").map(s => s.trim()).filter(s => s) });
  };

  const updateCertifications = (value: string) => {
    onChange({ ...data, certifications: value.split(",").map(s => s.trim()).filter(s => s) });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Name</Label>
            <Input
              value={data.personalInfo.name}
              onChange={(e) => updateField("personalInfo", "name", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>Professional Title</Label>
            <Input
              value={data.personalInfo.title}
              onChange={(e) => updateField("personalInfo", "title", e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                type="email"
                value={data.personalInfo.email}
                onChange={(e) => updateField("personalInfo", "email", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input
                value={data.personalInfo.phone}
                onChange={(e) => updateField("personalInfo", "phone", e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Location</Label>
            <Input
              value={data.personalInfo.location}
              onChange={(e) => updateField("personalInfo", "location", e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Professional Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            value={data.summary}
            onChange={(e) => updateField("summary", "", e.target.value)}
            rows={4}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Experience</CardTitle>
          <Button size="sm" onClick={() => addItem("experience")}>
            <Plus className="w-4 h-4 mr-2" />
            Add
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          {data.experience.map((exp, index) => (
            <div key={index} className="space-y-4 p-4 border rounded-lg relative">
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-2 right-2"
                onClick={() => removeItem("experience", index)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
              <div className="space-y-2">
                <Label>Company</Label>
                <Input
                  value={exp.company}
                  onChange={(e) => updateField("experience", "company", e.target.value, index)}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Position</Label>
                  <Input
                    value={exp.position}
                    onChange={(e) => updateField("experience", "position", e.target.value, index)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Duration</Label>
                  <Input
                    value={exp.duration}
                    onChange={(e) => updateField("experience", "duration", e.target.value, index)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={exp.description}
                  onChange={(e) => updateField("experience", "description", e.target.value, index)}
                  rows={3}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Education</CardTitle>
          <Button size="sm" onClick={() => addItem("education")}>
            <Plus className="w-4 h-4 mr-2" />
            Add
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          {data.education.map((edu, index) => (
            <div key={index} className="space-y-4 p-4 border rounded-lg relative">
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-2 right-2"
                onClick={() => removeItem("education", index)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
              <div className="space-y-2">
                <Label>Institution</Label>
                <Input
                  value={edu.institution}
                  onChange={(e) => updateField("education", "institution", e.target.value, index)}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Degree</Label>
                  <Input
                    value={edu.degree}
                    onChange={(e) => updateField("education", "degree", e.target.value, index)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Duration</Label>
                  <Input
                    value={edu.duration}
                    onChange={(e) => updateField("education", "duration", e.target.value, index)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Details</Label>
                <Textarea
                  value={edu.details}
                  onChange={(e) => updateField("education", "details", e.target.value, index)}
                  rows={2}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Skills</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label>Skills (comma separated)</Label>
            <Input
              value={data.skills.join(", ")}
              onChange={(e) => updateSkills(e.target.value)}
              placeholder="e.g., JavaScript, React, Node.js"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Certifications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label>Certifications (comma separated)</Label>
            <Input
              value={data.certifications.join(", ")}
              onChange={(e) => updateCertifications(e.target.value)}
              placeholder="e.g., AWS Certified, PMP"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResumeEditor;