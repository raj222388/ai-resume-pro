import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { FileText, Sparkles, Layout, Download, ChevronRight } from "lucide-react";

const Index = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      navigate("/dashboard");
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen gradient-hero flex items-center justify-center">
        <div className="animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-hero">
      <header className="border-b border-border/50 bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">AI Resume Builder</span>
          </div>
          <Button onClick={() => navigate("/auth")}>
            Get Started
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-24 text-center">
          <div className="max-w-4xl mx-auto animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              AI-Powered Resume Generation
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Create Professional Resumes
              <br />
              in Minutes with AI
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Simply paste a job description and let our AI craft a tailored, professional resume
              for you. Edit, customize, and download in multiple formats.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="shadow-glow" onClick={() => navigate("/auth")}>
                <Sparkles className="w-5 h-5 mr-2" />
                Start Building Free
              </Button>
              <Button size="lg" variant="outline">
                View Examples
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-24">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Everything You Need to Stand Out
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Our AI-powered platform helps you create resumes that get noticed by recruiters
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-card/50 backdrop-blur-sm p-8 rounded-2xl shadow-card hover:shadow-glow transition-all animate-scale-in border border-border/50">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">AI-Powered Generation</h3>
                <p className="text-muted-foreground">
                  Our AI analyzes job descriptions and creates tailored resumes that highlight
                  your relevant skills and experience.
                </p>
              </div>

              <div className="bg-card/50 backdrop-blur-sm p-8 rounded-2xl shadow-card hover:shadow-glow transition-all animate-scale-in border border-border/50" style={{ animationDelay: "0.1s" }}>
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mb-4">
                  <Layout className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Multiple Templates</h3>
                <p className="text-muted-foreground">
                  Choose from professional templates including Modern, Classic, and Minimal
                  designs to match your style.
                </p>
              </div>

              <div className="bg-card/50 backdrop-blur-sm p-8 rounded-2xl shadow-card hover:shadow-glow transition-all animate-scale-in border border-border/50" style={{ animationDelay: "0.2s" }}>
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                  <Download className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Easy Export</h3>
                <p className="text-muted-foreground">
                  Download your resume as HTML and print to PDF from your browser. Ready to
                  send in seconds.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 py-24">
          <div className="max-w-4xl mx-auto text-center bg-card/50 backdrop-blur-sm p-12 rounded-3xl shadow-card border border-border/50">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Build Your Perfect Resume?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of job seekers who have landed their dream jobs with AI-powered resumes
            </p>
            <Button size="lg" className="shadow-glow" onClick={() => navigate("/auth")}>
              <Sparkles className="w-5 h-5 mr-2" />
              Get Started for Free
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/50 bg-card/30 backdrop-blur-sm py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 AI Resume Builder. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;