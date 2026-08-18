import { Router } from "express";
import multer from "multer";
import { extractResumeText } from "../services/resumeParser.js";
import { analyzeResume } from "../services/openaiService.js";

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

router.post("/analyze", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No resume file was uploaded." });
    }

    const resumeText = await extractResumeText(req.file);

    if (!resumeText || resumeText.length < 50) {
      return res.status(422).json({
        error:
          "Couldn't extract enough text from that file. Try a different PDF/DOCX export.",
      });
    }

    const jobDescription = req.body.jobDescription || "";
    const analysis = await analyzeResume(resumeText, jobDescription);

    res.json({ analysis, extractedLength: resumeText.length });
  } catch (err) {
    console.error("Analyze error:", err);
    res.status(500).json({ error: err.message || "Analysis failed." });
  }
});

export default router;
