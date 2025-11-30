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

interface ResumeTemplateProps {
  data: ResumeData;
  templateId: string;
}

const ModernTemplate = ({ data }: { data: ResumeData }) => (
  <div className="text-gray-900">
    <div className="mb-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-1">{data.personalInfo.name}</h1>
      <p className="text-lg text-gray-600 mb-2">{data.personalInfo.title}</p>
      <div className="flex flex-wrap gap-3 text-sm text-gray-600">
        <span>{data.personalInfo.email}</span>
        <span>•</span>
        <span>{data.personalInfo.phone}</span>
        <span>•</span>
        <span>{data.personalInfo.location}</span>
      </div>
    </div>

    {data.summary && (
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-blue-600 mb-2 border-b-2 border-blue-600 pb-1">
          Professional Summary
        </h2>
        <p className="text-sm leading-relaxed">{data.summary}</p>
      </div>
    )}

    {data.experience.length > 0 && (
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-blue-600 mb-2 border-b-2 border-blue-600 pb-1">
          Experience
        </h2>
        <div className="space-y-4">
          {data.experience.map((exp, index) => (
            <div key={index}>
              <h3 className="text-base font-semibold">{exp.position}</h3>
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span className="font-medium">{exp.company}</span>
                <span>{exp.duration}</span>
              </div>
              <p className="text-sm leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    )}

    {data.education.length > 0 && (
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-blue-600 mb-2 border-b-2 border-blue-600 pb-1">
          Education
        </h2>
        <div className="space-y-3">
          {data.education.map((edu, index) => (
            <div key={index}>
              <h3 className="text-base font-semibold">{edu.degree}</h3>
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span className="font-medium">{edu.institution}</span>
                <span>{edu.duration}</span>
              </div>
              {edu.details && <p className="text-sm">{edu.details}</p>}
            </div>
          ))}
        </div>
      </div>
    )}

    {data.skills.length > 0 && (
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-blue-600 mb-2 border-b-2 border-blue-600 pb-1">
          Skills
        </h2>
        <div className="flex flex-wrap gap-2">
          {data.skills.map((skill, index) => (
            <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
              {skill}
            </span>
          ))}
        </div>
      </div>
    )}

    {data.certifications.length > 0 && (
      <div>
        <h2 className="text-xl font-semibold text-blue-600 mb-2 border-b-2 border-blue-600 pb-1">
          Certifications
        </h2>
        <ul className="list-disc list-inside text-sm space-y-1">
          {data.certifications.map((cert, index) => (
            <li key={index}>{cert}</li>
          ))}
        </ul>
      </div>
    )}
  </div>
);

const ClassicTemplate = ({ data }: { data: ResumeData }) => (
  <div className="text-gray-900">
    <div className="mb-6 text-center border-b-4 border-gray-800 pb-4">
      <h1 className="text-4xl font-bold mb-2">{data.personalInfo.name}</h1>
      <p className="text-lg mb-2">{data.personalInfo.title}</p>
      <div className="text-sm text-gray-600">
        {data.personalInfo.email} | {data.personalInfo.phone} | {data.personalInfo.location}
      </div>
    </div>

    {data.summary && (
      <div className="mb-6">
        <h2 className="text-lg font-bold mb-2 uppercase tracking-wider">Summary</h2>
        <p className="text-sm leading-relaxed">{data.summary}</p>
      </div>
    )}

    {data.experience.length > 0 && (
      <div className="mb-6">
        <h2 className="text-lg font-bold mb-3 uppercase tracking-wider">Work Experience</h2>
        <div className="space-y-4">
          {data.experience.map((exp, index) => (
            <div key={index}>
              <div className="flex justify-between mb-1">
                <h3 className="text-base font-bold">{exp.position}</h3>
                <span className="text-sm italic">{exp.duration}</span>
              </div>
              <p className="text-sm font-semibold mb-1">{exp.company}</p>
              <p className="text-sm leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    )}

    {data.education.length > 0 && (
      <div className="mb-6">
        <h2 className="text-lg font-bold mb-3 uppercase tracking-wider">Education</h2>
        <div className="space-y-3">
          {data.education.map((edu, index) => (
            <div key={index}>
              <div className="flex justify-between">
                <h3 className="text-base font-bold">{edu.degree}</h3>
                <span className="text-sm italic">{edu.duration}</span>
              </div>
              <p className="text-sm font-semibold">{edu.institution}</p>
              {edu.details && <p className="text-sm">{edu.details}</p>}
            </div>
          ))}
        </div>
      </div>
    )}

    {data.skills.length > 0 && (
      <div className="mb-6">
        <h2 className="text-lg font-bold mb-2 uppercase tracking-wider">Skills</h2>
        <p className="text-sm">{data.skills.join(" • ")}</p>
      </div>
    )}

    {data.certifications.length > 0 && (
      <div>
        <h2 className="text-lg font-bold mb-2 uppercase tracking-wider">Certifications</h2>
        <ul className="list-disc list-inside text-sm space-y-1">
          {data.certifications.map((cert, index) => (
            <li key={index}>{cert}</li>
          ))}
        </ul>
      </div>
    )}
  </div>
);

const MinimalTemplate = ({ data }: { data: ResumeData }) => (
  <div className="text-gray-900">
    <div className="mb-8">
      <h1 className="text-4xl font-light mb-1">{data.personalInfo.name}</h1>
      <p className="text-base text-gray-500 mb-3">{data.personalInfo.title}</p>
      <div className="text-xs text-gray-500 space-x-2">
        <span>{data.personalInfo.email}</span>
        <span>|</span>
        <span>{data.personalInfo.phone}</span>
        <span>|</span>
        <span>{data.personalInfo.location}</span>
      </div>
    </div>

    {data.summary && (
      <div className="mb-8">
        <h2 className="text-sm font-semibold mb-2 text-gray-400 uppercase tracking-widest">
          About
        </h2>
        <p className="text-sm leading-relaxed">{data.summary}</p>
      </div>
    )}

    {data.experience.length > 0 && (
      <div className="mb-8">
        <h2 className="text-sm font-semibold mb-3 text-gray-400 uppercase tracking-widest">
          Experience
        </h2>
        <div className="space-y-5">
          {data.experience.map((exp, index) => (
            <div key={index}>
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-base font-medium">{exp.position}</h3>
                <span className="text-xs text-gray-500">{exp.duration}</span>
              </div>
              <p className="text-sm text-gray-600 mb-1">{exp.company}</p>
              <p className="text-sm leading-relaxed text-gray-700">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    )}

    {data.education.length > 0 && (
      <div className="mb-8">
        <h2 className="text-sm font-semibold mb-3 text-gray-400 uppercase tracking-widest">
          Education
        </h2>
        <div className="space-y-4">
          {data.education.map((edu, index) => (
            <div key={index}>
              <div className="flex justify-between items-start">
                <h3 className="text-base font-medium">{edu.degree}</h3>
                <span className="text-xs text-gray-500">{edu.duration}</span>
              </div>
              <p className="text-sm text-gray-600">{edu.institution}</p>
              {edu.details && <p className="text-sm text-gray-700">{edu.details}</p>}
            </div>
          ))}
        </div>
      </div>
    )}

    {data.skills.length > 0 && (
      <div className="mb-8">
        <h2 className="text-sm font-semibold mb-2 text-gray-400 uppercase tracking-widest">
          Skills
        </h2>
        <p className="text-sm leading-relaxed">{data.skills.join(", ")}</p>
      </div>
    )}

    {data.certifications.length > 0 && (
      <div>
        <h2 className="text-sm font-semibold mb-2 text-gray-400 uppercase tracking-widest">
          Certifications
        </h2>
        <ul className="text-sm space-y-1">
          {data.certifications.map((cert, index) => (
            <li key={index}>• {cert}</li>
          ))}
        </ul>
      </div>
    )}
  </div>
);

const ResumeTemplate = ({ data, templateId }: ResumeTemplateProps) => {
  switch (templateId) {
    case "classic":
      return <ClassicTemplate data={data} />;
    case "minimal":
      return <MinimalTemplate data={data} />;
    default:
      return <ModernTemplate data={data} />;
  }
};

export default ResumeTemplate;