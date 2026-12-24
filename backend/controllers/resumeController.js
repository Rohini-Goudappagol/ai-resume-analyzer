const extractPDFText = require("../utils/pdfParser");
const analyzeResumeWithAI = require("../services/resumeService");

const analyzeResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a resume PDF",
      });
    }
    const resumeText = await extractPDFText(req.file.buffer);
    const analysis = await analyzeResumeWithAI(resumeText);
    return res.status(200).json({
      analysis: analysis,
    });
  } catch (error) {
    console.error("Resume analysis error:", error);

    return res.status(500).json({
      message: "Failed to analyze resume. Please try again.",
    });
  }
};

module.exports = { analyzeResume };
