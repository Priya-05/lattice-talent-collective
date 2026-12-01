import { unzipSync } from "fflate";
import { validateResumeMeta } from "./contact";
export function validateResumeContents(name: string, bytes: Uint8Array) {
  const error = validateResumeMeta(name, bytes.length);
  if (error) throw new Error(error);
  if (/\.pdf$/i.test(name)) {
    if (new TextDecoder().decode(bytes.slice(0, 5)) !== "%PDF-")
      throw new Error("The file is not a valid PDF.");
    return "application/pdf";
  }
  if (bytes[0] !== 80 || bytes[1] !== 75) throw new Error("The file is not a valid DOCX.");
  try {
    const entries = unzipSync(bytes, {
      filter: (file) =>
        ["[Content_Types].xml", "word/document.xml"].includes(file.name) &&
        file.originalSize < 2 * 1024 * 1024,
    });
    if (!entries["[Content_Types].xml"] || !entries["word/document.xml"])
      throw new Error("Invalid document");
  } catch {
    throw new Error("The file is not a valid DOCX.");
  }
  return "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
}
