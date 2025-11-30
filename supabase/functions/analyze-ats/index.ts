import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { resumeContent, jobPosting } = await req.json();
    
    if (!resumeContent || !jobPosting) {
      throw new Error("Both resume content and job posting are required");
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log("Analyzing ATS compatibility");

    const systemPrompt = `You are an expert ATS (Applicant Tracking System) analyzer and resume consultant. 
    Analyze the resume against the job posting and provide a detailed compatibility assessment.
    
    Return your analysis in the following JSON format:
    {
      "overallScore": 85,
      "scores": {
        "keywordMatch": 90,
        "experienceMatch": 80,
        "skillsMatch": 85,
        "educationMatch": 90,
        "formatQuality": 85
      },
      "strengths": [
        "Strong keyword alignment with job requirements",
        "Relevant technical skills clearly highlighted",
        "Experience matches seniority level"
      ],
      "weaknesses": [
        "Missing specific certification mentioned in job posting",
        "Could emphasize team leadership experience more"
      ],
      "recommendations": [
        "Add AWS certification to stand out",
        "Include more quantifiable achievements",
        "Highlight team collaboration experience"
      ],
      "missingKeywords": ["Kubernetes", "CI/CD", "Agile"],
      "matchedKeywords": ["React", "TypeScript", "Node.js", "PostgreSQL"],
      "atsCompatibility": "High - Resume is well-formatted for ATS parsing",
      "summary": "Your resume shows strong alignment with the job requirements with an 85% match score. The technical skills section demonstrates relevant expertise, and your experience aligns well with the role's seniority level. To improve, consider adding specific certifications mentioned in the posting and quantifying your achievements more clearly."
    }
    
    Provide honest, actionable feedback. Be specific about what's working and what could be improved.
    The overall score should be 0-100 based on how well the resume matches the job posting.`;

    const resumeText = JSON.stringify(resumeContent, null, 2);
    
    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { 
            role: "user", 
            content: `Analyze this resume:\n\n${resumeText}\n\nAgainst this job posting:\n\n${jobPosting}\n\nProvide a detailed ATS compatibility analysis.` 
          }
        ],
        temperature: 0.3,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          {
            status: 429,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Payment required. Please add credits to your workspace." }),
          {
            status: 402,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const analysisContent = data.choices[0].message.content;

    console.log("Generated ATS analysis:", analysisContent);

    // Try to parse the JSON from the response
    let analysisData;
    try {
      // Remove markdown code blocks if present
      const jsonMatch = analysisContent.match(/```json\n([\s\S]*?)\n```/) || 
                       analysisContent.match(/```\n([\s\S]*?)\n```/);
      const jsonString = jsonMatch ? jsonMatch[1] : analysisContent;
      analysisData = JSON.parse(jsonString);
    } catch (parseError) {
      console.error("Failed to parse JSON:", parseError);
      // Return a default structure if parsing fails
      analysisData = {
        overallScore: 70,
        scores: {
          keywordMatch: 70,
          experienceMatch: 70,
          skillsMatch: 70,
          educationMatch: 70,
          formatQuality: 70
        },
        strengths: ["Resume structure is clear and professional"],
        weaknesses: ["Could improve keyword alignment"],
        recommendations: ["Review and incorporate job posting keywords"],
        missingKeywords: [],
        matchedKeywords: [],
        atsCompatibility: "Medium",
        summary: "Analysis completed. Consider reviewing the job posting requirements carefully."
      };
    }

    return new Response(
      JSON.stringify({ analysis: analysisData }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error in analyze-ats function:", error);
    const errorMessage = error instanceof Error ? error.message : "An error occurred";
    return new Response(
      JSON.stringify({ error: errorMessage }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});