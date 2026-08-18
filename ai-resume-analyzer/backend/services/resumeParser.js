import pdfParse from "pdf-parse/lib/pdf-parse.js";
import mammoth from "mammoth";

/**
 * Extracts raw text from an uploaded resume file buffer.
 * Supports PDF, DOCX, and plain text.
 */
export async function extractResumeText(file) {
  const { buffer, mimetype, originalname } = file;
  const ext = originalname.split(".").pop().toLowerCase();

  if (mimetype === "application/pdf" || ext === "pdf") {
    const data = await pdfParse(buffer);
    return cleanText(data.text);
  }

  if (
    mimetype ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    ext === "docx"
  ) {
    const { value } = await mammoth.extractRawText({ buffer });
    return cleanText(value);
  }

  if (mimetype === "text/plain" || ext === "txt") {
    return cleanText(buffer.toString("utf-8"));
  }

  throw new Error(
    "Unsupported file type. Please upload a PDF, DOCX, or TXT resume."
  );
}

function cleanText(text) {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
