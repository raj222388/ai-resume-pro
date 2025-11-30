import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Download, Save, Target } from "lucide-react";
import { toast } from "sonner";
import ResumeTemplate from "@/components/ResumeTemplate";
import ResumeEditor from "@/components/ResumeEditor";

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

const Editor = () => {
  const { id } = useParams();
  const { user, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [templateId, setTemplateId] = useState("modern");
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user && id) {
      fetchResume();
    }
  }, [user, id]);

  const fetchResume = async () => {
    try {
      const { data, error } = await supabase
        .from("resumes")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;

      setResumeData(data.content as unknown as ResumeData);
      setTemplateId(data.template_id);
      setTitle(data.title);
    } catch (error) {
      console.error("Error fetching resume:", error);
      toast.error("Failed to load resume");
      navigate("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!resumeData) return;

    setSaving(true);
    try {
      const { error } = await supabase
        .from("resumes")
        .update({
          content: resumeData as any,
          template_id: templateId,
        })
        .eq("id", id);

      if (error) throw error;

      toast.success("Resume saved successfully!");
    } catch (error) {
      console.error("Error saving resume:", error);
      toast.error("Failed to save resume");
    } finally {
      setSaving(false);
    }
  };

  const handleDownload = () => {
    const element = document.getElementById("resume-preview");
    if (!element) return;

    // Create a simple download of the HTML
    const content = element.innerHTML;
    const blob = new Blob([`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>${title}</title>
        <style>
          body { font-family: Arial, sans-serif; max-width: 8.5in; margin: 0 auto; padding: 1in; }
          h1 { font-size: 24px; margin-bottom: 4px; }
          h2 { font-size: 18px; margin-top: 16px; margin-bottom: 8px; }
          h3 { font-size: 14px; margin-bottom: 4px; }
          p { font-size: 12px; line-height: 1.5; }
          .section { margin-bottom: 16px; }
        </style>
      </head>
      <body>${content}</body>
      </html>
    `], { type: "text/html" });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title.replace(/[^a-z0-9]/gi, '_')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast.success("Resume downloaded! You can print to PDF from your browser.");
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen gradient-hero flex items-center justify-center">
        <div className="animate-pulse">Loading...</div>
      </div>
    );
  }

  if (!resumeData) {
    return (
      <div className="min-h-screen gradient-hero flex items-center justify-center">
        <div>Resume not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate("/dashboard")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <h1 className="text-xl font-semibold">{title}</h1>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={() => navigate(`/ats-analyzer/${id}`)}
            >
              <Target className="w-4 h-4 mr-2" />
              ATS Score
            </Button>
            
            <Select value={templateId} onValueChange={setTemplateId}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select template" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="modern">Modern</SelectItem>
                <SelectItem value="classic">Classic</SelectItem>
                <SelectItem value="minimal">Minimal</SelectItem>
              </SelectContent>
            </Select>
            
            <Button variant="outline" onClick={handleSave} disabled={saving}>
              <Save className="w-4 h-4 mr-2" />
              {saving ? "Saving..." : "Save"}
            </Button>
            
            <Button onClick={handleDownload}>
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Edit Resume</h2>
            <ResumeEditor data={resumeData} onChange={setResumeData} />
          </div>
          
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Preview</h2>
            <div className="bg-white rounded-lg shadow-card p-8" id="resume-preview">
              <ResumeTemplate data={resumeData} templateId={templateId} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Editor;