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
    const { jobDescription } = await req.json();
    
    if (!jobDescription) {
      throw new Error("Job description is required");
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log("Generating resume for job description");

    const systemPrompt = `You are a professional resume writer. Generate a detailed resume based on the job description provided. 
    Return the resume in the following JSON format:
    {
      "personalInfo": {
        "name": "Your Name",
        "email": "email@example.com",
        "phone": "+1234567890",
        "location": "City, Country",
        "title": "Professional Title"
      },
      "summary": "A compelling professional summary highlighting relevant skills and experience",
      "experience": [
        {
          "company": "Company Name",
          "position": "Job Title",
          "duration": "Start Date - End Date",
          "description": "Detailed description of responsibilities and achievements"
        }
      ],
      "education": [
        {
          "institution": "University Name",
          "degree": "Degree Name",
          "duration": "Start Year - End Year",
          "details": "Additional details or achievements"
        }
      ],
      "skills": ["Skill 1", "Skill 2", "Skill 3"],
      "certifications": ["Certification 1", "Certification 2"]
    }
    
    Make sure the resume is tailored to the job description, highlighting relevant skills and experiences. 
    Be creative but professional. Include realistic data that would be appropriate for the role.`;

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
          { role: "user", content: `Generate a resume for the following job description:\n\n${jobDescription}` }
        ],
        temperature: 0.7,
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
    const generatedContent = data.choices[0].message.content;

    console.log("Generated resume content:", generatedContent);

    // Try to parse the JSON from the response
    let resumeData;
    try {
      // Remove markdown code blocks if present
      const jsonMatch = generatedContent.match(/```json\n([\s\S]*?)\n```/) || 
                       generatedContent.match(/```\n([\s\S]*?)\n```/);
      const jsonString = jsonMatch ? jsonMatch[1] : generatedContent;
      resumeData = JSON.parse(jsonString);
    } catch (parseError) {
      console.error("Failed to parse JSON:", parseError);
      // If parsing fails, return a default structure
      resumeData = {
        personalInfo: {
          name: "Your Name",
          email: "email@example.com",
          phone: "+1234567890",
          location: "City, Country",
          title: "Professional"
        },
        summary: generatedContent.substring(0, 500),
        experience: [],
        education: [],
        skills: [],
        certifications: []
      };
    }

    return new Response(
      JSON.stringify({ resumeData }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error in generate-resume function:", error);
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