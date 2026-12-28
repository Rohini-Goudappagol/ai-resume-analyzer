import { ChangeEvent, useState } from "react";
import analyzeResume from "../services/resumeService";
import ResumeAnalysis from "./ResumeAnalysis";
import type { ResumeAnalysisData } from "../types/resume";

const ResumeUpload = () => {
  const [selectedFile, setSelectedFile] = useState<File|null>(null);
  const [analysis, setAnalysis] = useState<ResumeAnalysisData|null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (event : ChangeEvent<HTMLInputElement>) => {
    setError("");
    setAnalysis(null);
    setSelectedFile(event.currentTarget.files?.[0] ?? null);
  };
  const handleAnalyze = async () => {
    const formData = new FormData();
    if (!selectedFile) return;
    formData.append("resume", selectedFile);
    setError("");
    setIsLoading(true);
    try {
      const result = await analyzeResume(formData);

      console.log("Resume Analysis:", result.analysis);
      setAnalysis(result.analysis);
    } catch (error) {
      console.error("Failed to analyze resume:", error);
      setError("Failed to analyze resume. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-200 text-center mb-6 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-blue-600 mb-2">
            AI Resume Analyzer
          </h2>
          <p className="text-gray-600 text-sm mb-6">
            Upload your resume to analyze its ATS compatibility.
          </p>

          <div className="border-2 border-dashed border-gray-300 p-6 rounded-lg bg-gray-50 flex flex-col items-center">
            <p className="text-gray-700 font-medium mb-3">
              Select your resume (PDF)
            </p>
            <input
              className="cursor-pointer text-sm max-w-full file:rounded-lg file:bg-blue-600 file:text-white file:px-4 file:py-2 file:font-semibold hover:file:bg-blue-700"
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
            />
            <p className="text-xs text-gray-500 mt-3">
              Supported format: PDF only
            </p>
            {selectedFile && (
              <p className="text-sm text-gray-700 mt-3 break-all">
                Selected File : {selectedFile.name}
              </p>
            )}
          </div>
          <button
            className="mt-6 w-full sm:w-auto inline-flex items-center justify-center bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!selectedFile || isLoading}
            onClick={handleAnalyze}
          >
            {isLoading ? (
              <>
                <span className="inline-block  h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                Analyzing Resume...
              </>
            ) : (
              "Analyze Resume"
            )}
          </button>
          {error && <p className="text-red-600 text-sm mt-3 bg-red-50 p-3 rounded-lg border border-red-200 text-left">{error}</p>}
        </div>
        {analysis && <ResumeAnalysis analysis={analysis} />}
      </div>
    </div>
  );
};

export default ResumeUpload;
