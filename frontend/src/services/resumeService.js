import axios from "axios";

const analyzeResume = async (formData) => {
  const response = await axios.post(
    "http://localhost:5000/api/resume/analyze",
    formData,
  );
  return response.data;
};

export default analyzeResume;