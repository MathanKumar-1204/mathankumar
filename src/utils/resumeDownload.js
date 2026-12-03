import resumePdf from "../Pages/Mathan Kumar.pdf";

export function downloadResume() {
  const link = document.createElement("a");
  link.href = resumePdf;
  link.download = "G_Mathan_Kumar_Resume.pdf";
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
