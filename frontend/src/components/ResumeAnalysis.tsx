import ATSScore from "./ATSScore";
import type { ResumeAnalysisData } from "../types/resume";

const ResumeAnalysis = ({ analysis }:{analysis:ResumeAnalysisData}) => {
  return (
    <div className="max-w-4xl mx-auto space-y-4 p-4">
      <h2 className="text-2xl font-bold text-gray-800 text-center">Resume Analysis</h2>
      <div className="flex justify-center w-full max-w-sm mx-auto p-4 rounded-lg border border-gray-200 bg-white shadow-sm">
        <ATSScore score={analysis.atsScore} />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div className="border border-gray-200 rounded-lg p-4 shadow-sm bg-white">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          Technical Skills
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          {analysis.technicalSkills}
        </p>
      </div>
      <div className="border border-gray-200 rounded-lg p-4 shadow-sm bg-white">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          Work Experience
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          {analysis.workExperience}
        </p>
      </div>
      <div className="border border-gray-200 rounded-lg p-4 shadow-sm bg-white">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Strengths</h3>

        <p className="text-gray-600 text-sm leading-relaxed">
          {analysis.strengths}
        </p>
      </div>
      <div className="border border-gray-200 rounded-lg p-4 shadow-sm bg-white">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          Areas for Improvement
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed">
          {analysis.areasForImprovement}
        </p>
      </div>
      <div className="border border-gray-200 rounded-lg p-4 shadow-sm bg-white md:col-span-2 md:w-1/2 md:justify-self-center">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          Suggestions
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed">
          {analysis.suggestions}
        </p>
      </div>
      </div>
    </div>
  );
};
export default ResumeAnalysis;
