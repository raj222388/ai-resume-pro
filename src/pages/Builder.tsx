import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Sparkles } from "lucide-react";
import { toast } from "sonner";

const Builder = () => {
  const { user, loading: authLoading } = useAuth();
  const [jobDescription, setJobDescription] = useState("");
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  const handleGenerate = async () => {
    if (!jobDescription.trim()) {
      toast.error("Please enter a job description");
      return;
    }

    if (!title.trim()) {
      toast.error("Please enter a resume title");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke("generate-resume", {
        body: { jobDescription },
      });

      if (error) {
        if (error.message?.includes("429") || error.message?.includes("rate limit")) {
          toast.error("Rate limit exceeded. Please try again later.");
        } else if (error.message?.includes("402") || error.message?.includes("payment")) {
          toast.error("Payment required. Please add credits to your workspace.");
        } else {
          toast.error("Failed to generate resume. Please try again.");
        }
        setLoading(false);
        return;
      }

      if (!data?.resumeData) {
        toast.error("Failed to generate resume. Please try again.");
        setLoading(false);
        return;
      }

      // Save the generated resume
      const { data: resume, error: saveError } = await supabase
        .from("resumes")
        .insert({
          user_id: user?.id,
          title,
          job_description: jobDescription,
          template_id: "modern",
          content: data.resumeData,
        })
        .select()
        .single();

      if (saveError) throw saveError;

      toast.success("Resume generated successfully!");
      navigate(`/editor/${resume.id}`);
    } catch (error) {
      console.error("Error generating resume:", error);
      toast.error("Failed to generate resume");
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen gradient-hero flex items-center justify-center">
        <div className="animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-hero">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8 text-center animate-slide-up">
            <h1 className="text-4xl font-bold mb-2">Create Your Resume</h1>
            <p className="text-muted-foreground">
              Paste the job description and let AI craft your perfect resume
            </p>
          </div>

          <Card className="shadow-card animate-scale-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                AI Resume Generator
              </CardTitle>
              <CardDescription>
                Our AI will analyze the job description and create a tailored resume for you
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Resume Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., Software Engineer at Google"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="job-description">Job Description</Label>
                <Textarea
                  id="job-description"
                  placeholder="Paste the job description here..."
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  rows={12}
                  className="resize-none"
                />
              </div>

              <Button
                size="lg"
                className="w-full shadow-glow"
                onClick={handleGenerate}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Generating Resume...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Generate Resume with AI
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Builder;