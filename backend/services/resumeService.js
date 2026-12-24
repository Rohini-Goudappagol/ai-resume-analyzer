const ai = require("../config/gemini");

async function analyzeResumeWithAI(resumeText) {
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: `Analyze the following resume and return the result in JSON format.

Include these fields:
{
  "atsScore": 85,
  "technicalSkills": "Analysis of technical skills",
  "workExperience": "Analysis of work experience",
  "strengths": "Resume strengths",
  "areasForImprovement": "Areas that need improvement",
  "suggestions": "Suggestions to improve the resume"
}

Instructions:
- atsScore must be a number between 0 and 100.
- Evaluate formatting, headings, keywords, skills, experience, education and readability.
- Provide honest and practical feedback.
- Do not guarantee ATS selection.

Resume:
${resumeText}`,

config: {
  responseMimeType: "application/json",
},
  });

  return JSON.parse(response.text);
}

module.exports = analyzeResumeWithAI;
