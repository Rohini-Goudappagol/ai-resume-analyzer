import axios from "axios";
import type { ResumeAnalysisData } from "../types/resume";

const analyzeResume = async (formData : FormData) => {
  const response = await axios.post<{analysis : ResumeAnalysisData}>(
    "http://localhost:5000/api/resume/analyze",
    formData,
  );
  return response.data;
};

export default analyzeResume;